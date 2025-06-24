const mongoose = require("mongoose");

const treatmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: String,
      required: true,
      ref: "Patient",
    },
    treatmentId: {
      type: String,
      required: true,
      unique: true,
    },
    aptamerInfo: {
      type: {
        type: String,
        required: true,
        enum: ["DNA", "RNA", "peptide"],
      },
      name: {
        type: String,
        required: true,
      },
      sequence: {
        type: String,
        required: true,
      },
      targetProtein: {
        type: String,
        required: true,
      },
      bindingAffinity: {
        value: Number,
        unit: String, // e.g., 'nM', 'μM'
      },
      manufacturingBatch: String,
      expirationDate: Date,
    },
    dosageRecommendation: {
      algorithm: {
        type: String,
        required: true,
      },
      version: {
        type: String,
        required: true,
      },
      recommendedDose: {
        amount: {
          type: Number,
          required: true,
        },
        unit: {
          type: String,
          required: true,
          enum: ["mg", "μg", "ng", "mg/kg", "μg/kg"],
        },
      },
      frequency: {
        type: String,
        required: true, // e.g., 'once daily', 'twice daily', 'every 8 hours'
      },
      duration: {
        value: Number,
        unit: {
          type: String,
          enum: ["days", "weeks", "months"],
        },
      },
      route: {
        type: String,
        enum: [
          "intravenous",
          "subcutaneous",
          "intramuscular",
          "oral",
          "topical",
        ],
        required: true,
      },
      confidenceScore: {
        type: Number,
        min: 0,
        max: 1,
        required: true,
      },
      factors: [
        {
          name: String,
          impact: {
            type: String,
            enum: ["increase", "decrease", "neutral"],
          },
          weight: Number,
        },
      ],
    },
    actualTreatment: {
      prescribedDose: {
        amount: Number,
        unit: String,
      },
      actualDose: {
        amount: Number,
        unit: String,
      },
      frequency: String,
      route: String,
      startDate: {
        type: Date,
        required: true,
      },
      endDate: Date,
      adherence: {
        type: Number,
        min: 0,
        max: 100, // percentage
      },
      prescribedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    },
    monitoring: {
      vitals: [
        {
          parameter: String,
          value: Number,
          unit: String,
          timestamp: Date,
          status: {
            type: String,
            enum: ["normal", "abnormal", "critical"],
          },
        },
      ],
      labResults: [
        {
          testName: String,
          value: Number,
          unit: String,
          referenceRange: String,
          timestamp: Date,
          status: {
            type: String,
            enum: ["normal", "abnormal", "critical"],
          },
        },
      ],
      symptoms: [
        {
          description: String,
          severity: {
            type: Number,
            min: 1,
            max: 10,
          },
          onset: Date,
          duration: String,
          resolved: Boolean,
        },
      ],
    },
    outcomes: {
      effectiveness: {
        score: {
          type: Number,
          min: 0,
          max: 10,
        },
        assessment: {
          type: String,
          enum: ["excellent", "good", "fair", "poor"],
        },
        notes: String,
        assessedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        assessmentDate: Date,
      },
      sideEffects: [
        {
          description: String,
          severity: {
            type: String,
            enum: ["mild", "moderate", "severe"],
          },
          onset: Date,
          resolution: Date,
          causality: {
            type: String,
            enum: ["definite", "probable", "possible", "unlikely"],
          },
          action: String, // action taken
        },
      ],
      qualityOfLife: {
        score: {
          type: Number,
          min: 0,
          max: 100,
        },
        assessmentDate: Date,
        domains: {
          physical: Number,
          emotional: Number,
          social: Number,
          functional: Number,
        },
      },
    },
    status: {
      type: String,
      enum: ["planned", "active", "completed", "discontinued", "on_hold"],
      default: "planned",
    },
    notes: [
      {
        content: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
        author: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        type: {
          type: String,
          enum: ["clinical", "administrative", "research"],
        },
      },
    ],
    flags: [
      {
        type: {
          type: String,
          enum: ["safety", "efficacy", "adherence", "interaction"],
        },
        description: String,
        priority: {
          type: String,
          enum: ["low", "medium", "high", "critical"],
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
        resolvedAt: Date,
        resolvedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
treatmentSchema.index({ patientId: 1 });
treatmentSchema.index({ treatmentId: 1 });
treatmentSchema.index({ status: 1 });
treatmentSchema.index({ "actualTreatment.startDate": -1 });
treatmentSchema.index({ "actualTreatment.prescribedBy": 1 });

// Virtual for treatment duration
treatmentSchema.virtual("treatmentDuration").get(function () {
  if (this.actualTreatment.startDate && this.actualTreatment.endDate) {
    const diffTime = Math.abs(
      this.actualTreatment.endDate - this.actualTreatment.startDate
    );
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }
  return null;
});

// Ensure virtuals are included in JSON output
treatmentSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Treatment", treatmentSchema);
