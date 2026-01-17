// Quote Request Model
// ============================================

import mongoose from 'mongoose';

const quoteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  property: {
    type: {
      type: String,
      required: true,
      enum: ['hotel', 'commercial', 'residential', 'industrial']
    },
    name: String,
    size: {
      value: Number,
      unit: { type: String, default: 'sqft' }
    },
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String
    },
    floors: Number,
    units: Number
  },
  services: [{
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true
    },
    quantity: Number,
    estimatedCost: Number,
    notes: String
  }],
  totalEstimate: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['pending', 'sent', 'accepted', 'rejected', 'expired'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  scheduledDate: Date,
  preferredTime: String,
  urgency: {
    type: String,
    enum: ['immediate', 'within-week', 'within-month', 'flexible']
  },
  description: String,
  attachments: [{
    url: { type: String },
    name: { type: String },
    type: { type: String }
  }],
  notes: String,
  adminNotes: String,
  validUntil: Date,
  acceptedAt: Date,
  rejectedAt: Date,
  rejectionReason: String
}, {
  timestamps: true
});

// Calculate total estimate before saving
quoteSchema.pre('save', function(next) {
  this.totalEstimate = this.services.reduce((total, item) => {
    return total + (item.estimatedCost || 0);
  }, 0);
  
  // Set valid until date (30 days from creation)
  if (!this.validUntil && this.isNew) {
    this.validUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  }
  
  next();
});

const Quote = mongoose.model('Quote', quoteSchema);

export default Quote;