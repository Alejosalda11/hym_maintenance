import mongoose from 'mongoose';

const workOrderSchema = new mongoose.Schema({
  workOrderNumber: {
    type: String,
    unique: true
  },
  quote: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quote',
    required: true
  },
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  technician: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['scheduled', 'in-progress', 'on-hold', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  scheduledDate: {
    type: Date,
    required: true
  },
  startTime: Date,
  completionDate: Date,
  estimatedDuration: Number, // in minutes
  actualDuration: Number,
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'emergency'],
    default: 'medium'
  },
  checklist: [{
    task: String,
    completed: {
      type: Boolean,
      default: false
    },
    completedAt: Date,
    notes: String
  }],
  notes: [{
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    text: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    isInternal: {
      type: Boolean,
      default: false
    }
  }],
  beforeImages: [{
    url: String,
    caption: String,
    uploadedAt: Date
  }],
  afterImages: [{
    url: String,
    caption: String,
    uploadedAt: Date
  }],
  materialsUsed: [{
    item: String,
    quantity: Number,
    cost: Number
  }],
  laborCost: Number,
  totalCost: Number,
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  review: String,
  reviewedAt: Date
}, {
  timestamps: true
});

// Generate work order number
workOrderSchema.pre('save', async function(next) {
  if (this.isNew) {
    const count = await mongoose.model('WorkOrder').countDocuments();
    this.workOrderNumber = `WO-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

const WorkOrder = mongoose.model('WorkOrder', workOrderSchema);

export default WorkOrder;