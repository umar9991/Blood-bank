import type { Express } from "express";
import { storage } from "./storage";
import { insertDonorSchema, insertBloodRequestSchema, type DonorSearchFilters, type BloodGroup, bloodGroups } from "../shared/schema";
import { z } from "zod";
import { requireAuth, verifyPassword, generateToken, type AuthenticatedRequest } from "./auth";

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export function registerRoutes(app: Express): void {
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = loginSchema.parse(req.body);
      const admin = await storage.getAdminByUsername(username);

      if (!admin) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const validPassword = await verifyPassword(password, admin.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Mongo admins use legacy numeric `id` from `_id`; fall back if missing
      const adminId = admin.id ?? admin._id?.toString();
      if (adminId == null) {
        console.error("Admin record missing id/_id:", admin.username);
        return res.status(500).json({ error: "Login failed" });
      }

      const token = generateToken(adminId, admin.username);
      res.json({ token, username: admin.username });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request" });
      }
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.get("/api/admin/verify", requireAuth, (req: AuthenticatedRequest, res) => {
    res.json({ valid: true, username: req.adminUsername });
  });

  app.get("/api/donors", async (_req, res) => {
    try {
      const donors = await storage.getDonors();
      res.json(donors);
    } catch (error) {
      console.error("Error fetching donors:", error);
      res.status(500).json({ error: "Failed to fetch donors" });
    }
  });

  app.get("/api/donors/search", async (req, res) => {
    try {
      const { bloodGroups: bloodGroupsParam, city, isAvailable, isEmergencyOnly, search } = req.query;

      const filters: DonorSearchFilters = {};

      if (bloodGroupsParam && typeof bloodGroupsParam === "string") {
        filters.bloodGroups = bloodGroupsParam.split(",").filter((bg) =>
          bloodGroups.includes(bg as BloodGroup),
        ) as BloodGroup[];
      }

      if (city && typeof city === "string") {
        filters.city = city;
      }

      if (isAvailable !== undefined) {
        filters.isAvailable = isAvailable === "true";
      }

      if (isEmergencyOnly === "true") {
        filters.isEmergencyOnly = true;
      }

      const donors = await storage.searchDonors(filters, search as string);
      res.json(donors);
    } catch (error) {
      console.error("Error searching donors:", error);
      res.status(500).json({ error: "Failed to search donors" });
    }
  });

  app.get("/api/donors/stats", async (_req, res) => {
    try {
      const stats = await storage.getDonorStats();
      res.json({ bloodGroupStats: stats });
    } catch (error) {
      console.error("Error fetching donor stats:", error);
      res.status(500).json({ error: "Failed to fetch donor stats" });
    }
  });

  app.get("/api/donors/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid donor ID" });
      }

      const donor = await storage.getDonor(id);
      if (!donor) {
        return res.status(404).json({ error: "Donor not found" });
      }

      res.json(donor);
    } catch (error) {
      console.error("Error fetching donor:", error);
      res.status(500).json({ error: "Failed to fetch donor" });
    }
  });

  app.post("/api/donors", async (req, res) => {
    try {
      const validatedData = insertDonorSchema.parse(req.body);
      const donor = await storage.createDonor(validatedData);
      res.status(201).json(donor);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error creating donor:", error);
      res.status(500).json({ error: "Failed to create donor" });
    }
  });

  app.patch("/api/donors/:id", requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid donor ID" });
      }

      const donor = await storage.updateDonor(id, req.body);
      if (!donor) {
        return res.status(404).json({ error: "Donor not found" });
      }

      res.json(donor);
    } catch (error) {
      console.error("Error updating donor:", error);
      res.status(500).json({ error: "Failed to update donor" });
    }
  });

  app.delete("/api/donors/:id", requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid donor ID" });
      }

      const deleted = await storage.deleteDonor(id);
      if (!deleted) {
        return res.status(404).json({ error: "Donor not found" });
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting donor:", error);
      res.status(500).json({ error: "Failed to delete donor" });
    }
  });

  app.get("/api/requests", async (_req, res) => {
    try {
      const requests = await storage.getBloodRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching requests:", error);
      res.status(500).json({ error: "Failed to fetch requests" });
    }
  });

  app.post("/api/requests", async (req, res) => {
    try {
      const validatedData = insertBloodRequestSchema.parse(req.body);
      const request = await storage.createBloodRequest(validatedData);
      res.status(201).json(request);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error creating request:", error);
      res.status(500).json({ error: "Failed to create request" });
    }
  });

  app.patch("/api/requests/:id", requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid request ID" });
      }

      const request = await storage.updateBloodRequest(id, req.body);
      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }

      res.json(request);
    } catch (error) {
      console.error("Error updating request:", error);
      res.status(500).json({ error: "Failed to update request" });
    }
  });

  app.get("/api/admin/stats", requireAuth, async (_req: AuthenticatedRequest, res) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ error: "Failed to fetch admin stats" });
    }
  });
}
