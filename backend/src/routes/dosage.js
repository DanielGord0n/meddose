const express = require("express");
const { body, validationResult } = require("express-validator");
const axios = require("axios");
const Patient = require("../models/Patient");
const Treatment = require("../models/Treatment");
const { auth, authorize } = require("../middleware/auth");
const logger = require("../utils/logger");

const router = express.Router();

// Get dosage recommendation
router.post(
  "/recommend",
  auth,
  authorize("doctor", "nurse"),
  [
    body("patientId").trim().isLength({ min: 1 }),
    body("aptamerType").isIn(["DNA", "RNA", "peptide"]),
    body("targetProtein").trim().isLength({ min: 1 }),
    body("route").isIn([
      "intravenous",
      "subcutaneous",
      "intramuscular",
      "oral",
      "topical",
    ]),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { patientId, aptamerType, targetProtein, route, aptamerSequence } =
        req.body;

      // Get patient data
      const patient = await Patient.findOne({ patientId });
      if (!patient) {
        return res.status(404).json({
          success: false,
          message: "Patient not found",
        });
      }

      // Check if user has permission to access this patient
      if (
        req.user.role !== "admin" &&
        patient.assignedPhysician.toString() !== req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Prepare data for ML service
      const mlRequestData = {
        patient: {
          age: patient.demographics.age,
          weight: patient.demographics.weight,
          height: patient.demographics.height,
          gender: patient.demographics.gender,
          bloodType: patient.demographics.bloodType,
          geneticMarkers: patient.geneticMarkers,
          medicalHistory: patient.medicalHistory,
          allergies: patient.allergies,
          currentMedications: patient.currentMedications,
          vitalSigns: patient.vitalSigns,
          labResults: patient.labResults,
          riskFactors: patient.riskFactors,
        },
        aptamer: {
          type: aptamerType,
          sequence: aptamerSequence,
          targetProtein: targetProtein,
        },
        treatment: {
          route: route,
        },
      };

      // Call ML service
      const mlServiceUrl =
        process.env.ML_SERVICE_URL || "http://localhost:8000";
      const mlResponse = await axios.post(
        `${mlServiceUrl}/predict/dosage`,
        mlRequestData,
        {
          timeout: 30000,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const recommendation = mlResponse.data;

      // Create treatment record with recommendation
      const treatment = new Treatment({
        patientId: patient.patientId,
        treatmentId: `TRT-${Date.now()}-${Math.random()
          .toString(36)
          .substr(2, 9)}`,
        aptamerInfo: {
          type: aptamerType,
          name: recommendation.aptamerName || "Custom Aptamer",
          sequence: aptamerSequence || "N/A",
          targetProtein: targetProtein,
        },
        dosageRecommendation: {
          algorithm: recommendation.algorithm || "AptamerML-v1.0",
          version: recommendation.version || "1.0.0",
          recommendedDose: {
            amount: recommendation.dosage.amount,
            unit: recommendation.dosage.unit,
          },
          frequency: recommendation.frequency,
          duration: recommendation.duration,
          route: route,
          confidenceScore: recommendation.confidence,
          factors: recommendation.factors || [],
        },
        actualTreatment: {
          prescribedBy: req.user._id,
          startDate: new Date(),
        },
        status: "planned",
      });

      await treatment.save();

      // Emit real-time notification
      const io = req.app.get("io");
      io.to(`patient_${patient.patientId}`).emit("dosage_recommendation", {
        patientId: patient.patientId,
        treatmentId: treatment.treatmentId,
        recommendation: recommendation,
        timestamp: new Date(),
      });

      logger.info(
        `Dosage recommendation generated for patient ${patientId} by ${req.user.email}`
      );

      res.json({
        success: true,
        message: "Dosage recommendation generated successfully",
        data: {
          treatmentId: treatment.treatmentId,
          recommendation: recommendation,
          patient: {
            id: patient.patientId,
            name: patient.fullName,
            age: patient.demographics.age,
            weight: patient.demographics.weight,
          },
        },
      });
    } catch (error) {
      logger.error("Dosage recommendation error:", error);

      if (error.code === "ECONNREFUSED" || error.code === "ETIMEDOUT") {
        return res.status(503).json({
          success: false,
          message:
            "ML service is currently unavailable. Please try again later.",
        });
      }

      if (error.response && error.response.data) {
        return res.status(error.response.status || 500).json({
          success: false,
          message: error.response.data.message || "ML service error",
        });
      }

      res.status(500).json({
        success: false,
        message: "Server error while generating dosage recommendation",
      });
    }
  }
);

// Get dosage history for a patient
router.get("/history/:patientId", auth, async (req, res) => {
  try {
    const { patientId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Check if patient exists and user has access
    const patient = await Patient.findOne({ patientId });
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found",
      });
    }

    if (
      req.user.role !== "admin" &&
      patient.assignedPhysician.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const treatments = await Treatment.find({ patientId })
      .populate("actualTreatment.prescribedBy", "firstName lastName")
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);

    const total = await Treatment.countDocuments({ patientId });

    res.json({
      success: true,
      data: treatments,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    logger.error("Get dosage history error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching dosage history",
    });
  }
});

// Update dosage recommendation
router.put(
  "/recommendation/:treatmentId",
  auth,
  authorize("doctor"),
  [
    body("actualDose.amount").optional().isFloat({ min: 0 }),
    body("actualDose.unit").optional().trim(),
    body("frequency").optional().trim(),
    body("notes").optional().trim(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { treatmentId } = req.params;
      const updates = req.body;

      const treatment = await Treatment.findOne({ treatmentId });
      if (!treatment) {
        return res.status(404).json({
          success: false,
          message: "Treatment not found",
        });
      }

      // Check if user has permission to update this treatment
      if (
        treatment.actualTreatment.prescribedBy.toString() !==
        req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Update treatment
      if (updates.actualDose) {
        treatment.actualTreatment.actualDose = updates.actualDose;
      }
      if (updates.frequency) {
        treatment.actualTreatment.frequency = updates.frequency;
      }
      if (updates.notes) {
        treatment.notes.push({
          content: updates.notes,
          author: req.user._id,
          type: "clinical",
        });
      }

      await treatment.save();

      logger.info(`Treatment updated: ${treatmentId} by ${req.user.email}`);

      res.json({
        success: true,
        message: "Treatment updated successfully",
        data: treatment,
      });
    } catch (error) {
      logger.error("Update dosage recommendation error:", error);
      res.status(500).json({
        success: false,
        message: "Server error while updating dosage recommendation",
      });
    }
  }
);

// Analyze genetic compatibility
router.post(
  "/genetic-analysis",
  auth,
  authorize("doctor", "researcher"),
  [
    body("patientId").trim().isLength({ min: 1 }),
    body("aptamerSequence").trim().isLength({ min: 1 }),
    body("targetProtein").trim().isLength({ min: 1 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { patientId, aptamerSequence, targetProtein } = req.body;

      // Get patient data
      const patient = await Patient.findOne({ patientId });
      if (!patient) {
        return res.status(404).json({
          success: false,
          message: "Patient not found",
        });
      }

      // Check access permissions
      if (
        req.user.role !== "admin" &&
        patient.assignedPhysician.toString() !== req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Prepare data for ML service
      const analysisData = {
        patient: {
          geneticMarkers: patient.geneticMarkers,
          demographics: patient.demographics,
        },
        aptamer: {
          sequence: aptamerSequence,
          targetProtein: targetProtein,
        },
      };

      // Call ML service for genetic analysis
      const mlServiceUrl =
        process.env.ML_SERVICE_URL || "http://localhost:8000";
      const response = await axios.post(
        `${mlServiceUrl}/analyze/genetics`,
        analysisData,
        {
          timeout: 30000,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const analysis = response.data;

      logger.info(
        `Genetic analysis performed for patient ${patientId} by ${req.user.email}`
      );

      res.json({
        success: true,
        message: "Genetic analysis completed successfully",
        data: analysis,
      });
    } catch (error) {
      logger.error("Genetic analysis error:", error);

      if (error.code === "ECONNREFUSED" || error.code === "ETIMEDOUT") {
        return res.status(503).json({
          success: false,
          message:
            "ML service is currently unavailable. Please try again later.",
        });
      }

      res.status(500).json({
        success: false,
        message: "Server error during genetic analysis",
      });
    }
  }
);

module.exports = router;
