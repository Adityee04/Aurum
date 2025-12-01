import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Aesthetic categories for products
export const aestheticCategories = [
  "grunge",
  "y2k", 
  "girly-pop",
  "boho",
  "cottagecore",
  "formal",
  "casual",
  "edgy"
] as const;

export type AestheticCategory = typeof aestheticCategories[number];

// Product types
export const productTypes = [
  "necklace",
  "earrings",
  "ring",
  "bracelet",
  "hair-accessory",
  "headpiece",
  "brooch",
  "anklet",
  "shades"
] as const;

export type ProductType = typeof productTypes[number];

// Enhanced Users table with multi-auth support
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").unique(),
  phoneNumber: text("phone_number").unique(),
  passwordHash: text("password_hash"),
  googleId: text("google_id").unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  emailVerified: boolean("email_verified").default(false),
  phoneVerified: boolean("phone_verified").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// OTP table for phone authentication
export const otps = pgTable("otps", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  phoneNumber: text("phone_number").notNull(),
  code: text("code").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  attempts: integer("attempts").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Email verification tokens
export const emailTokens = pgTable("email_tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Orders table for tracking purchases
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  customerEmail: text("customer_email").notNull(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone"),
  shippingAddress: text("shipping_address").notNull(),
  items: jsonb("items").notNull().$type<CartItem[]>(),
  totalAmount: integer("total_amount").notNull(),
  status: text("status").notNull().default("pending"),
  stripeSessionId: text("stripe_session_id"),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  orderConfirmationSent: boolean("order_confirmation_sent").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Contact inquiries for custom orders
export const contactInquiries = pgTable("contact_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  productInterest: text("product_interest"),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Notifications table for real-time updates
export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  type: text("type").notNull(), // 'order_confirmation', 'order_shipped', 'order_delivered'
  title: text("title").notNull(),
  message: text("message").notNull(),
  relatedOrderId: varchar("related_order_id"),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Insert schemas
export const insertUserSchema = z.object({
  email: z.string().email().optional(),
  phoneNumber: z.string().optional(),
  passwordHash: z.string().optional(),
  googleId: z.string().optional(),
  firstName: z.string(),
  lastName: z.string(),
}).refine(
  (data) => data.email || data.phoneNumber || data.googleId,
  "At least one authentication method is required"
);

export const signUpSchema = z.object({
  email: z.string().email().optional(),
  phoneNumber: z.string().optional(),
  password: z.string().min(6).optional(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  authMethod: z.enum(["email", "phone", "google"]),
}).refine(
  (data) => {
    if (data.authMethod === "email") return data.email && data.password;
    if (data.authMethod === "phone") return data.phoneNumber;
    if (data.authMethod === "google") return true;
    return false;
  },
  "Invalid authentication data for chosen method"
);

export const loginSchema = z.object({
  email: z.string().email().optional(),
  phoneNumber: z.string().optional(),
  password: z.string().optional(),
  authMethod: z.enum(["email", "phone", "google"]),
});

export const verifyOtpSchema = z.object({
  phoneNumber: z.string(),
  code: z.string().length(6),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  orderConfirmationSent: true,
});

export const insertContactInquirySchema = createInsertSchema(contactInquiries).omit({
  id: true,
  createdAt: true,
  status: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;

export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

export type ContactInquiry = typeof contactInquiries.$inferSelect;
export type InsertContactInquiry = z.infer<typeof insertContactInquirySchema>;

export type Notification = typeof notifications.$inferSelect;

// Frontend types for products (will be synced from Stripe)
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: AestheticCategory;
  productType: ProductType;
  inStock: boolean;
  featured?: boolean;
  priceId?: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}
