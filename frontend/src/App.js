import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Paper, 
  Button, 
  TextField,
  Grid,
  Card,
  CardContent
} from '@mui/material';

function App() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [newPatient, setNewPatient] = useState({
    firstName: '',
    lastName: '',
    age: '',
    weight: '',
    geneticMarkers: ''
  });

  // Simple patient form handler
  const handleAddPatient = () => {
    if (newPatient.firstName && newPatient.lastName) {
      const patient = {
        id: Date.now(),
        ...newPatient,
        age: parseInt(newPatient.age) || 0,
        weight: parseFloat(newPatient.weight) || 0
      };
      setPatients([...patients, patient]);
      setNewPatient({ firstName: '', lastName: '', age: '', weight: '', geneticMarkers: '' });
    }
  };

  // Simple dosage calculation (placeholder)
  const calculateDosage = (patient) => {
    const baseDosage = patient.weight * 0.5; // Simple calculation
    return Math.round(baseDosage * 100) / 100;
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Aptamer Therapeutic Platform
        </Typography>
        <Typography variant="h6" color="text.secondary">
          AI-Driven Personalized Medicine Platform
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Patient Registration Form */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Add New Patient
            </Typography>
            <Box component="form" sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="First Name"
                value={newPatient.firstName}
                onChange={(e) => setNewPatient({...newPatient, firstName: e.target.value})}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Last Name"
                value={newPatient.lastName}
                onChange={(e) => setNewPatient({...newPatient, lastName: e.target.value})}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Age"
                type="number"
                value={newPatient.age}
                onChange={(e) => setNewPatient({...newPatient, age: e.target.value})}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Weight (kg)"
                type="number"
                value={newPatient.weight}
                onChange={(e) => setNewPatient({...newPatient, weight: e.target.value})}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Genetic Markers"
                multiline
                rows={2}
                value={newPatient.geneticMarkers}
                onChange={(e) => setNewPatient({...newPatient, geneticMarkers: e.target.value})}
                sx={{ mb: 2 }}
                placeholder="e.g., BRCA1, TP53, etc."
              />
              <Button 
                variant="contained" 
                onClick={handleAddPatient}
                fullWidth
              >
                Add Patient
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Patient List */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Patients ({patients.length})
            </Typography>
            {patients.length === 0 ? (
              <Typography color="text.secondary">
                No patients added yet. Add a patient to get started.
              </Typography>
            ) : (
              <Box sx={{ mt: 2 }}>
                {patients.map((patient) => (
                  <Card key={patient.id} sx={{ mb: 2 }}>
                    <CardContent>
                      <Typography variant="h6">
                        {patient.firstName} {patient.lastName}
                      </Typography>
                      <Typography color="text.secondary">
                        Age: {patient.age}, Weight: {patient.weight}kg
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        Recommended Dosage: {calculateDosage(patient)}mg
                      </Typography>
                      {patient.geneticMarkers && (
                        <Typography variant="body2" color="text.secondary">
                          Genetic Markers: {patient.geneticMarkers}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Architecture Info */}
      <Box sx={{ mt: 4 }}>
        <Paper sx={{ p: 3, bgcolor: 'grey.50' }}>
          <Typography variant="h6" gutterBottom>
            Current Architecture Status
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="primary">Frontend</Typography>
                <Typography variant="caption">React (Active)</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="primary">Backend</Typography>
                <Typography variant="caption">Node.js + Express</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="primary">ML Service</Typography>
                <Typography variant="caption">Python + FastAPI</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="primary">Database</Typography>
                <Typography variant="caption">MongoDB</Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </Container>
  );
}

export default App;
