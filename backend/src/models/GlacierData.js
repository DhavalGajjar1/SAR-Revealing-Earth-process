const mongoose = require('mongoose');

const glacierSchema = new mongoose.Schema({
  glacierName: {
    type: String,
    required: true,
    index: true
  },
  location: {
    type: {
      type: String,
      enum: ['Polygon'],
      required: true
    },
    coordinates: {
      type: [[[Number]]],
      required: true
    }
  },
  region: {
    type: String,
    required: true
  },
  measurements: [{
    date: { type: Date, required: true },
    area: { type: Number, required: true },
    volume: Number,
    thickness: Number,
    velocity: Number,
    temperature: Number
  }],
  retreatRate: {
    type: Number,
    comment: 'Annual retreat rate in meters'
  },
  massBalance: {
    type: Number,
    comment: 'Mass balance in gigatons per year'
  },
  healthStatus: {
    type: String,
    enum: ['stable', 'retreating', 'critical'],
    default: 'stable'
  },
  predictions: {
    retreatBy2030: Number,
    disappearanceYear: Number,
    confidence: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('GlacierData', glacierSchema);