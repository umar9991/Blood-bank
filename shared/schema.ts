import { z } from "zod";
import type { ObjectId } from "mongodb";

export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export type BloodGroup = typeof bloodGroups[number];

export const cities = [
  "Karachi", "Lahore", "Islamabad", "Faisalabad", "Rawalpindi",
  "Multan", "Peshawar", "Quetta", "Sialkot", "Gujranwala",
  "Hyderabad", "Bahawalpur", "Sargodha", "Sukkur", "Larkana"
] as const;

// MongoDB Document Types
export interface Donor {
  _id?: ObjectId;
  id?: number; // Legacy numeric ID for compatibility
  donorId: string;
  fullName: string;
  email: string;
  phone: string;
  age: number;
  bloodGroup: BloodGroup;
  city: string;
  address: string;
  lastDonationDate?: string;
  isAvailable: boolean;
  isEmergencyDonor: boolean;
  createdAt: Date;
}

export interface BloodRequest {
  _id?: ObjectId;
  id?: number; // Legacy numeric ID for compatibility
  requestId: string;
  bloodGroup: BloodGroup;
  unitsNeeded: number;
  hospitalName: string;
  contactName: string;
  contactPhone: string;
  urgency: "normal" | "urgent" | "critical";
  status: string;
  notes?: string;
  createdAt: Date;
}

export interface AdminUser {
  _id?: ObjectId;
  id?: number; // Legacy numeric ID for compatibility
  username: string;
  password: string;
  createdAt: Date;
}

export interface User {
  _id?: ObjectId;
  id?: string;
  username: string;
  password: string;
}

// Zod Schemas for Validation
export const insertDonorSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(11, "Phone number must be at least 11 digits").regex(/^03\d{9}$/, "Phone number must start with 03 and be 11 digits (e.g., 03001234567)"),
  age: z.number().min(18, "Must be at least 18 years old").max(65, "Must be under 65 years old"),
  bloodGroup: z.enum(bloodGroups, { required_error: "Please select a blood group" }),
  city: z.string().min(1, "Please select a city"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  lastDonationDate: z.string().optional(),
  isAvailable: z.boolean().default(true),
  isEmergencyDonor: z.boolean().default(false), 
});

export const insertBloodRequestSchema = z.object({
  bloodGroup: z.enum(bloodGroups, { required_error: "Please select a blood group" }),
  unitsNeeded: z.number().min(1, "At least 1 unit required").max(20, "Maximum 20 units"),
  hospitalName: z.string().min(2, "Hospital name required"),
  contactName: z.string().min(2, "Contact name required"),
  contactPhone: z.string().min(11, "Phone number must be at least 11 digits").regex(/^03\d{9}$/, "Phone number must start with 03 and be 11 digits (e.g., 03001234567)"),
  urgency: z.enum(["normal", "urgent", "critical"]).default("normal"),
  notes: z.string().optional(),
});

export const insertAdminUserSchema = z.object({
  username: z.string().min(1, "Username required"),
  password: z.string().min(1, "Password required"),
});

export const insertUserSchema = z.object({
  username: z.string().min(1, "Username required"),
  password: z.string().min(1, "Password required"),
});

export type InsertDonor = z.infer<typeof insertDonorSchema>;
export type InsertBloodRequest = z.infer<typeof insertBloodRequestSchema>;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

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
