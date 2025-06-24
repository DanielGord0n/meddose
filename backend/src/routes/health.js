const express = require("express");
const router = express.Router();

// Health check endpoint
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Aptamer Backend API is running",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || "development",
    version: "1.0.0",
  });
});

// Database health check
router.get("/db", async (req, res) => {
  try {
    const mongoose = require("mongoose");
    const dbState = mongoose.connection.readyState;

    const states = {
      0: "disconnected",
      1: "connected",
      2: "connecting",
      3: "disconnecting",
    };

    if (dbState === 1) {
      res.status(200).json({
        success: true,
        database: "connected",
        state: states[dbState],
      });
    } else {
      res.status(503).json({
        success: false,
        database: "disconnected",
        state: states[dbState],
      });
    }
  } catch (error) {
    res.status(503).json({
      success: false,
      database: "error",
      error: error.message,
    });
  }
});

// ML Service health check
router.get("/ml", async (req, res) => {
  try {
    const axios = require("axios");
    const mlServiceUrl = process.env.ML_SERVICE_URL || "http://localhost:8000";

    const response = await axios.get(`${mlServiceUrl}/health`, {
      timeout: 5000,
    });

    res.status(200).json({
      success: true,
      mlService: "connected",
      status: response.data,
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      mlService: "disconnected",
      error: error.message,
    });
  }
});

module.exports = router;
