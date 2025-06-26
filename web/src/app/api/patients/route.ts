import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { calculateDosageWithAI } from "@/lib/gemini";
import { Logger } from "@/lib/logger";
import { validatePatientInput, sanitizePatientInput } from "@/lib/validation";

export async function GET() {
  try {
    Logger.info("Fetching all patients");
    const client = await clientPromise;
    const db = client.db("aptamer_therapeutic");
    const patients = await db.collection("patients").find({}).toArray();

    Logger.info(`Successfully fetched ${patients.length} patients`);
    return NextResponse.json(patients);
  } catch (error) {
    Logger.error("Database error while fetching patients:", error);

    // Return empty array if database is not configured
    if (
      error instanceof Error &&
      error.message.includes("MongoDB URI not configured")
    ) {
      Logger.warn("Database not configured, returning empty patient list");
      return NextResponse.json([]);
    }

    return NextResponse.json(
      { error: "Failed to fetch patients" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  let patient: any = null;

  try {
    const body = await request.json();
    Logger.info("Creating new patient", { body });

    // Sanitize and validate input
    const sanitizedInput = sanitizePatientInput(body);
    const validation = validatePatientInput(sanitizedInput);

    if (!validation.isValid) {
      Logger.warn("Invalid patient input", { errors: validation.errors });
      return NextResponse.json(
        { error: "Validation failed", details: validation.errors },
        { status: 400 }
      );
    }

    const { name, age, weight } = sanitizedInput;

    // Calculate AI-powered dosage
    Logger.info("Calculating dosage with AI", { name, age, weight });
    const dosage = await calculateDosageWithAI({ name, age, weight });

    // Create patient object
    patient = {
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

    Logger.info("Patient created successfully", {
      patientId: patient.id,
      dosage,
    });
    return NextResponse.json(patient);
  } catch (error) {
    Logger.error("API error while creating patient:", error);

    // If database is not configured, still return the patient with calculated dosage
    if (
      error instanceof Error &&
      error.message.includes("MongoDB URI not configured") &&
      patient
    ) {
      Logger.warn("Database not configured, returning patient without saving");
      return NextResponse.json({
        ...patient,
        note: "Patient data not saved - database not configured",
      });
    }

    return NextResponse.json(
      { error: "Failed to create patient" },
      { status: 500 }
    );
  }
}
