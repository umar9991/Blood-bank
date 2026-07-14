import { MongoClient, type Db } from "mongodb";

type MongoGlobal = typeof globalThis & {
  _bloodflowMongoClient?: MongoClient;
  _bloodflowMongoPromise?: Promise<MongoClient>;
};

const g = globalThis as MongoGlobal;

export async function connectDB(): Promise<Db> {
  const uri = process.env.DATABASE_URL;
  if (!uri) {
    throw new Error(
      "DATABASE_URL is missing. Add it in Vercel → Project → Settings → Environment Variables, then Redeploy.",
    );
  }

  if (!g._bloodflowMongoPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 10000,
    });
    g._bloodflowMongoClient = client;
    g._bloodflowMongoPromise = client.connect().catch((err) => {
      g._bloodflowMongoPromise = undefined;
      g._bloodflowMongoClient = undefined;
      throw err;
    });
  }

  const client = await g._bloodflowMongoPromise;
  const dbName = process.env.DATABASE_NAME || "bloodflow_manager";
  return client.db(dbName);
}

export const db = {
  getInstance: async () => connectDB(),
  get client() {
    return g._bloodflowMongoClient ?? null;
  },
};
