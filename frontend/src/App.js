import React, { useState } from "react";
import "./App.css";

function App() {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    weight: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.age && formData.weight) {
      const newPatient = {
        id: Date.now(),
        ...formData,
        dosage: parseFloat(formData.weight) * 0.5,
      };
      setPatients([...patients, newPatient]);
      setFormData({ name: "", age: "", weight: "" });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Aptamer Therapeutic Platform</h1>
        <p>Simple AI-Driven Medicine Platform</p>
      </header>

      <main>
        <div className="container">
          <div className="form-section">
            <h2>Add New Patient</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Patient Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter patient name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Age:</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter age"
                  required
                />
              </div>
              <div className="form-group">
                <label>Weight (kg):</label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="Enter weight"
                  required
                />
              </div>
              <button type="submit">Add Patient</button>
            </form>
          </div>

          <div className="patients-section">
            <h2>Patients ({patients.length})</h2>
            {patients.length === 0 ? (
              <p>No patients added yet. Add a patient above!</p>
            ) : (
              <div className="patients-list">
                {patients.map((patient) => (
                  <div key={patient.id} className="patient-card">
                    <h3>{patient.name}</h3>
                    <p>Age: {patient.age}</p>
                    <p>Weight: {patient.weight} kg</p>
                    <p>
                      <strong>Recommended Dosage: {patient.dosage} mg</strong>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
