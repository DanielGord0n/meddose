import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";

interface Patient {
  id: number;
  name: string;
  age: number;
  weight: number;
  dosage?: number;
}

const API_BASE_URL = "http://localhost:3000/api"; // Change to your server URL

export default function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    weight: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!formData.name || !formData.age || !formData.weight) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/patients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          age: parseInt(formData.age),
          weight: parseFloat(formData.weight),
        }),
      });

      const newPatient = await response.json();
      setPatients([...patients, newPatient]);
      setFormData({ name: "", age: "", weight: "" });
      Alert.alert("Success", "Patient added successfully!");
    } catch (error) {
      Alert.alert("Error", "Failed to add patient");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Aptamer Therapeutic</Text>
        <Text style={styles.subtitle}>Mobile Platform</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>Add New Patient</Text>

        <TextInput
          style={styles.input}
          placeholder="Patient Name"
          value={formData.name}
          onChangeText={(text) => setFormData({ ...formData, name: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Age"
          value={formData.age}
          onChangeText={(text) => setFormData({ ...formData, age: text })}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Weight (kg)"
          value={formData.weight}
          onChangeText={(text) => setFormData({ ...formData, weight: text })}
          keyboardType="numeric"
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Processing..." : "Add Patient & Calculate Dosage"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.patientsContainer}>
        <Text style={styles.sectionTitle}>Patients ({patients.length})</Text>

        {patients.length === 0 ? (
          <Text style={styles.emptyText}>No patients added yet</Text>
        ) : (
          patients.map((patient) => (
            <View key={patient.id} style={styles.patientCard}>
              <Text style={styles.patientName}>{patient.name}</Text>
              <Text style={styles.patientInfo}>Age: {patient.age} years</Text>
              <Text style={styles.patientInfo}>
                Weight: {patient.weight} kg
              </Text>
              <Text style={styles.dosageText}>
                AI Recommended Dosage: {patient.dosage} mg
              </Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#2563eb",
    padding: 20,
    paddingTop: 60,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  subtitle: {
    fontSize: 16,
    color: "#bfdbfe",
    marginTop: 4,
  },
  formContainer: {
    backgroundColor: "white",
    margin: 16,
    padding: 20,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  patientsContainer: {
    backgroundColor: "white",
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    color: "#374151",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  emptyText: {
    color: "#6b7280",
    textAlign: "center",
    fontSize: 16,
  },
  patientCard: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 6,
    padding: 16,
    marginBottom: 12,
  },
  patientName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
  },
  patientInfo: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
  },
  dosageText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#059669",
    marginTop: 8,
  },
});
