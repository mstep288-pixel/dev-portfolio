import { NextResponse } from "next/server";
import { projects as seedProjects, type Project } from "@/data/projects";
import { getDb, mongoConfigured } from "@/lib/mongo";

export const dynamic = "force-dynamic";

export async function GET() {
  if (mongoConfigured()) {
    try {
      const db = await getDb();
      const docs = await db
        .collection("projects")
        .find({}, { projection: { _id: 0 } })
        .sort({ featured: -1, year: -1 })
        .toArray();
      if (docs.length > 0) {
        return NextResponse.json({
          source: "mongodb",
          projects: docs as unknown as Project[],
        });
      }
    } catch {
      // Fall through to seed data on any database error.
    }
  }
  return NextResponse.json({ source: "seed", projects: seedProjects });
}
