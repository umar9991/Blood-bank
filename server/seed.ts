import { db } from "./db";
import { donors, adminUsers } from "@shared/schema";
import { randomBytes } from "crypto";
import bcrypt from "bcrypt";

function generateDonorId(): string {
  return "BL" + randomBytes(4).toString("hex").toUpperCase();
}

const sampleDonors = [
  { fullName: "Michael Johnson", email: "michael.j@email.com", phone: "5551234567", bloodGroup: "A+", city: "New York", age: 28, address: "123 Broadway Ave, Manhattan", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-15" },
  { fullName: "Sarah Williams", email: "sarah.w@email.com", phone: "5551234568", bloodGroup: "B+", city: "Los Angeles", age: 32, address: "456 Sunset Blvd, Hollywood", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-08-20" },
  { fullName: "David Miller", email: "david.m@email.com", phone: "5551234569", bloodGroup: "O+", city: "Chicago", age: 25, address: "789 Lake Shore Dr", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-10-05" },
  { fullName: "Emily Davis", email: "emily.d@email.com", phone: "5551234570", bloodGroup: "AB+", city: "Houston", age: 35, address: "101 Texas Ave, Downtown", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-07-12" },
  { fullName: "James Wilson", email: "james.w@email.com", phone: "5551234571", bloodGroup: "A-", city: "Phoenix", age: 30, address: "202 Desert Rd, Scottsdale", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-11-01" },
  { fullName: "Jennifer Brown", email: "jennifer.b@email.com", phone: "5551234572", bloodGroup: "B-", city: "Philadelphia", age: 27, address: "303 Liberty St", isAvailable: false, isEmergencyDonor: false, lastDonationDate: "2024-06-18" },
  { fullName: "Robert Taylor", email: "robert.t@email.com", phone: "5551234573", bloodGroup: "O-", city: "San Antonio", age: 40, address: "404 Alamo Plaza", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-28" },
  { fullName: "Lisa Anderson", email: "lisa.a@email.com", phone: "5551234574", bloodGroup: "AB-", city: "San Diego", age: 33, address: "505 Pacific Beach Blvd", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-08-05" },
  { fullName: "Christopher Thomas", email: "chris.t@email.com", phone: "5551234575", bloodGroup: "A+", city: "Dallas", age: 29, address: "606 Commerce St", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-10-20" },
  { fullName: "Patricia Jackson", email: "patricia.j@email.com", phone: "5551234576", bloodGroup: "B+", city: "San Jose", age: 26, address: "707 Silicon Valley Way", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-11-10" },
  { fullName: "Matthew White", email: "matthew.w@email.com", phone: "5551234577", bloodGroup: "O+", city: "Austin", age: 38, address: "808 Congress Ave", isAvailable: false, isEmergencyDonor: false, lastDonationDate: "2024-05-22" },
  { fullName: "Amanda Harris", email: "amanda.h@email.com", phone: "5551234578", bloodGroup: "A+", city: "Jacksonville", age: 31, address: "909 Beach Blvd", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-08" },
  { fullName: "Daniel Martin", email: "daniel.m@email.com", phone: "5551234579", bloodGroup: "B-", city: "Fort Worth", age: 45, address: "1010 Sundance Square", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-07-30" },
  { fullName: "Jessica Garcia", email: "jessica.g@email.com", phone: "5551234580", bloodGroup: "AB+", city: "Columbus", age: 28, address: "1111 High St", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-10-15" },
  { fullName: "Anthony Rodriguez", email: "anthony.r@email.com", phone: "5551234581", bloodGroup: "O-", city: "Charlotte", age: 34, address: "1212 Trade St", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-08-25" },
  { fullName: "Michelle Martinez", email: "michelle.m@email.com", phone: "5551234582", bloodGroup: "A-", city: "New York", age: 24, address: "1313 Park Ave", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-11-05" },
  { fullName: "Kevin Lee", email: "kevin.l@email.com", phone: "5551234583", bloodGroup: "B+", city: "Los Angeles", age: 42, address: "1414 Rodeo Dr", isAvailable: false, isEmergencyDonor: false, lastDonationDate: "2024-04-10" },
  { fullName: "Stephanie Clark", email: "stephanie.c@email.com", phone: "5551234584", bloodGroup: "O+", city: "Chicago", age: 30, address: "1515 Michigan Ave", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-18" },
  { fullName: "Brian Lewis", email: "brian.l@email.com", phone: "5551234585", bloodGroup: "AB-", city: "Houston", age: 36, address: "1616 Westheimer Rd", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-10-02" },
  { fullName: "Nicole Walker", email: "nicole.w@email.com", phone: "5551234586", bloodGroup: "A+", city: "Phoenix", age: 29, address: "1717 Camelback Rd", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-08-14" },
  { fullName: "Mark Hall", email: "mark.h@email.com", phone: "5551234587", bloodGroup: "O+", city: "Dallas", age: 33, address: "1818 Elm St", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-10-28" },
  { fullName: "Rachel Young", email: "rachel.y@email.com", phone: "5551234588", bloodGroup: "B+", city: "San Diego", age: 27, address: "1919 Harbor Dr", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-05" },
  { fullName: "Steven King", email: "steven.k@email.com", phone: "5551234589", bloodGroup: "A-", city: "San Jose", age: 39, address: "2020 El Camino Real", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-07-20" },
  { fullName: "Laura Wright", email: "laura.w@email.com", phone: "5551234590", bloodGroup: "AB+", city: "Austin", age: 26, address: "2121 6th St", isAvailable: false, isEmergencyDonor: false, lastDonationDate: "2024-06-05" },
  { fullName: "Andrew Scott", email: "andrew.s@email.com", phone: "5551234591", bloodGroup: "O-", city: "Charlotte", age: 31, address: "2222 South Blvd", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-11-12" },
];

async function seed() {
  console.log("Seeding database...");
  
  try {
    const existingAdmin = await db.select().from(adminUsers).limit(1);
    if (existingAdmin.length === 0) {
      const hashedPassword = await bcrypt.hash("bloodlink2024", 10);
      await db.insert(adminUsers).values({
        username: "admin",
        password: hashedPassword,
      });
      console.log("Created default admin account (username: admin, password: bloodlink2024)");
    } else {
      console.log("Admin account already exists, skipping...");
    }

    const existingDonors = await db.select().from(donors).limit(1);
    if (existingDonors.length === 0) {
      for (const donor of sampleDonors) {
        const donorId = generateDonorId();
        await db.insert(donors).values({ ...donor, donorId });
      }
      console.log(`Successfully added ${sampleDonors.length} sample donors!`);
    } else {
      console.log("Donors already exist, skipping...");
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }
  
  process.exit(0);
}

seed();
