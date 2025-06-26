import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { Logger } from "@/lib/logger";

export async function GET() {
  try {
    Logger.info("Health check requested");
    
    const health = {
      status: "ok",
      timestamp: new Date().toISOString(),
      version: "1.0.0",
      services: {
        database: "unknown",
        ai: "unknown"
      }
    };

    // Check MongoDB connection
    try {
      const client = await clientPromise;
      await client.db("aptamer_therapeutic").command({ ping: 1 });
      health.services.database = "connected";
    } catch (error) {
      health.services.database = "disconnected";
      Logger.warn("MongoDB health check failed", error);
    }

    // Check AI service
    health.services.ai = process.env.GEMINI_API_KEY ? "configured" : "not_configured";

    const isHealthy = health.services.database === "connected";
    
    Logger.info("Health check completed", health);
    
    return NextResponse.json(health, { 
      status: isHealthy ? 200 : 503 
    });
  } catch (error) {
    Logger.error("Health check error:", error);
    return NextResponse.json(
      { 
        status: "error", 
        message: "Health check failed",
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}
