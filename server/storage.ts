import { 
  type Donor, 
  type InsertDonor, 
  type BloodRequest, 
  type InsertBloodRequest, 
  type AdminUser, 
  type InsertAdminUser, 
  type DonorSearchFilters, 
  type DashboardStats, 
  type BloodGroupStats, 
  type BloodGroup, 
  bloodGroups 
} from "../shared/schema";
import { db } from "./db";
import { randomBytes } from "crypto";
import { ObjectId } from "mongodb";

function generateDonorId(): string {
  return "BL" + randomBytes(4).toString("hex").toUpperCase();
}

function generateRequestId(): string {
  return "RQ" + randomBytes(4).toString("hex").toUpperCase();
}

// Helper to convert MongoDB document to Donor with numeric ID for compatibility
function toDonor(doc: any): Donor {
  const { _id, createdAt, ...rest } = doc;
  return {
    ...rest,
    id: _id ? parseInt(_id.toString().slice(-6), 16) : undefined,
    createdAt: createdAt instanceof Date ? createdAt : new Date(createdAt),
  } as Donor;
}

// Helper to convert MongoDB document to BloodRequest with numeric ID
function toBloodRequest(doc: any): BloodRequest {
  const { _id, createdAt, ...rest } = doc;
  return {
    ...rest,
    id: _id ? parseInt(_id.toString().slice(-6), 16) : undefined,
    createdAt: createdAt instanceof Date ? createdAt : new Date(createdAt),
  } as BloodRequest;
}

// Helper to convert MongoDB document to AdminUser with numeric ID
function toAdminUser(doc: any): AdminUser {
  const { _id, createdAt, ...rest } = doc;
  return {
    ...rest,
    id: _id ? parseInt(_id.toString().slice(-6), 16) : undefined,
    createdAt: createdAt instanceof Date ? createdAt : new Date(createdAt),
  } as AdminUser;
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
    const database = await db.getInstance();
    const donors = await database.collection("donors").find({}).sort({ createdAt: 1 }).toArray();
    return donors.map(toDonor);
  }

  async getDonor(id: number): Promise<Donor | undefined> {
    const database = await db.getInstance();
    // Convert numeric ID to ObjectId (using a simple hash approach)
    // For better performance, you might want to store numeric ID as a field
    const allDonors = await database.collection("donors").find({}).toArray();
    const donor = allDonors.find(d => {
      const docId = parseInt(d._id.toString().slice(-6), 16);
      return docId === id;
    });
    return donor ? toDonor(donor) : undefined;
  }

  async getDonorByDonorId(donorId: string): Promise<Donor | undefined> {
    const database = await db.getInstance();
    const donor = await database.collection("donors").findOne({ donorId });
    return donor ? toDonor(donor) : undefined;
  }

  async createDonor(insertDonor: InsertDonor): Promise<Donor> {
    const database = await db.getInstance();
    const donorId = generateDonorId();
    const donorDoc = {
      ...insertDonor,
      donorId,
      createdAt: new Date(),
    };
    const result = await database.collection("donors").insertOne(donorDoc);
    const donor = await database.collection("donors").findOne({ _id: result.insertedId });
    return toDonor(donor!);
  }

  async updateDonor(id: number, updates: Partial<InsertDonor>): Promise<Donor | undefined> {
    const database = await db.getInstance();
    // Find donor by numeric ID
    const allDonors = await database.collection("donors").find({}).toArray();
    const donor = allDonors.find(d => {
      const docId = parseInt(d._id.toString().slice(-6), 16);
      return docId === id;
    });
    
    if (!donor) return undefined;
    
    await database.collection("donors").updateOne(
      { _id: donor._id },
      { $set: updates }
    );
    
    const updated = await database.collection("donors").findOne({ _id: donor._id });
    return updated ? toDonor(updated) : undefined;
  }

  async deleteDonor(id: number): Promise<boolean> {
    const database = await db.getInstance();
    const allDonors = await database.collection("donors").find({}).toArray();
    const donor = allDonors.find(d => {
      const docId = parseInt(d._id.toString().slice(-6), 16);
      return docId === id;
    });
    
    if (!donor) return false;
    
    const result = await database.collection("donors").deleteOne({ _id: donor._id });
    return result.deletedCount > 0;
  }

  async searchDonors(filters: DonorSearchFilters, search?: string): Promise<Donor[]> {
    const database = await db.getInstance();
    const query: any = {};
    
    if (filters.bloodGroups && filters.bloodGroups.length > 0) {
      query.bloodGroup = { $in: filters.bloodGroups };
    }
    
    if (filters.city) {
      query.city = filters.city;
    }
    
    if (filters.isAvailable !== undefined) {
      query.isAvailable = filters.isAvailable;
    }
    
    if (filters.isEmergencyOnly) {
      query.isEmergencyDonor = true;
    }
    
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
        { donorId: { $regex: search, $options: "i" } },
      ];
    }
    
    const donors = await database.collection("donors").find(query).toArray();
    return donors.map(toDonor);
  }

  async getDonorStats(): Promise<BloodGroupStats[]> {
    const database = await db.getInstance();
    const allDonors = await database.collection("donors").find({}).toArray();
    
    const stats: BloodGroupStats[] = bloodGroups.map(bg => {
      const groupDonors = allDonors.filter((d: any) => d.bloodGroup === bg);
      return {
        bloodGroup: bg,
        count: groupDonors.length,
        available: groupDonors.filter((d: any) => d.isAvailable).length,
      };
    });
    
    return stats;
  }

  async getBloodRequests(): Promise<BloodRequest[]> {
    const database = await db.getInstance();
    const requests = await database.collection("bloodRequests").find({}).sort({ createdAt: 1 }).toArray();
    return requests.map(toBloodRequest);
  }

  async createBloodRequest(insertRequest: InsertBloodRequest): Promise<BloodRequest> {
    const database = await db.getInstance();
    const requestId = generateRequestId();
    const requestDoc = {
      ...insertRequest,
      requestId,
      status: "pending",
      createdAt: new Date(),
    };
    const result = await database.collection("bloodRequests").insertOne(requestDoc);
    const request = await database.collection("bloodRequests").findOne({ _id: result.insertedId });
    return toBloodRequest(request!);
  }

  async updateBloodRequest(id: number, updates: Partial<BloodRequest>): Promise<BloodRequest | undefined> {
    const database = await db.getInstance();
    const allRequests = await database.collection("bloodRequests").find({}).toArray();
    const request = allRequests.find(r => {
      const docId = parseInt(r._id.toString().slice(-6), 16);
      return docId === id;
    });
    
    if (!request) return undefined;
    
    await database.collection("bloodRequests").updateOne(
      { _id: request._id },
      { $set: updates }
    );
    
    const updated = await database.collection("bloodRequests").findOne({ _id: request._id });
    return updated ? toBloodRequest(updated) : undefined;
  }

  async getAdminStats(): Promise<DashboardStats> {
    const database = await db.getInstance();
    const allDonors = await database.collection("donors").find({}).toArray();
    const allRequests = await database.collection("bloodRequests").find({}).toArray();
    const bloodGroupStats = await this.getDonorStats();
    
    return {
      totalDonors: allDonors.length,
      activeDonors: allDonors.filter((d: any) => d.isAvailable).length,
      pendingRequests: allRequests.filter((r: any) => r.status === "pending").length,
      emergencyRequests: allRequests.filter((r: any) => r.urgency === "critical" || r.urgency === "urgent").length,
      bloodGroupStats,
    };
  }

  async getAdminByUsername(username: string): Promise<AdminUser | undefined> {
    const database = await db.getInstance();
    const admin = await database.collection("adminUsers").findOne({ username });
    return admin ? toAdminUser(admin) : undefined;
  }

  async createAdmin(insertAdmin: InsertAdminUser): Promise<AdminUser> {
    const database = await db.getInstance();
    const adminDoc = {
      ...insertAdmin,
      createdAt: new Date(),
    };
    const result = await database.collection("adminUsers").insertOne(adminDoc);
    const admin = await database.collection("adminUsers").findOne({ _id: result.insertedId });
    return toAdminUser(admin!);
  }
}

export const storage = new DatabaseStorage();
