import "dotenv/config";
import { db } from "./db";
import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";

function generateDonorId(): string {
  return "BL" + randomBytes(4).toString("hex").toUpperCase();
}

const sampleDonors = [
  { fullName: "Ali Ahmed", email: "ali.ahmed@gmail.com", phone: "03001234567", bloodGroup: "A+", city: "Karachi", age: 28, address: "Block 5, Gulshan-e-Iqbal", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-15" },
  { fullName: "Fatima Khan", email: "fatima.khan@gmail.com", phone: "03011234568", bloodGroup: "B+", city: "Lahore", age: 32, address: "Model Town, Lahore", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-08-20" },
  { fullName: "Hassan Ali", email: "hassan.ali@gmail.com", phone: "03021234569", bloodGroup: "O+", city: "Islamabad", age: 25, address: "Sector F-7, Islamabad", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-10-05" },
  { fullName: "Ayesha Malik", email: "ayesha.malik@gmail.com", phone: "03031234570", bloodGroup: "AB+", city: "Faisalabad", age: 35, address: "Satiana Road, Faisalabad", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-07-12" },
  { fullName: "Muhammad Usman", email: "muhammad.usman@gmail.com", phone: "03041234571", bloodGroup: "A-", city: "Rawalpindi", age: 30, address: "Raja Bazaar, Rawalpindi", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-11-01" },
  { fullName: "Zainab Sheikh", email: "zainab.sheikh@gmail.com", phone: "03051234572", bloodGroup: "B-", city: "Multan", age: 27, address: "Cantt Area, Multan", isAvailable: false, isEmergencyDonor: false, lastDonationDate: "2024-06-18" },
  { fullName: "Hamza Raza", email: "hamza.raza@gmail.com", phone: "03061234573", bloodGroup: "O-", city: "Peshawar", age: 40, address: "University Road, Peshawar", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-28" },
  { fullName: "Sana Iqbal", email: "sana.iqbal@gmail.com", phone: "03071234574", bloodGroup: "AB-", city: "Quetta", age: 33, address: "Jinnah Road, Quetta", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-08-05" },
  { fullName: "Bilal Hassan", email: "bilal.hassan@gmail.com", phone: "03081234575", bloodGroup: "A+", city: "Sialkot", age: 29, address: "Allama Iqbal Road, Sialkot", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-10-20" },
  { fullName: "Hira Zafar", email: "hira.zafar@gmail.com", phone: "03091234576", bloodGroup: "B+", city: "Gujranwala", age: 26, address: "GT Road, Gujranwala", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-11-10" },
  { fullName: "Omar Farooq", email: "omar.farooq@gmail.com", phone: "03101234577", bloodGroup: "O+", city: "Hyderabad", age: 38, address: "Qasimabad, Hyderabad", isAvailable: false, isEmergencyDonor: false, lastDonationDate: "2024-05-22" },
  { fullName: "Mariam Abbas", email: "mariam.abbas@gmail.com", phone: "03111234578", bloodGroup: "A+", city: "Bahawalpur", age: 31, address: "Model Town, Bahawalpur", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-08" },
  { fullName: "Tariq Mehmood", email: "tariq.mehmood@gmail.com", phone: "03121234579", bloodGroup: "B-", city: "Sargodha", age: 45, address: "Cantt Area, Sargodha", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-07-30" },
  { fullName: "Sara Nadeem", email: "sara.nadeem@gmail.com", phone: "03131234580", bloodGroup: "AB+", city: "Sukkur", age: 28, address: "Rohri Bypass, Sukkur", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-10-15" },
  { fullName: "Ahmed Rizwan", email: "ahmed.rizwan@gmail.com", phone: "03141234581", bloodGroup: "O-", city: "Larkana", age: 34, address: "Station Road, Larkana", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-08-25" },
  { fullName: "Nida Aslam", email: "nida.aslam@gmail.com", phone: "03151234582", bloodGroup: "A-", city: "Karachi", age: 24, address: "Clifton, Karachi", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-11-05" },
  { fullName: "Waseem Akram", email: "waseem.akram@gmail.com", phone: "03161234583", bloodGroup: "B+", city: "Lahore", age: 42, address: "DHA Phase 5, Lahore", isAvailable: false, isEmergencyDonor: false, lastDonationDate: "2024-04-10" },
  { fullName: "Rabia Tariq", email: "rabia.tariq@gmail.com", phone: "03171234584", bloodGroup: "O+", city: "Islamabad", age: 30, address: "Sector G-11, Islamabad", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-18" },
  { fullName: "Faisal Naeem", email: "faisal.naeem@gmail.com", phone: "03181234585", bloodGroup: "AB-", city: "Faisalabad", age: 36, address: "Peoples Colony, Faisalabad", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-10-02" },
  { fullName: "Amina Shahid", email: "amina.shahid@gmail.com", phone: "03191234586", bloodGroup: "A+", city: "Rawalpindi", age: 29, address: "Chaklala Scheme, Rawalpindi", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-08-14" },
  { fullName: "Imran Yousuf", email: "imran.yousuf@gmail.com", phone: "03201234587", bloodGroup: "O+", city: "Multan", age: 33, address: "Bosan Road, Multan", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-10-28" },
  { fullName: "Khadija Rehman", email: "khadija.rehman@gmail.com", phone: "03211234588", bloodGroup: "B+", city: "Peshawar", age: 27, address: "Hayatabad, Peshawar", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-09-05" },
  { fullName: "Saad Mahmood", email: "saad.mahmood@gmail.com", phone: "03221234589", bloodGroup: "A-", city: "Quetta", age: 39, address: "Sariab Road, Quetta", isAvailable: true, isEmergencyDonor: false, lastDonationDate: "2024-07-20" },
  { fullName: "Hina Javed", email: "hina.javed@gmail.com", phone: "03231234590", bloodGroup: "AB+", city: "Sialkot", age: 26, address: "Daska Road, Sialkot", isAvailable: false, isEmergencyDonor: false, lastDonationDate: "2024-06-05" },
  { fullName: "Zubair Ali", email: "zubair.ali@gmail.com", phone: "03241234591", bloodGroup: "O-", city: "Gujranwala", age: 31, address: "GT Road, Gujranwala", isAvailable: true, isEmergencyDonor: true, lastDonationDate: "2024-11-12" },
];

async function seed() {
  console.log("Seeding database...");
  
  try {
    const database = await db.getInstance();
    
    // Check if admin exists
    const existingAdmin = await database.collection("adminUsers").findOne({ username: "admin" });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash("bloodlink2024", 10);
      await database.collection("adminUsers").insertOne({
        username: "admin",
        password: hashedPassword,
        createdAt: new Date(),
      });
      console.log("Created default admin account (username: admin, password: bloodlink2024)");
    } else {
      console.log("Admin account already exists, skipping...");
    }

    // Replace all existing donors with Pakistani data
    const existingDonorsCount = await database.collection("donors").countDocuments();
    if (existingDonorsCount > 0) {
      console.log(`Found ${existingDonorsCount} existing donors. Replacing with Pakistani data...`);
      await database.collection("donors").deleteMany({});
      console.log("Deleted all existing donors.");
    }
    
    const donorsToInsert = sampleDonors.map(donor => ({
      ...donor,
      donorId: generateDonorId(),
      createdAt: new Date(),
    }));
    await database.collection("donors").insertMany(donorsToInsert);
    console.log(`Successfully added ${sampleDonors.length} Pakistani donors!`);
  } catch (error) {
    console.error("Error seeding database:", error);
  }
  
  process.exit(0);
}

seed();
