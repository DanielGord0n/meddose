"use client";

import { useState } from "react";

interface Patient {
  id: number;
  name: string;
  age: number;
  weight: number;
  dosage?: number;
}

export default function Home() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [loading, setLoading] = useState(false);

  const addPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !age || !weight) return;

    setLoading(true);
    try {
      const response = await fetch("/api/patients", {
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
        alert(`Patient added! Dosage: ${newPatient.dosage} mg`);
      } else {
        alert("Failed to add patient");
      }
    } catch (error) {
      console.error("Failed to add patient:", error);
      alert("Connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Aptamer Therapeutic Platform</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Add New Patient
          </h2>
          <form onSubmit={addPatient} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Patient Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="Enter patient name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Age
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="Enter age"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="Enter weight"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 font-semibold text-lg"
            >
              {loading ? "Adding..." : "Add Patient"}
            </button>
          </form>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Patients ({patients.length})
          </h2>
          {patients.length === 0 ? (
            <p className="text-gray-600 text-lg">No patients added yet</p>
          ) : (
            <div className="space-y-4">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                >
                  <h3 className="font-bold text-xl text-gray-900">
                    {patient.name}
                  </h3>
                  <p className="text-gray-800 text-lg">
                    Age: {patient.age}, Weight: {patient.weight}kg
                  </p>
                  <p className="text-green-700 font-bold text-lg">
                    Dosage: {patient.dosage}mg
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
