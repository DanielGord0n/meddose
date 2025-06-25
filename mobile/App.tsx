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
import { StatusBar } from "expo-status-bar";
import Constants from "expo-constants";

interface Patient {
  id: number;
  name: string;
  age: number;
  weight: number;
  dosage?: number;
}

const API_BASE_URL =
  Constants.expoConfig?.extra?.apiUrl || "http://192.168.2.148:3000/api";

export default function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [loading, setLoading] = useState(false);

  const addPatient = async () => {
    if (!name || !age || !weight) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/patients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          age: parseInt(age),
          weight: parseFloat(weight),
        }),
      });

      if (response.ok) {
        const newPatient = await response.json();
        setPatients([...patients, newPatient]);
        setName("");
        setAge("");
        setWeight("");
        Alert.alert(
          "Success",
          `Patient added! Dosage: ${newPatient.dosage} mg`
        );
      } else {
        Alert.alert("Error", "Failed to add patient");
      }
    } catch (error) {
      Alert.alert("Error", "Connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.title}>Aptamer Therapeutic</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Patient Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter name"
        />

        <Text style={styles.label}>Age</Text>
        <TextInput
          style={styles.input}
          value={age}
          onChangeText={setAge}
          placeholder="Enter age"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          value={weight}
          onChangeText={setWeight}
          placeholder="Enter weight"
          keyboardType="numeric"
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={addPatient}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Adding..." : "Add Patient"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.patients}>
        <Text style={styles.subtitle}>Patients ({patients.length})</Text>
        {patients.map((patient) => (
          <View key={patient.id} style={styles.patientCard}>
            <Text style={styles.patientName}>{patient.name}</Text>
            <Text>
              Age: {patient.age}, Weight: {patient.weight}kg
            </Text>
            <Text style={styles.dosage}>Dosage: {patient.dosage}mg</Text>
          </View>
        ))}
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
    paddingTop: 50,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  form: {
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 15,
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
  patients: {
    backgroundColor: "white",
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 8,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    color: "#333",
  },
  patientCard: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 6,
    padding: 15,
    marginBottom: 10,
  },
  patientName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  dosage: {
    fontSize: 16,
    fontWeight: "600",
    color: "#059669",
    marginTop: 5,
  },
});
