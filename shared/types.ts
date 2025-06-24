// Shared types for Web and Mobile apps

export interface Patient {
  id: number;
  name: string;
  age: number;
  weight: number;
  dosage?: number;
  geneticMarkers?: string[];
  createdAt: Date;
}

export interface DosageRequest {
  patientId: number;
  weight: number;
  age: number;
  geneticMarkers?: string[];
}

export interface DosageResponse {
  patientId: number;
  dosage: number;
  confidence: number;
  reasoning: string;
}

export interface NotificationPayload {
  title: string;
  body: string;
  patientId?: number;
  type: "dosage_update" | "appointment_reminder" | "general";
}
