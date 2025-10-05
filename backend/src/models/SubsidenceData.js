const mongoose = require('mongoose');

const subsidenceSchema = new mongoose.Schema({
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true,
      index: '2dsphere'
    }
  },
  locationName: {
    type: String,
    default: ''
  },
  timeRange: {
    start: { type: Date, required: true },
    end: { type: Date, required: true }
  },
  displacement: {
    type: Number,
    required: true,
    comment: 'Displacement in millimeters'
  },
  velocity: {
    type: Number,
    required: true,
    comment: 'Velocity in mm/year'
  },
  confidence: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  riskLevel: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'low'
  },
  sarImages: [{
    date: Date,
    imageUrl: String,
    coherence: Number
  }],
  processed: {
    type: Boolean,
    default: false
  },
  alerts: [{
    type: String,
    timestamp: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

// Calculate risk level before saving
subsidenceSchema.pre('save', function(next) {
  const displacement = Math.abs(this.displacement);
  if (displacement < 10) this.riskLevel = 'low';
  else if (displacement < 30) this.riskLevel = 'medium';
  else if (displacement < 50) this.riskLevel = 'high';
  else this.riskLevel = 'critical';
  next();
});

module.exports = mongoose.model('SubsidenceData', subsidenceSchema);