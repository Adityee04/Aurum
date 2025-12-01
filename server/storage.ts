import { orders, contactInquiries, users, otps, emailTokens, notifications, type Order, type InsertOrder, type ContactInquiry, type InsertContactInquiry, type User, type InsertUser, type Notification } from "@shared/schema";
import { db } from "./db";
import { eq, desc, or } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByPhone(phoneNumber: string): Promise<User | undefined>;
  getUserByGoogleId(googleId: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserVerification(userId: string, field: 'emailVerified' | 'phoneVerified'): Promise<User | undefined>;
  
  createOTP(phoneNumber: string, code: string, expiresAt: Date): Promise<any>;
  getOTP(phoneNumber: string, code: string): Promise<any | undefined>;
  deleteOTP(phoneNumber: string): Promise<void>;
  
  createEmailToken(email: string, token: string, expiresAt: Date): Promise<any>;
  getEmailToken(token: string): Promise<any | undefined>;
  deleteEmailToken(token: string): Promise<void>;
  
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderBySessionId(sessionId: string): Promise<Order | undefined>;
  getAllOrders(): Promise<Order[]>;
  getUserOrders(userId: string): Promise<Order[]>;
  updateOrderStatus(id: string, status: string, paymentIntentId?: string): Promise<Order | undefined>;
  updateOrderConfirmationSent(id: string): Promise<Order | undefined>;
  
  createNotification(notification: Omit<Notification, 'id' | 'createdAt'>): Promise<Notification>;
  getUserNotifications(userId: string): Promise<Notification[]>;
  markNotificationAsRead(notificationId: string): Promise<Notification | undefined>;
  
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getContactInquiry(id: string): Promise<ContactInquiry | undefined>;
  getAllContactInquiries(): Promise<ContactInquiry[]>;
  updateContactInquiryStatus(id: string, status: string): Promise<ContactInquiry | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async getUserByPhone(phoneNumber: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.phoneNumber, phoneNumber));
    return user || undefined;
  }

  async getUserByGoogleId(googleId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.googleId, googleId));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // Hash password if provided
    const userData = {
      ...insertUser,
      password: insertUser.password ? await (await import("./auth")).hashPassword(insertUser.password) : "",
    };
    const [user] = await db.insert(users).values(userData).returning();
    return user;
  }

  async updateUserVerification(userId: string, field: 'emailVerified' | 'phoneVerified'): Promise<User | undefined> {
    const [user] = await db.update(users).set({ [field]: true }).where(eq(users.id, userId)).returning();
    return user || undefined;
  }

  async createOTP(phoneNumber: string, code: string, expiresAt: Date): Promise<any> {
    const [otp] = await db.insert(otps).values({ phoneNumber, code, expiresAt }).returning();
    return otp;
  }

  async getOTP(phoneNumber: string, code: string): Promise<any | undefined> {
    const [otp] = await db.select().from(otps).where(eq(otps.phoneNumber, phoneNumber) && eq(otps.code, code));
    return otp || undefined;
  }

  async deleteOTP(phoneNumber: string): Promise<void> {
    await db.delete(otps).where(eq(otps.phoneNumber, phoneNumber));
  }

  async createEmailToken(email: string, token: string, expiresAt: Date): Promise<any> {
    const [emailToken] = await db.insert(emailTokens).values({ email, token, expiresAt }).returning();
    return emailToken;
  }

  async getEmailToken(token: string): Promise<any | undefined> {
    const [emailToken] = await db.select().from(emailTokens).where(eq(emailTokens.token, token));
    return emailToken || undefined;
  }

  async deleteEmailToken(token: string): Promise<void> {
    await db.delete(emailTokens).where(eq(emailTokens.token, token));
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(insertOrder).returning();
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async getOrderBySessionId(sessionId: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.stripeSessionId, sessionId));
    return order || undefined;
  }

  async getAllOrders(): Promise<Order[]> {
    return await db.select().from(orders).orderBy(desc(orders.createdAt));
  }

  async getUserOrders(userId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
  }

  async updateOrderStatus(id: string, status: string, paymentIntentId?: string): Promise<Order | undefined> {
    const updateData: Partial<Order> = { status };
    if (paymentIntentId) {
      updateData.stripePaymentIntentId = paymentIntentId;
    }
    const [order] = await db.update(orders).set(updateData).where(eq(orders.id, id)).returning();
    return order || undefined;
  }

  async updateOrderConfirmationSent(id: string): Promise<Order | undefined> {
    const [order] = await db.update(orders).set({ orderConfirmationSent: true }).where(eq(orders.id, id)).returning();
    return order || undefined;
  }

  async createNotification(notification: Omit<Notification, 'id' | 'createdAt'>): Promise<Notification> {
    const [notif] = await db.insert(notifications).values(notification).returning();
    return notif;
  }

  async getUserNotifications(userId: string): Promise<Notification[]> {
    return await db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt));
  }

  async markNotificationAsRead(notificationId: string): Promise<Notification | undefined> {
    const [notif] = await db.update(notifications).set({ isRead: true }).where(eq(notifications.id, notificationId)).returning();
    return notif || undefined;
  }

  async createContactInquiry(insertInquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const [inquiry] = await db.insert(contactInquiries).values(insertInquiry).returning();
    return inquiry;
  }

  async getContactInquiry(id: string): Promise<ContactInquiry | undefined> {
    const [inquiry] = await db.select().from(contactInquiries).where(eq(contactInquiries.id, id));
    return inquiry || undefined;
  }

  async getAllContactInquiries(): Promise<ContactInquiry[]> {
    return await db.select().from(contactInquiries).orderBy(desc(contactInquiries.createdAt));
  }

  async updateContactInquiryStatus(id: string, status: string): Promise<ContactInquiry | undefined> {
    const [inquiry] = await db.update(contactInquiries).set({ status }).where(eq(contactInquiries.id, id)).returning();
    return inquiry || undefined;
  }
}

export const storage = new DatabaseStorage();
