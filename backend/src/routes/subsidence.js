const express = require('express');
const router = express.Router();
const SubsidenceData = require('../models/SubsidenceData');
const axios = require('axios');

// Get all subsidence monitoring locations
router.get('/locations', async (req, res) => {
  try {
    const locations = await SubsidenceData.find()
      .sort({ lastUpdated: -1 })
      .limit(100);
    res.json({ success: true, data: locations });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get specific location data
router.get('/location/:id', async (req, res) => {
  try {
    const data = await SubsidenceData.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, error: 'Location not found' });
    }
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Process SAR data for subsidence analysis
router.post('/analyze', async (req, res) => {
  try {
    const { latitude, longitude, startDate, endDate } = req.body;
    
    // Call Python microservice for SAR processing
    const pythonResponse = await axios.post(
      `${process.env.PYTHON_SERVICE_URL}/process-insar`,
      { latitude, longitude, startDate, endDate }
    );
    
    // Save results to database
    const subsidenceData = new SubsidenceData({
      location: {
        type: 'Point',
        coordinates: [longitude, latitude]
      },
      timeRange: { start: startDate, end: endDate },
      displacement: pythonResponse.data.displacement,
      velocity: pythonResponse.data.velocity,
      confidence: pythonResponse.data.confidence,
      processed: true
    });
    
    await subsidenceData.save();
    
    res.json({ success: true, data: subsidenceData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get subsidence statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await SubsidenceData.aggregate([
      {
        $group: {
          _id: null,
          totalLocations: { $sum: 1 },
          avgDisplacement: { $avg: '$displacement' },
          maxDisplacement: { $max: '$displacement' },
          criticalAreas: {
            $sum: { $cond: [{ $gt: ['$displacement', -50] }, 1, 0] }
          }
        }
      }
    ]);
    
    res.json({ success: true, data: stats[0] || {} });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;