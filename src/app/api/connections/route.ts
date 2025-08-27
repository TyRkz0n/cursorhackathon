import { NextRequest, NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";

const DB_NAME = "cursorhackathon";
const COLLECTION = "networking";


export async function GET() {
  try {
    const client = await getMongoClient();
    const db = client.db(DB_NAME);
    const connections = await db.collection(COLLECTION).find().sort({ _id: -1 }).toArray();
    return NextResponse.json(connections);
  } catch (error: any) {
    console.error("GET /api/connections error:", error);
    return NextResponse.json({ error: error?.message || "Unknown error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    if (!data.name || !data.linkedin) {
      return NextResponse.json({ error: "Name and LinkedIn required" }, { status: 400 });
    }
    const client = await getMongoClient();
    const db = client.db(DB_NAME);
    const result = await db.collection(COLLECTION).insertOne({
      name: data.name,
      linkedin: data.linkedin,
      description: data.description || "",
      createdAt: new Date(),
    });
    return NextResponse.json({ insertedId: result.insertedId });
  } catch (error: any) {
    console.error("POST /api/connections error:", error);
    return NextResponse.json({ error: error?.message || "Unknown error" }, { status: 500 });
  }
}
