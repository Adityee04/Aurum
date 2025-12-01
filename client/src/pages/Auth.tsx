import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Mail, Phone, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { SiGoogle } from "react-icons/si";

type AuthMode = "login" | "signup";
type AuthMethod = "email" | "phone" | "google";

declare global {
  interface Window {
    google: any;
  }
}

export default function Auth() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [method, setMethod] = useState<AuthMethod>("email");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    // Load Google Sign-In script
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  // Form states
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [otp, setOtp] = useState("");
  const [showOTPVerification, setShowOTPVerification] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === "signup") {
        const res = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: method === "email" ? email : undefined,
            phoneNumber: method === "phone" ? phoneNumber : undefined,
            password: method === "email" ? password : undefined,
            firstName,
            lastName,
            authMethod: method,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          toast({ title: "Error", description: data.error, variant: "destructive" });
          return;
        }

        if (data.requiresVerification) {
          if (method === "phone") setShowOTPVerification(true);
          toast({ title: "Success", description: "Check your phone/email for verification" });
        } else {
          // Signup successful, redirect to home with user ID
          localStorage.setItem("userId", data.user.id);
          localStorage.setItem("user", JSON.stringify(data.user));
          toast({ title: "Welcome!", description: `Account created successfully, ${data.user.firstName}!` });
          setLocation("/");
        }
      } else {
        // Login
        if (method === "phone") {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phoneNumber, authMethod: "phone" }),
          });

          const data = await res.json();
          if (!res.ok) {
            toast({ title: "Error", description: data.error, variant: "destructive" });
            return;
          }

          setShowOTPVerification(true);
          toast({ title: "OTP Sent", description: "Check your phone for the code" });
        } else {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, authMethod: "email" }),
          });

          const data = await res.json();
          if (!res.ok) {
            toast({ title: "Error", description: data.error, variant: "destructive" });
            return;
          }

          localStorage.setItem("userId", data.sessionToken);
          localStorage.setItem("user", JSON.stringify(data.user));
          setLocation("/");
        }
      }
    } catch (error) {
      toast({ title: "Error", description: "Something went wrong", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber, code: otp }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast({ title: "Error", description: data.error, variant: "destructive" });
        return;
      }

      localStorage.setItem("userId", data.sessionToken);
      localStorage.setItem("user", JSON.stringify(data.user));
      setLocation("/");
    } catch (error) {
      toast({ title: "Error", description: "OTP verification failed", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    try {
      if (!window.google) {
        toast({ title: "Error", description: "Google Sign-In not loaded", variant: "destructive" });
        return;
      }

      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID",
        callback: async (response: any) => {
          try {
            // Decode the JWT to get user info
            const base64Url = response.credential.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
              return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));
            
            const data = JSON.parse(jsonPayload);

            // Send to backend
            const res = await fetch("/api/auth/google", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                googleId: data.sub,
                email: data.email,
                firstName: data.given_name || "",
                lastName: data.family_name || "",
                profileImageUrl: data.picture,
              }),
            });

            const result = await res.json();
            if (!res.ok) {
              toast({ title: "Error", description: result.error, variant: "destructive" });
              return;
            }

            localStorage.setItem("userId", result.sessionToken);
            localStorage.setItem("user", JSON.stringify(result.user));
            setLocation("/");
          } catch (error) {
            console.error("Google callback error:", error);
            toast({ title: "Error", description: "Failed to process Google login", variant: "destructive" });
          }
        },
      });

      window.google.accounts.id.renderButton(
        document.getElementById("google-signin-button"),
        { theme: "outline", size: "large", width: "100%" }
      );

      // Trigger the One Tap UI
      window.google.accounts.id.prompt();
    } catch (error) {
      console.error("Google login error:", error);
      toast({ title: "Error", description: "Google login failed", variant: "destructive" });
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-12 bg-gradient-to-br from-background via-background to-muted/30"
    >
      <div className="max-w-md mx-auto px-4">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
            <span className="font-serif text-2xl font-bold text-gold-900">Au</span>
          </div>
          <h1 className="font-serif text-3xl font-light mb-2">
            {mode === "login" ? "Welcome Back" : "Join Aurum"}
          </h1>
          <p className="text-muted-foreground">For Whatever You Wanna Serve ✨</p>
        </motion.div>

        <Card className="p-6 mb-6">
          {showOTPVerification ? (
            <motion.form
              onSubmit={handleOTPSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div>
                <label className="text-sm font-medium mb-2 block">Verification Code</label>
                <Input
                  type="text"
                  maxLength={6}
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  data-testid="input-otp"
                />
              </div>
              <Button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full"
                data-testid="button-verify-otp"
              >
                {loading ? "Verifying..." : "Verify Code"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setShowOTPVerification(false)}
              >
                Back
              </Button>
            </motion.form>
          ) : (
            <>
              {/* Mode Tabs */}
              <div className="flex gap-2 mb-6">
                <Button
                  variant={mode === "login" ? "default" : "outline"}
                  className="flex-1"
                  onClick={() => setMode("login")}
                  data-testid="button-login-tab"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Login
                </Button>
                <Button
                  variant={mode === "signup" ? "default" : "outline"}
                  className="flex-1"
                  onClick={() => setMode("signup")}
                  data-testid="button-signup-tab"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Sign Up
                </Button>
              </div>

              {/* Auth Method Selection */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                <Button
                  type="button"
                  variant={method === "email" ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => setMethod("email")}
                  data-testid="button-email-method"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
                <Button
                  type="button"
                  variant={method === "phone" ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => setMethod("phone")}
                  data-testid="button-phone-method"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Phone
                </Button>
              </div>

              {/* Auth Form */}
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                {mode === "signup" && (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-sm font-medium mb-2 block">First Name</label>
                        <Input
                          type="text"
                          placeholder="Jane"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                          data-testid="input-first-name"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Last Name</label>
                        <Input
                          type="text"
                          placeholder="Doe"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          required
                          data-testid="input-last-name"
                        />
                      </div>
                    </div>
                  </>
                )}

                {method === "email" ? (
                  <>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Email</label>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        data-testid="input-email"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Password</label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                        data-testid="input-password"
                      />
                    </div>
                  </>
                ) : (
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone Number</label>
                    <Input
                      type="tel"
                      placeholder="+91 9999999999"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      required
                      data-testid="input-phone"
                    />
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full"
                  data-testid="button-auth-submit"
                >
                  {loading ? "Loading..." : mode === "login" ? "Login" : "Create Account"}
                </Button>
              </motion.form>

              {/* Google Auth Button - Coming Soon */}
              <div className="mt-4 pt-4 border-t">
                <p className="text-xs text-muted-foreground text-center mb-3">Other login options</p>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full opacity-60"
                  disabled
                  data-testid="button-google-auth"
                >
                  <SiGoogle className="w-4 h-4 mr-2" />
                  Continue with Google (Setup Required)
                </Button>
              </div>
            </>
          )}
        </Card>

        <p className="text-center text-sm text-muted-foreground">
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="text-primary hover:underline font-medium"
            data-testid="button-toggle-mode"
          >
            {mode === "login" ? "Sign up" : "Login"}
          </button>
        </p>
      </div>
    </motion.main>
  );
}
