const express = require("express");
const { body, validationResult, query } = require("express-validator");
const Treatment = require("../models/Treatment");
const Patient = require("../models/Patient");
const { auth, authorize } = require("../middleware/auth");
const logger = require("../utils/logger");

const router = express.Router();

// Get treatments for a patient
router.get(
  "/:patientId",
  auth,
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
    query("status")
      .optional()
      .isIn(["planned", "active", "completed", "discontinued", "on_hold"]),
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

      const { patientId } = req.params;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;
      const status = req.query.status;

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

      // Build query
      let query = { patientId };
      if (status) {
        query.status = status;
      }

      const treatments = await Treatment.find(query)
        .populate("actualTreatment.prescribedBy", "firstName lastName email")
        .populate("outcomes.effectiveness.assessedBy", "firstName lastName")
        .populate("notes.author", "firstName lastName")
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip(skip);

      const total = await Treatment.countDocuments(query);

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
      logger.error("Get treatments error:", error);
      res.status(500).json({
        success: false,
        message: "Server error while fetching treatments",
      });
    }
  }
);

// Get treatment by ID
router.get("/detail/:treatmentId", auth, async (req, res) => {
  try {
    const { treatmentId } = req.params;

    const treatment = await Treatment.findOne({ treatmentId })
      .populate(
        "actualTreatment.prescribedBy",
        "firstName lastName email specialization"
      )
      .populate("outcomes.effectiveness.assessedBy", "firstName lastName")
      .populate("notes.author", "firstName lastName")
      .populate("flags.resolvedBy", "firstName lastName");

    if (!treatment) {
      return res.status(404).json({
        success: false,
        message: "Treatment not found",
      });
    }

    // Check if user has access to this treatment
    const patient = await Patient.findOne({ patientId: treatment.patientId });
    if (
      req.user.role !== "admin" &&
      patient.assignedPhysician.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    res.json({
      success: true,
      data: treatment,
    });
  } catch (error) {
    logger.error("Get treatment detail error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching treatment details",
    });
  }
});

// Update treatment status
router.put(
  "/:treatmentId/status",
  auth,
  authorize("doctor", "nurse"),
  [
    body("status").isIn([
      "planned",
      "active",
      "completed",
      "discontinued",
      "on_hold",
    ]),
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
      const { status, notes } = req.body;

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
          req.user._id.toString() &&
        req.user.role !== "admin"
      ) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Update status
      treatment.status = status;

      // Add note if provided
      if (notes) {
        treatment.notes.push({
          content: notes,
          author: req.user._id,
          type: "clinical",
        });
      }

      // Update end date if treatment is completed or discontinued
      if (status === "completed" || status === "discontinued") {
        treatment.actualTreatment.endDate = new Date();
      }

      await treatment.save();

      // Emit real-time notification
      const io = req.app.get("io");
      io.to(`patient_${treatment.patientId}`).emit("treatment_status_update", {
        treatmentId: treatment.treatmentId,
        status: status,
        timestamp: new Date(),
      });

      logger.info(
        `Treatment status updated: ${treatmentId} to ${status} by ${req.user.email}`
      );

      res.json({
        success: true,
        message: "Treatment status updated successfully",
        data: {
          treatmentId: treatment.treatmentId,
          status: treatment.status,
          updatedAt: treatment.updatedAt,
        },
      });
    } catch (error) {
      logger.error("Update treatment status error:", error);
      res.status(500).json({
        success: false,
        message: "Server error while updating treatment status",
      });
    }
  }
);

// Add monitoring data
router.post(
  "/:treatmentId/monitoring",
  auth,
  authorize("doctor", "nurse"),
  [body("type").isIn(["vitals", "labs", "symptoms"]), body("data").isObject()],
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
      const { type, data } = req.body;

      const treatment = await Treatment.findOne({ treatmentId });
      if (!treatment) {
        return res.status(404).json({
          success: false,
          message: "Treatment not found",
        });
      }

      // Add monitoring data based on type
      switch (type) {
        case "vitals":
          treatment.monitoring.vitals.push({
            ...data,
            timestamp: new Date(),
          });
          break;
        case "labs":
          treatment.monitoring.labResults.push({
            ...data,
            timestamp: new Date(),
          });
          break;
        case "symptoms":
          treatment.monitoring.symptoms.push({
            ...data,
            onset: data.onset || new Date(),
          });
          break;
      }

      await treatment.save();

      // Emit real-time notification
      const io = req.app.get("io");
      io.to(`patient_${treatment.patientId}`).emit("monitoring_update", {
        treatmentId: treatment.treatmentId,
        type: type,
        data: data,
        timestamp: new Date(),
      });

      logger.info(
        `Monitoring data added to treatment ${treatmentId} by ${req.user.email}`
      );

      res.json({
        success: true,
        message: "Monitoring data added successfully",
        data: {
          treatmentId: treatment.treatmentId,
          type: type,
          timestamp: new Date(),
        },
      });
    } catch (error) {
      logger.error("Add monitoring data error:", error);
      res.status(500).json({
        success: false,
        message: "Server error while adding monitoring data",
      });
    }
  }
);

// Record treatment outcome
router.post(
  "/:treatmentId/outcome",
  auth,
  authorize("doctor"),
  [
    body("effectiveness.score").isFloat({ min: 0, max: 10 }),
    body("effectiveness.assessment").isIn([
      "excellent",
      "good",
      "fair",
      "poor",
    ]),
    body("effectiveness.notes").optional().trim(),
    body("sideEffects").optional().isArray(),
    body("qualityOfLife.score").optional().isFloat({ min: 0, max: 100 }),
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
      const { effectiveness, sideEffects, qualityOfLife } = req.body;

      const treatment = await Treatment.findOne({ treatmentId });
      if (!treatment) {
        return res.status(404).json({
          success: false,
          message: "Treatment not found",
        });
      }

      // Check if user has permission to record outcomes
      if (
        treatment.actualTreatment.prescribedBy.toString() !==
          req.user._id.toString() &&
        req.user.role !== "admin"
      ) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Update outcomes
      treatment.outcomes.effectiveness = {
        ...effectiveness,
        assessedBy: req.user._id,
        assessmentDate: new Date(),
      };

      if (sideEffects && sideEffects.length > 0) {
        treatment.outcomes.sideEffects = sideEffects;
      }

      if (qualityOfLife) {
        treatment.outcomes.qualityOfLife = {
          ...qualityOfLife,
          assessmentDate: new Date(),
        };
      }

      await treatment.save();

      // Emit real-time notification
      const io = req.app.get("io");
      io.to(`patient_${treatment.patientId}`).emit("outcome_recorded", {
        treatmentId: treatment.treatmentId,
        effectiveness: effectiveness.assessment,
        timestamp: new Date(),
      });

      logger.info(
        `Treatment outcome recorded for ${treatmentId} by ${req.user.email}`
      );

      res.json({
        success: true,
        message: "Treatment outcome recorded successfully",
        data: {
          treatmentId: treatment.treatmentId,
          effectiveness: treatment.outcomes.effectiveness,
          recordedAt: new Date(),
        },
      });
    } catch (error) {
      logger.error("Record treatment outcome error:", error);
      res.status(500).json({
        success: false,
        message: "Server error while recording treatment outcome",
      });
    }
  }
);

// Get treatment statistics
router.get("/stats/overview", auth, async (req, res) => {
  try {
    let pipeline = [];

    // If user is not admin, filter by their prescribed treatments
    if (req.user.role !== "admin") {
      pipeline.push({
        $match: { "actualTreatment.prescribedBy": req.user._id },
      });
    }

    pipeline.push({
      $group: {
        _id: null,
        totalTreatments: { $sum: 1 },
        statusDistribution: {
          $push: "$status",
        },
        avgEffectiveness: {
          $avg: "$outcomes.effectiveness.score",
        },
        completedTreatments: {
          $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
        },
      },
    });

    const stats = await Treatment.aggregate(pipeline);

    // Calculate status distribution
    let statusStats = {
      planned: 0,
      active: 0,
      completed: 0,
      discontinued: 0,
      on_hold: 0,
    };
    if (stats.length > 0 && stats[0].statusDistribution) {
      stats[0].statusDistribution.forEach((status) => {
        statusStats[status] = (statusStats[status] || 0) + 1;
      });
    }

    const result =
      stats.length > 0
        ? {
            totalTreatments: stats[0].totalTreatments,
            completedTreatments: stats[0].completedTreatments,
            averageEffectiveness:
              Math.round((stats[0].avgEffectiveness || 0) * 10) / 10,
            statusDistribution: statusStats,
          }
        : {
            totalTreatments: 0,
            completedTreatments: 0,
            averageEffectiveness: 0,
            statusDistribution: statusStats,
          };

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    logger.error("Get treatment stats error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching treatment statistics",
    });
  }
});

module.exports = router;
