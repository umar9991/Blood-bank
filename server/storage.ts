import { donors, bloodRequests, adminUsers, type Donor, type InsertDonor, type BloodRequest, type InsertBloodRequest, type AdminUser, type InsertAdminUser, type DonorSearchFilters, type DashboardStats, type BloodGroupStats, type BloodGroup, bloodGroups } from "@shared/schema";
import { db } from "./db";
import { eq, and, ilike, or, sql } from "drizzle-orm";
import { randomBytes } from "crypto";

function generateDonorId(): string {
  return "BL" + randomBytes(4).toString("hex").toUpperCase();
}

function generateRequestId(): string {
  return "RQ" + randomBytes(4).toString("hex").toUpperCase();
}

export interface IStorage {
  getDonors(): Promise<Donor[]>;
  getDonor(id: number): Promise<Donor | undefined>;
  getDonorByDonorId(donorId: string): Promise<Donor | undefined>;
  createDonor(donor: InsertDonor): Promise<Donor>;
  updateDonor(id: number, donor: Partial<InsertDonor>): Promise<Donor | undefined>;
  deleteDonor(id: number): Promise<boolean>;
  searchDonors(filters: DonorSearchFilters, search?: string): Promise<Donor[]>;
  getDonorStats(): Promise<BloodGroupStats[]>;
  getBloodRequests(): Promise<BloodRequest[]>;
  createBloodRequest(request: InsertBloodRequest): Promise<BloodRequest>;
  updateBloodRequest(id: number, updates: Partial<BloodRequest>): Promise<BloodRequest | undefined>;
  getAdminStats(): Promise<DashboardStats>;
  getAdminByUsername(username: string): Promise<AdminUser | undefined>;
  createAdmin(admin: InsertAdminUser): Promise<AdminUser>;
}

export class DatabaseStorage implements IStorage {
  async getDonors(): Promise<Donor[]> {
    return await db.select().from(donors).orderBy(donors.createdAt);
  }

  async getDonor(id: number): Promise<Donor | undefined> {
    const [donor] = await db.select().from(donors).where(eq(donors.id, id));
    return donor || undefined;
  }

  async getDonorByDonorId(donorId: string): Promise<Donor | undefined> {
    const [donor] = await db.select().from(donors).where(eq(donors.donorId, donorId));
    return donor || undefined;
  }

  async createDonor(insertDonor: InsertDonor): Promise<Donor> {
    const donorId = generateDonorId();
    const [donor] = await db
      .insert(donors)
      .values({ ...insertDonor, donorId })
      .returning();
    return donor;
  }

  async updateDonor(id: number, updates: Partial<InsertDonor>): Promise<Donor | undefined> {
    const [donor] = await db
      .update(donors)
      .set(updates)
      .where(eq(donors.id, id))
      .returning();
    return donor || undefined;
  }

  async deleteDonor(id: number): Promise<boolean> {
    const result = await db.delete(donors).where(eq(donors.id, id)).returning();
    return result.length > 0;
  }

  async searchDonors(filters: DonorSearchFilters, search?: string): Promise<Donor[]> {
    let query = db.select().from(donors);
    
    const conditions: any[] = [];
    
    if (filters.bloodGroups && filters.bloodGroups.length > 0) {
      conditions.push(
        or(...filters.bloodGroups.map(bg => eq(donors.bloodGroup, bg)))
      );
    }
    
    if (filters.city) {
      conditions.push(eq(donors.city, filters.city));
    }
    
    if (filters.isAvailable !== undefined) {
      conditions.push(eq(donors.isAvailable, filters.isAvailable));
    }
    
    if (filters.isEmergencyOnly) {
      conditions.push(eq(donors.isEmergencyDonor, true));
    }
    
    if (search) {
      conditions.push(
        or(
          ilike(donors.fullName, `%${search}%`),
          ilike(donors.city, `%${search}%`),
          ilike(donors.donorId, `%${search}%`)
        )
      );
    }
    
    if (conditions.length > 0) {
      return await db.select().from(donors).where(and(...conditions));
    }
    
    return await db.select().from(donors);
  }

  async getDonorStats(): Promise<BloodGroupStats[]> {
    const allDonors = await db.select().from(donors);
    
    const stats: BloodGroupStats[] = bloodGroups.map(bg => {
      const groupDonors = allDonors.filter(d => d.bloodGroup === bg);
      return {
        bloodGroup: bg,
        count: groupDonors.length,
        available: groupDonors.filter(d => d.isAvailable).length,
      };
    });
    
    return stats;
  }

  async getBloodRequests(): Promise<BloodRequest[]> {
    return await db.select().from(bloodRequests).orderBy(bloodRequests.createdAt);
  }

  async createBloodRequest(insertRequest: InsertBloodRequest): Promise<BloodRequest> {
    const requestId = generateRequestId();
    const [request] = await db
      .insert(bloodRequests)
      .values({ ...insertRequest, requestId, status: "pending" })
      .returning();
    return request;
  }

  async updateBloodRequest(id: number, updates: Partial<BloodRequest>): Promise<BloodRequest | undefined> {
    const [request] = await db
      .update(bloodRequests)
      .set(updates)
      .where(eq(bloodRequests.id, id))
      .returning();
    return request || undefined;
  }

  async getAdminStats(): Promise<DashboardStats> {
    const allDonors = await db.select().from(donors);
    const allRequests = await db.select().from(bloodRequests);
    const bloodGroupStats = await this.getDonorStats();
    
    return {
      totalDonors: allDonors.length,
      activeDonors: allDonors.filter(d => d.isAvailable).length,
      pendingRequests: allRequests.filter(r => r.status === "pending").length,
      emergencyRequests: allRequests.filter(r => r.urgency === "critical" || r.urgency === "urgent").length,
      bloodGroupStats,
    };
  }

  async getAdminByUsername(username: string): Promise<AdminUser | undefined> {
    const [admin] = await db.select().from(adminUsers).where(eq(adminUsers.username, username));
    return admin || undefined;
  }

  async createAdmin(insertAdmin: InsertAdminUser): Promise<AdminUser> {
    const [admin] = await db.insert(adminUsers).values(insertAdmin).returning();
    return admin;
  }
}

export const storage = new DatabaseStorage();
