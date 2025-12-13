import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export type BloodGroup = typeof bloodGroups[number];

export const cities = [
  "New York", "Los Angeles", "Chicago", "Houston", "Phoenix",
  "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose",
  "Austin", "Jacksonville", "Fort Worth", "Columbus", "Charlotte"
] as const;

export const donors = pgTable("donors", {
  id: serial("id").primaryKey(),
  donorId: varchar("donor_id", { length: 10 }).notNull().unique(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  age: integer("age").notNull(),
  bloodGroup: text("blood_group").notNull(),
  city: text("city").notNull(),
  address: text("address").notNull(),
  lastDonationDate: text("last_donation_date"),
  isAvailable: boolean("is_available").notNull().default(true),
  isEmergencyDonor: boolean("is_emergency_donor").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bloodRequests = pgTable("blood_requests", {
  id: serial("id").primaryKey(),
  requestId: varchar("request_id", { length: 10 }).notNull().unique(),
  bloodGroup: text("blood_group").notNull(),
  unitsNeeded: integer("units_needed").notNull(),
  hospitalName: text("hospital_name").notNull(),
  contactName: text("contact_name").notNull(),
  contactPhone: text("contact_phone").notNull(),
  urgency: text("urgency").notNull().default("normal"),
  status: text("status").notNull().default("pending"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertDonorSchema = createInsertSchema(donors).omit({
  id: true,
  donorId: true,
  createdAt: true,
}).extend({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  age: z.number().min(18, "Must be at least 18 years old").max(65, "Must be under 65 years old"),
  bloodGroup: z.enum(bloodGroups, { required_error: "Please select a blood group" }),
  city: z.string().min(1, "Please select a city"),
  address: z.string().min(5, "Address must be at least 5 characters"),
});

export const insertBloodRequestSchema = createInsertSchema(bloodRequests).omit({
  id: true,
  requestId: true,
  status: true,
  createdAt: true,
}).extend({
  bloodGroup: z.enum(bloodGroups, { required_error: "Please select a blood group" }),
  unitsNeeded: z.number().min(1, "At least 1 unit required").max(20, "Maximum 20 units"),
  hospitalName: z.string().min(2, "Hospital name required"),
  contactName: z.string().min(2, "Contact name required"),
  contactPhone: z.string().min(10, "Valid phone number required"),
  urgency: z.enum(["normal", "urgent", "critical"]).default("normal"),
});

export const insertAdminUserSchema = createInsertSchema(adminUsers).omit({
  id: true,
  createdAt: true,
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertDonor = z.infer<typeof insertDonorSchema>;
export type Donor = typeof donors.$inferSelect;

export type InsertBloodRequest = z.infer<typeof insertBloodRequestSchema>;
export type BloodRequest = typeof bloodRequests.$inferSelect;

export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
export type AdminUser = typeof adminUsers.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export interface DonorSearchFilters {
  bloodGroups?: BloodGroup[];
  city?: string;
  isAvailable?: boolean;
  isEmergencyOnly?: boolean;
}

export interface BloodGroupStats {
  bloodGroup: BloodGroup;
  count: number;
  available: number;
}

export interface DashboardStats {
  totalDonors: number;
  activeDonors: number;
  pendingRequests: number;
  emergencyRequests: number;
  bloodGroupStats: BloodGroupStats[];
}
