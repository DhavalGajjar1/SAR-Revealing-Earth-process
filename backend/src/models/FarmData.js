const mongoose = require('mongoose');

const farmSchema = new mongoose.Schema({
  farmName: {
    type: String,
    required: true
  },
  farmerContact: {
    name: String,
    phone: String,
    email: String
  },
  location: {
    type: {
      type: String,
      enum: ['Polygon'],
      required: true
    },
    coordinates: {
      type: [[[Number]]],
      required: true,
      index: '2dsphere'
    }
  },
  area: {
    type: Number,
    required: true,
    comment: 'Area in hectares'
  },
  cropType: {
    type: String,
    required: true
  },
  sarAnalysis: [{
    date: { type: Date, required: true },
    soilMoisture: {
      type: Number,
      min: 0,
      max: 100,
      comment: 'Soil moisture percentage'
    },
    vegetationIndex: {
      type: Number,
      comment: 'NDVI equivalent from SAR'
    },
    cropHealth: {
      type: String,
      enum: ['excellent', 'good', 'fair', 'poor'],
      default: 'good'
    },
    biomass: Number,
    waterStress: Boolean
  }],
  recommendations: [{
    date: { type: Date, default: Date.now },
    type: String,
    message: String,
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    }
  }],
  yieldPrediction: {
    expected: Number,
    confidence: Number,
    lastUpdated: Date
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('FarmData', farmSchema);