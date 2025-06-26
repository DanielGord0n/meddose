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
      <header className="bg-white text-black py-8 shadow-lg border-b-4 border-green-400">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold tracking-wide text-center text-black">
            Aptamer Therapeutic Platform
          </h1>
          <p className="text-gray-600 text-center mt-2 text-lg">
            AI-Powered Personalized Drug Delivery
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 max-w-2xl">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-slate-200">
          <h2 className="text-3xl font-bold text-black mb-8 text-center">
            Add New Patient
          </h2>
          <form onSubmit={addPatient} className="space-y-6">
            <div>
              <label className="block text-base font-bold text-black mb-3">
                Patient Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-green-400 focus:border-green-400 text-black transition-all duration-200 font-medium text-lg"
                placeholder="Enter patient name"
                required
              />
            </div>

            <div>
              <label className="block text-base font-bold text-black mb-3">
                Age
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-green-400 focus:border-green-400 text-black transition-all duration-200 font-medium text-lg"
                placeholder="Enter age"
                required
              />
            </div>

            <div>
              <label className="block text-base font-bold text-black mb-3">
                Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-green-400 focus:border-green-400 text-black transition-all duration-200 font-medium text-lg"
                placeholder="Enter weight"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-400 hover:bg-green-500 text-black py-4 px-6 rounded-xl disabled:opacity-50 font-bold text-xl shadow-lg transition-all duration-200 border-2 border-green-400 hover:border-green-500"
            >
              {loading ? "Adding..." : "Add Patient"}
            </button>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <h2 className="text-3xl font-bold text-black mb-6 text-center">
            Patients ({patients.length})
          </h2>
          {patients.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-xl">No patients added yet</p>
              <p className="text-gray-500 mt-2">
                Add your first patient above to get started
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className="border-2 border-gray-200 rounded-xl p-6 bg-gray-50 hover:bg-gray-100 transition-colors duration-200 border-l-6 border-l-green-400"
                >
                  <h3 className="font-bold text-2xl text-black mb-2">
                    {patient.name}
                  </h3>
                  <p className="text-gray-700 text-lg font-medium mb-3">
                    Age: {patient.age}, Weight: {patient.weight}kg
                  </p>
                  <div className="bg-green-100 border border-green-400 rounded-lg px-4 py-2 inline-block">
                    <p className="text-green-800 font-bold text-lg">
                      Dosage: {patient.dosage}mg
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
