import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "dev_portfolio";

let clientPromise: Promise<MongoClient> | null = null;

export function mongoConfigured(): boolean {
  return typeof uri === "string" && uri.trim().length > 0;
}

export async function getDb(): Promise<Db> {
  if (!mongoConfigured()) {
    throw new Error("MONGODB_URI is not set");
  }
  if (!clientPromise) {
    const client = new MongoClient(uri as string, {
      serverSelectionTimeoutMS: 5000,
    });
    clientPromise = client.connect();
  }
  const client = await clientPromise;
  return client.db(dbName);
}
