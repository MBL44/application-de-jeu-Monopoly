import { MongoClient } from "mongodb";

let clientPromise = globalThis.mongoClientPromise;

export async function getDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("La variable MONGODB_URI est requise pour les API serverless.");
  if (!clientPromise) {
    const client = new MongoClient(uri);
    clientPromise = client.connect();
    if (process.env.NODE_ENV !== "production") globalThis.mongoClientPromise = clientPromise;
  }
  const client = await clientPromise;
  return client.db(process.env.MONGODB_DB || "monopoly");
}
