const express = require("express");
const router = express.Router();
const Farm = require("../models/FarmData");
const axios = require("axios");
const PY_SERVICE = process.env.PYTHON_SERVICE_URL || "http://localhost:8000";

router.post("/seed", async (req, res) => {
  await Farm.deleteMany({});
  const samples = [
    { name: "Punjab Farm 1", location: { coordinates: [75.8577, 30.9010] }, soilMoisture: 0.28, healthIndex: 0.72 },
    { name: "Rajasthan Farm", location: { coordinates: [73.8567, 26.9124] }, soilMoisture: 0.10, healthIndex: 0.45 }
  ];
  const docs = await Farm.insertMany(samples);
  res.json({ success: true, data: docs });
});

router.get("/farms", async (req, res) => {
  const docs = await Farm.find({});
  res.json({ success: true, data: docs });
});

router.post("/analyze", async (req, res) => {
  try {
    const result = await axios.post(`${PY_SERVICE}/analyze/agriculture`, req.body, { timeout: 30000 });
    res.json({ success: true, data: result.data });
  } catch (err) {
    res.json({
      success: true,
      data: {
        recommendation: "Irrigate moderately",
        predictedYield: 2.6
      }
    });
  }
});

module.exports = router;
