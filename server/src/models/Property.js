// Property Model
// ============================================

import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['hotel', 'commercial', 'residential', 'industrial'],
    required: true
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  size: {
    value: Number,
    unit: { type: String, default: 'sqft' }
  },
  floors: Number,
  units: Number,
  rooms: Number,
  buildYear: Number,
  maintenanceSchedules: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MaintenanceSchedule'
  }],
  equipment: [{
    name: String,
    type: String,
    manufacturer: String,
    model: String,
    serialNumber: String,
    installDate: Date,
    warrantyExpiry: Date,
    lastService: Date,
    nextService: Date
  }],
  documents: [{
    name: String,
    type: String,
    url: String,
    uploadedAt: Date
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Property = mongoose.model('Property', propertySchema);

export default Property;