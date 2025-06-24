// Insert sample patient data for testing

db = db.getSiblingDB("aptamer_therapeutic");

// Get the doctor user ID for assignment
const doctorUser = db.users.findOne({
  email: "doctor@aptamer-therapeutics.com",
});

if (doctorUser) {
  // Insert sample patients
  db.patients.insertMany([
    {
      patientId: "PT001",
      demographics: {
        firstName: "John",
        lastName: "Doe",
        dateOfBirth: new Date("1985-06-15"),
        age: 38,
        gender: "male",
        weight: 75.5,
        height: 175,
        ethnicity: "Caucasian",
        bloodType: "O+",
      },
      contactInfo: {
        phone: "+1-555-0123",
        email: "john.doe@email.com",
        address: {
          street: "123 Main St",
          city: "Boston",
          state: "MA",
          zipCode: "02101",
          country: "USA",
        },
        emergencyContact: {
          name: "Jane Doe",
          relationship: "Spouse",
          phone: "+1-555-0124",
        },
      },
      geneticMarkers: [
        {
          gene: "CYP2D6",
          variant: "*1/*4",
          significance: "likely_pathogenic",
          impact: "medium",
        },
        {
          gene: "ABCB1",
          variant: "C3435T",
          significance: "uncertain",
          impact: "low",
        },
      ],
      medicalHistory: [
        {
          condition: "Hypertension",
          diagnosisDate: new Date("2020-03-15"),
          severity: "mild",
          status: "active",
          notes: "Well controlled with medication",
        },
      ],
      allergies: [
        {
          allergen: "Penicillin",
          reaction: "Rash",
          severity: "moderate",
        },
      ],
      currentMedications: [
        {
          name: "Lisinopril",
          dosage: "10mg",
          frequency: "once daily",
          startDate: new Date("2020-03-20"),
          prescribedBy: "Dr. Johnson",
          indication: "Hypertension",
        },
      ],
      assignedPhysician: doctorUser._id,
      consentStatus: {
        dataUsage: true,
        treatment: true,
        research: false,
        consentDate: new Date(),
      },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      patientId: "PT002",
      demographics: {
        firstName: "Sarah",
        lastName: "Johnson",
        dateOfBirth: new Date("1992-11-28"),
        age: 31,
        gender: "female",
        weight: 62.0,
        height: 165,
        ethnicity: "Hispanic",
        bloodType: "A-",
      },
      contactInfo: {
        phone: "+1-555-0125",
        email: "sarah.johnson@email.com",
        address: {
          street: "456 Oak Ave",
          city: "Cambridge",
          state: "MA",
          zipCode: "02139",
          country: "USA",
        },
        emergencyContact: {
          name: "Maria Johnson",
          relationship: "Mother",
          phone: "+1-555-0126",
        },
      },
      geneticMarkers: [
        {
          gene: "CYP3A4",
          variant: "*1/*22",
          significance: "likely_benign",
          impact: "low",
        },
        {
          gene: "UGT1A1",
          variant: "*1/*28",
          significance: "pathogenic",
          impact: "high",
        },
      ],
      medicalHistory: [
        {
          condition: "Asthma",
          diagnosisDate: new Date("2010-05-10"),
          severity: "mild",
          status: "active",
          notes: "Exercise-induced, well controlled",
        },
      ],
      allergies: [],
      currentMedications: [
        {
          name: "Albuterol",
          dosage: "90mcg",
          frequency: "as needed",
          startDate: new Date("2010-05-15"),
          prescribedBy: "Dr. Williams",
          indication: "Asthma",
        },
      ],
      assignedPhysician: doctorUser._id,
      consentStatus: {
        dataUsage: true,
        treatment: true,
        research: true,
        consentDate: new Date(),
      },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      patientId: "PT003",
      demographics: {
        firstName: "Michael",
        lastName: "Chen",
        dateOfBirth: new Date("1978-02-14"),
        age: 45,
        gender: "male",
        weight: 68.2,
        height: 172,
        ethnicity: "Asian",
        bloodType: "B+",
      },
      contactInfo: {
        phone: "+1-555-0127",
        email: "michael.chen@email.com",
        address: {
          street: "789 Elm St",
          city: "Somerville",
          state: "MA",
          zipCode: "02144",
          country: "USA",
        },
        emergencyContact: {
          name: "Lisa Chen",
          relationship: "Spouse",
          phone: "+1-555-0128",
        },
      },
      geneticMarkers: [
        {
          gene: "CYP2D6",
          variant: "*1/*1",
          significance: "benign",
          impact: "low",
        },
      ],
      medicalHistory: [
        {
          condition: "Type 2 Diabetes",
          diagnosisDate: new Date("2018-09-22"),
          severity: "moderate",
          status: "active",
          notes: "HbA1c well controlled",
        },
        {
          condition: "Hyperlipidemia",
          diagnosisDate: new Date("2019-01-10"),
          severity: "mild",
          status: "active",
          notes: "Controlled with statin therapy",
        },
      ],
      allergies: [
        {
          allergen: "Shellfish",
          reaction: "Anaphylaxis",
          severity: "severe",
        },
      ],
      currentMedications: [
        {
          name: "Metformin",
          dosage: "500mg",
          frequency: "twice daily",
          startDate: new Date("2018-10-01"),
          prescribedBy: "Dr. Smith",
          indication: "Type 2 Diabetes",
        },
        {
          name: "Atorvastatin",
          dosage: "20mg",
          frequency: "once daily",
          startDate: new Date("2019-01-15"),
          prescribedBy: "Dr. Smith",
          indication: "Hyperlipidemia",
        },
      ],
      assignedPhysician: doctorUser._id,
      consentStatus: {
        dataUsage: true,
        treatment: true,
        research: true,
        consentDate: new Date(),
      },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  print("Sample patient data inserted successfully");
  print(
    "Patients created: PT001 (John Doe), PT002 (Sarah Johnson), PT003 (Michael Chen)"
  );
} else {
  print("Doctor user not found - skipping patient data insertion");
}
