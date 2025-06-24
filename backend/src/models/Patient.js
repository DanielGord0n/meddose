const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    patientId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    demographics: {
      firstName: {
        type: String,
        required: true,
        trim: true,
      },
      lastName: {
        type: String,
        required: true,
        trim: true,
      },
      dateOfBirth: {
        type: Date,
        required: true,
      },
      age: {
        type: Number,
        required: true,
        min: 0,
        max: 150,
      },
      gender: {
        type: String,
        enum: ["male", "female", "other"],
        required: true,
      },
      weight: {
        type: Number,
        required: true,
        min: 0,
        max: 1000, // kg
      },
      height: {
        type: Number,
        required: true,
        min: 0,
        max: 300, // cm
      },
      ethnicity: {
        type: String,
        trim: true,
      },
      bloodType: {
        type: String,
        enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
        trim: true,
      },
    },
    contactInfo: {
      phone: {
        type: String,
        trim: true,
      },
      email: {
        type: String,
        lowercase: true,
        trim: true,
      },
      address: {
        street: String,
        city: String,
        state: String,
        zipCode: String,
        country: String,
      },
      emergencyContact: {
        name: String,
        relationship: String,
        phone: String,
      },
    },
    geneticMarkers: [
      {
        gene: {
          type: String,
          required: true,
        },
        variant: {
          type: String,
          required: true,
        },
        significance: {
          type: String,
          enum: [
            "pathogenic",
            "likely_pathogenic",
            "uncertain",
            "likely_benign",
            "benign",
          ],
        },
        impact: {
          type: String,
          enum: ["high", "medium", "low"],
        },
      },
    ],
    medicalHistory: [
      {
        condition: {
          type: String,
          required: true,
        },
        diagnosisDate: Date,
        severity: {
          type: String,
          enum: ["mild", "moderate", "severe"],
        },
        status: {
          type: String,
          enum: ["active", "resolved", "chronic"],
        },
        notes: String,
      },
    ],
    allergies: [
      {
        allergen: {
          type: String,
          required: true,
        },
        reaction: String,
        severity: {
          type: String,
          enum: ["mild", "moderate", "severe"],
        },
      },
    ],
    currentMedications: [
      {
        name: {
          type: String,
          required: true,
        },
        dosage: String,
        frequency: String,
        startDate: Date,
        prescribedBy: String,
        indication: String,
      },
    ],
    vitalSigns: {
      bloodPressure: {
        systolic: Number,
        diastolic: Number,
        recordedAt: Date,
      },
      heartRate: {
        value: Number,
        recordedAt: Date,
      },
      temperature: {
        value: Number,
        unit: {
          type: String,
          enum: ["celsius", "fahrenheit"],
          default: "celsius",
        },
        recordedAt: Date,
      },
      oxygenSaturation: {
        value: Number,
        recordedAt: Date,
      },
    },
    labResults: [
      {
        testName: String,
        value: Number,
        unit: String,
        referenceRange: String,
        status: {
          type: String,
          enum: ["normal", "abnormal", "critical"],
        },
        testDate: Date,
      },
    ],
    riskFactors: [
      {
        factor: String,
        level: {
          type: String,
          enum: ["low", "medium", "high"],
        },
        notes: String,
      },
    ],
    assignedPhysician: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    consentStatus: {
      dataUsage: {
        type: Boolean,
        default: false,
      },
      treatment: {
        type: Boolean,
        default: false,
      },
      research: {
        type: Boolean,
        default: false,
      },
      consentDate: Date,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
patientSchema.index({ patientId: 1 });
patientSchema.index({
  "demographics.lastName": 1,
  "demographics.firstName": 1,
});
patientSchema.index({ assignedPhysician: 1 });
patientSchema.index({ createdAt: -1 });

// Virtual for full name
patientSchema.virtual("fullName").get(function () {
  return `${this.demographics.firstName} ${this.demographics.lastName}`;
});

// Virtual for BMI calculation
patientSchema.virtual("bmi").get(function () {
  if (this.demographics.weight && this.demographics.height) {
    const heightInMeters = this.demographics.height / 100;
    return (
      this.demographics.weight /
      (heightInMeters * heightInMeters)
    ).toFixed(1);
  }
  return null;
});

// Ensure virtuals are included in JSON output
patientSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Patient", patientSchema);
