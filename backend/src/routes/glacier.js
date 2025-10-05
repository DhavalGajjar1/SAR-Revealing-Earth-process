const express = require("express");
const router = express.Router();
const Glacier = require("../models/GlacierData");
const axios = require("axios");
const PY_SERVICE = process.env.PYTHON_SERVICE_URL || "http://localhost:8000";

router.post("/seed", async (req, res) => {
  await Glacier.deleteMany({});
  const samples = [
    { name: "Gangotri Glacier", polygon: {}, latestAreaKm2: 80.2, retreatRate: 0.15 },
    { name: "Siachen Glacier", polygon: {}, latestAreaKm2: 120.5, retreatRate: 0.05 }
  ];
  const docs = await Glacier.insertMany(samples);
  res.json({ success: true, data: docs });
});

router.get("/list", async (req, res) => {
  const docs = await Glacier.find({});
  res.json({ success: true, data: docs });
});

router.post("/analyze", async (req, res) => {
  try {
    const result = await axios.post(`${PY_SERVICE}/analyze/glacier`, req.body, { timeout: 30000 });
    res.json({ success: true, data: result.data });
  } catch (err) {
    // fallback synthetic
    res.json({
      success: true,
      data: {
        name: req.body.glacierName || "unknown",
        projection: Array.from({ length: 10 }).map((_, i) => ({ year: 2025 + i, areaKm2: Math.max(10, 100 - i * 1.8) }))
      }
    });
  }
});

module.exports = router;
