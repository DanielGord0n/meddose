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
            <Text style={styles.patientInfo}>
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
    backgroundColor: "#f7f9fc",
  },
  header: {
    backgroundColor: "#ffffff",
    padding: 20,
    paddingTop: 50,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4.5,
    elevation: 6,
    borderBottomWidth: 4,
    borderBottomColor: "#7DD55C",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#000000",
    letterSpacing: 0.5,
  },
  form: {
    backgroundColor: "#ffffff",
    margin: 20,
    padding: 28,
    borderRadius: 16,
    shadowColor: "#1a365d",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#000000",
  },
  input: {
    borderWidth: 2,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    fontSize: 16,
    color: "#000000",
    backgroundColor: "#ffffff",
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#7DD55C",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#7DD55C",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.6,
    backgroundColor: "#a0aec0",
  },
  buttonText: {
    color: "#000000",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  patients: {
    backgroundColor: "#ffffff",
    margin: 20,
    marginTop: 0,
    padding: 28,
    borderRadius: 16,
    shadowColor: "#1a365d",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  subtitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
    color: "#000000",
  },
  patientCard: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 14,
    padding: 20,
    marginBottom: 16,
    backgroundColor: "#f9fafb",
    borderLeftWidth: 5,
    borderLeftColor: "#7DD55C",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  patientName: {
    fontSize: 19,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 6,
  },
  patientInfo: {
    fontSize: 15,
    color: "#666666",
    marginBottom: 8,
    fontWeight: "500",
  },
  dosage: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16a34a",
    marginTop: 8,
    backgroundColor: "#dcfce7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#7DD55C",
  },
});
