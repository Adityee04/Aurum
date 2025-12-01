import type { Express } from "express";
import { storage } from "./storage";
import { signUpSchema, loginSchema, verifyOtpSchema } from "@shared/schema";
import { hashPassword, verifyPassword, generateOTP, generateEmailToken, getOTPExpiry, getTokenExpiry } from "./auth";
import { sendOrderConfirmationEmail, sendOTPEmail } from "./emailService";
import { sendOTPSMS } from "./sms";
import { z } from "zod";

export function registerAuthRoutes(app: Express) {
  // Sign up
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const data = signUpSchema.parse(req.body);
      const { firstName, lastName, authMethod } = data;

      let user;

      if (authMethod === "email") {
        const existing = await storage.getUserByEmail(data.email!);
        if (existing) return res.status(409).json({ error: "Email already registered" });

        const passwordHash = await hashPassword(data.password!);
        // Use email as username for uniqueness
        const username = data.email!.split('@')[0] + "_" + Math.random().toString(36).substr(2, 5);
        
        user = await storage.createUser({
          username,
          password: data.password!, // Will be hashed by storage layer
          email: data.email,
          firstName,
          lastName,
          passwordHash,
        });

        return res.json({ user, requiresVerification: false });
      }

      if (authMethod === "phone") {
        const username = "phone_" + data.phoneNumber!.replace(/\D/g, '');
        user = await storage.createUser({
          username,
          password: Math.random().toString(36),
          phoneNumber: data.phoneNumber,
          firstName,
          lastName,
        });

        // Generate and send OTP
        const otp = generateOTP();
        const expiresAt = getOTPExpiry();
        await storage.createOTP(data.phoneNumber!, otp, expiresAt);
        await sendOTPSMS(data.phoneNumber!, otp);

        return res.json({ user, requiresVerification: true, verificationMethod: "phone" });
      }

      if (authMethod === "google") {
        const username = "google_" + Math.random().toString(36).substr(2, 9);
        user = await storage.createUser({
          username,
          password: Math.random().toString(36),
          googleId: data.phoneNumber,
          firstName,
          lastName,
          emailVerified: true,
        });
        return res.json({ user, requiresVerification: false });
      }
    } catch (error) {
      console.error("Signup error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid signup data", details: error.errors });
      }
      res.status(500).json({ error: "Signup failed" });
    }
  });

  // Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const data = loginSchema.parse(req.body);
      const { authMethod } = data;

      if (authMethod === "email") {
        const user = await storage.getUserByEmail(data.email!);
        if (!user || !user.passwordHash) {
          return res.status(401).json({ error: "Invalid email or password" });
        }

        const valid = await verifyPassword(data.password!, user.passwordHash);
        if (!valid) return res.status(401).json({ error: "Invalid email or password" });

        return res.json({ user, sessionToken: user.id });
      }

      if (authMethod === "phone") {
        const user = await storage.getUserByPhone(data.phoneNumber!);
        if (!user) {
          return res.status(401).json({ error: "Phone not registered. Sign up first." });
        }

        // Generate and send OTP
        const otp = generateOTP();
        const expiresAt = getOTPExpiry();
        await storage.createOTP(data.phoneNumber!, otp, expiresAt);
        await sendOTPSMS(data.phoneNumber!, otp);

        return res.json({ requiresOTP: true, phoneNumber: data.phoneNumber });
      }

      if (authMethod === "google") {
        // Google OAuth would be handled by frontend
        return res.status(400).json({ error: "Use frontend Google OAuth" });
      }
    } catch (error) {
      console.error("Login error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid login data", details: error.errors });
      }
      res.status(500).json({ error: "Login failed" });
    }
  });

  // Verify OTP
  app.post("/api/auth/verify-otp", async (req, res) => {
    try {
      const data = verifyOtpSchema.parse(req.body);
      const otp = await storage.getOTP(data.phoneNumber, data.code);

      if (!otp || new Date() > otp.expiresAt) {
        return res.status(401).json({ error: "Invalid or expired OTP" });
      }

      const user = await storage.getUserByPhone(data.phoneNumber);
      if (!user) return res.status(401).json({ error: "User not found" });

      await storage.deleteOTP(data.phoneNumber);
      await storage.updateUserVerification(user.id, "phoneVerified");

      return res.json({ user, sessionToken: user.id });
    } catch (error) {
      console.error("OTP verification error:", error);
      res.status(500).json({ error: "Verification failed" });
    }
  });

  // Get current user
  app.get("/api/auth/me", async (req, res) => {
    try {
      const userId = req.headers["x-user-id"] as string;
      if (!userId) return res.status(401).json({ error: "Not authenticated" });

      const user = await storage.getUser(userId);
      if (!user) return res.status(401).json({ error: "User not found" });

      return res.json({ user });
    } catch (error) {
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  // Get user notifications
  app.get("/api/notifications", async (req, res) => {
    try {
      const userId = req.headers["x-user-id"] as string;
      if (!userId) return res.status(401).json({ error: "Not authenticated" });

      const notifications = await storage.getUserNotifications(userId);
      return res.json(notifications);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch notifications" });
    }
  });

  // Mark notification as read
  app.patch("/api/notifications/:id/read", async (req, res) => {
    try {
      const notification = await storage.markNotificationAsRead(req.params.id);
      if (!notification) return res.status(404).json({ error: "Notification not found" });
      res.json(notification);
    } catch (error) {
      res.status(500).json({ error: "Failed to update notification" });
    }
  });

  // Google OAuth Login
  app.post("/api/auth/google", async (req, res) => {
    try {
      const { googleId, email, firstName, lastName, profileImageUrl } = req.body;

      if (!googleId || !email) {
        return res.status(400).json({ error: "Missing required Google data" });
      }

      // Try to find existing user by Google ID
      let user = await storage.getUserByGoogleId(googleId);

      if (!user) {
        // Try to find by email
        user = await storage.getUserByEmail(email);
        
        if (!user) {
          // Create new user
          user = await storage.createUser({
            email,
            googleId,
            firstName,
            lastName,
            profileImageUrl,
            emailVerified: true,
          });
        } else {
          // Link Google ID to existing user
          // For now, we'll just use the existing user
        }
      }

      // Return session token
      res.json({ user, sessionToken: user.id });
    } catch (error) {
      console.error("Google auth error:", error);
      res.status(500).json({ error: "Google login failed" });
    }
  });
}
