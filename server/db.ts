import { MongoClient, Db } from "mongodb";

let client: MongoClient | null = null;
let dbInstance: Db | null = null;

export async function connectDB(): Promise<Db> {
  if (dbInstance) return dbInstance;

  const uri = process.env.DATABASE_URL;
  if (!uri) {
    throw new Error("DATABASE_URL must be set. Did you forget to provision a database?");
  }

  if (!client) {
    client = new MongoClient(uri);
  }

  await client.connect();
  const dbName = process.env.DATABASE_NAME || "bloodflow_manager";
  dbInstance = client.db(dbName);
  return dbInstance;
}

export const db = {
  getInstance: async () => {
    if (!dbInstance) {
      return await connectDB();
    }
    return dbInstance;
  },
  get client() {
    return client;
  },
};
