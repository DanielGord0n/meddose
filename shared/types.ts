// Shared types for Web and Mobile apps

export interface Patient {
  id: number;
  name: string;
  age: number;
  weight: number;
  dosage?: number;
  createdAt?: Date;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  details?: string[];
}

export interface HealthStatus {
  status: "ok" | "error";
  timestamp: string;
  version: string;
  services: {
    database: "connected" | "disconnected" | "unknown";
    ai: "configured" | "not_configured" | "unknown";
  };
}
