const express = require("express");
const { body, validationResult, query } = require("express-validator");
const Patient = require("../models/Patient");
const { auth, authorize } = require("../middleware/auth");
const logger = require("../utils/logger");

const router = express.Router();

// Get all patients (with pagination and filtering)
router.get(
  "/",
  auth,
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
    query("search").optional().trim(),
    query("status").optional().isIn(["active", "inactive"]),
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

      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;
      const search = req.query.search;
      const status = req.query.status;

      // Build query
      let query = {};

      // Add search functionality
      if (search) {
        query.$or = [
          { patientId: { $regex: search, $options: "i" } },
          { "demographics.firstName": { $regex: search, $options: "i" } },
          { "demographics.lastName": { $regex: search, $options: "i" } },
          { "contactInfo.email": { $regex: search, $options: "i" } },
        ];
      }

      // Add status filter
      if (status) {
        query.isActive = status === "active";
      }

      // If user is not admin, only show their assigned patients
      if (req.user.role !== "admin") {
        query.assignedPhysician = req.user._id;
      }

      const patients = await Patient.find(query)
        .populate("assignedPhysician", "firstName lastName email")
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip(skip);

      const total = await Patient.countDocuments(query);

      res.json({
        success: true,
        data: patients,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      logger.error("Get patients error:", error);
      res.status(500).json({
        success: false,
        message: "Server error while fetching patients",
      });
    }
  }
);

// Get patient by ID
router.get("/:id", auth, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).populate(
      "assignedPhysician",
      "firstName lastName email specialization"
    );

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found",
      });
    }

    // Check if user has permission to view this patient
    if (
      req.user.role !== "admin" &&
      patient.assignedPhysician._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    res.json({
      success: true,
      data: patient,
    });
  } catch (error) {
    logger.error("Get patient error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching patient",
    });
  }
});

// Create new patient
router.post(
  "/",
  auth,
  authorize("doctor", "nurse", "admin"),
  [
    body("patientId").trim().isLength({ min: 1 }),
    body("demographics.firstName").trim().isLength({ min: 1 }),
    body("demographics.lastName").trim().isLength({ min: 1 }),
    body("demographics.dateOfBirth").isDate(),
    body("demographics.age").isInt({ min: 0, max: 150 }),
    body("demographics.gender").isIn(["male", "female", "other"]),
    body("demographics.weight").isFloat({ min: 0 }),
    body("demographics.height").isFloat({ min: 0 }),
    body("contactInfo.email").optional().isEmail(),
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

      // Check if patient ID already exists
      const existingPatient = await Patient.findOne({
        patientId: req.body.patientId,
      });
      if (existingPatient) {
        return res.status(400).json({
          success: false,
          message: "Patient ID already exists",
        });
      }

      // Assign the patient to the current user if not specified
      if (!req.body.assignedPhysician) {
        req.body.assignedPhysician = req.user._id;
      }

      const patient = new Patient(req.body);
      await patient.save();

      await patient.populate("assignedPhysician", "firstName lastName email");

      logger.info(
        `New patient created: ${patient.patientId} by ${req.user.email}`
      );

      res.status(201).json({
        success: true,
        message: "Patient created successfully",
        data: patient,
      });
    } catch (error) {
      logger.error("Create patient error:", error);
      res.status(500).json({
        success: false,
        message: "Server error while creating patient",
      });
    }
  }
);

// Update patient
router.put(
  "/:id",
  auth,
  authorize("doctor", "nurse", "admin"),
  async (req, res) => {
    try {
      const patient = await Patient.findById(req.params.id);

      if (!patient) {
        return res.status(404).json({
          success: false,
          message: "Patient not found",
        });
      }

      // Check if user has permission to update this patient
      if (
        req.user.role !== "admin" &&
        patient.assignedPhysician.toString() !== req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      const updatedPatient = await Patient.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      ).populate("assignedPhysician", "firstName lastName email");

      logger.info(
        `Patient updated: ${updatedPatient.patientId} by ${req.user.email}`
      );

      res.json({
        success: true,
        message: "Patient updated successfully",
        data: updatedPatient,
      });
    } catch (error) {
      logger.error("Update patient error:", error);
      res.status(500).json({
        success: false,
        message: "Server error while updating patient",
      });
    }
  }
);

// Deactivate patient (soft delete)
router.delete("/:id", auth, authorize("doctor", "admin"), async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found",
      });
    }

    // Check if user has permission to deactivate this patient
    if (
      req.user.role !== "admin" &&
      patient.assignedPhysician.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    patient.isActive = false;
    await patient.save();

    logger.info(
      `Patient deactivated: ${patient.patientId} by ${req.user.email}`
    );

    res.json({
      success: true,
      message: "Patient deactivated successfully",
    });
  } catch (error) {
    logger.error("Deactivate patient error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while deactivating patient",
    });
  }
});

// Get patient statistics
router.get("/stats/overview", auth, async (req, res) => {
  try {
    let matchQuery = {};

    // If user is not admin, only show stats for their patients
    if (req.user.role !== "admin") {
      matchQuery.assignedPhysician = req.user._id;
    }

    const stats = await Patient.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: null,
          totalPatients: { $sum: 1 },
          activePatients: {
            $sum: { $cond: [{ $eq: ["$isActive", true] }, 1, 0] },
          },
          avgAge: { $avg: "$demographics.age" },
          genderDistribution: {
            $push: "$demographics.gender",
          },
        },
      },
    ]);

    // Calculate gender distribution
    let genderStats = { male: 0, female: 0, other: 0 };
    if (stats.length > 0 && stats[0].genderDistribution) {
      stats[0].genderDistribution.forEach((gender) => {
        genderStats[gender] = (genderStats[gender] || 0) + 1;
      });
    }

    const result =
      stats.length > 0
        ? {
            totalPatients: stats[0].totalPatients,
            activePatients: stats[0].activePatients,
            inactivePatients: stats[0].totalPatients - stats[0].activePatients,
            averageAge: Math.round(stats[0].avgAge || 0),
            genderDistribution: genderStats,
          }
        : {
            totalPatients: 0,
            activePatients: 0,
            inactivePatients: 0,
            averageAge: 0,
            genderDistribution: genderStats,
          };

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    logger.error("Get patient stats error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching patient statistics",
    });
  }
});

module.exports = router;
