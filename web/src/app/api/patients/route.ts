import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { calculateDosageWithAI } from "@/lib/gemini";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("aptamer_therapeutic");
    const patients = await db.collection("patients").find({}).toArray();

    return NextResponse.json(patients);
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to fetch patients" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, age, weight } = body;

    // Validate input
    if (!name || !age || !weight) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Calculate AI-powered dosage
    const dosage = await calculateDosageWithAI({ name, age, weight });

    // Create patient object
    const patient = {
      id: Date.now(),
      name,
      age,
      weight,
      dosage: Math.round(dosage * 100) / 100, // Round to 2 decimal places
      createdAt: new Date(),
    };

    // Save to MongoDB Atlas
    const client = await clientPromise;
    const db = client.db("aptamer_therapeutic");
    await db.collection("patients").insertOne(patient);

    return NextResponse.json(patient);
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Failed to create patient" },
      { status: 500 }
    );
  }
}
