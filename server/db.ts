import { MongoClient, Db } from "mongodb";

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

const client = new MongoClient(process.env.DATABASE_URL);
let dbInstance: Db | null = null;

export async function connectDB(): Promise<Db> {
  if (!dbInstance) {
    await client.connect();
    // Extract database name from connection string or use default
    const dbName = process.env.DATABASE_NAME || "bloodflow_manager";
    dbInstance = client.db(dbName);
  }
  return dbInstance;
}

export const db = {
  getInstance: async () => {
    if (!dbInstance) {
      return await connectDB();
    }
    return dbInstance;
  },
  client,
};
