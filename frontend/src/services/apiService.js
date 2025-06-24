// Simple API service to demonstrate architecture
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3000/api";

class ApiService {
  // Simple GET request
  async get(endpoint) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("API GET error:", error);
      throw error;
    }
  }

  // Simple POST request
  async post(endpoint, data) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("API POST error:", error);
      throw error;
    }
  }

  // Health check
  async checkHealth() {
    return this.get("/health");
  }

  // Patient operations
  async getPatients() {
    return this.get("/patients");
  }

  async createPatient(patientData) {
    return this.post("/patients", patientData);
  }

  // Dosage calculation
  async calculateDosage(patientId, geneticData) {
    return this.post("/dosage/calculate", { patientId, geneticData });
  }
}

export default new ApiService();
