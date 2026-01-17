import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide service name'],
    trim: true
  },
  slug: {
    type: String,
    unique: true
  },
  category: {
    type: String,
    required: true,
    enum: ['preventive', 'reactive', 'predictive', 'compliance', 'management', 'specialized']
  },
  description: {
    type: String,
    required: [true, 'Please provide description']
  },
  features: [{
    type: String
  }],
  pricing: {
    type: {
      type: String,
      enum: ['fixed', 'hourly', 'custom'],
      default: 'custom'
    },
    basePrice: Number,
    unit: String
  },
  images: [{
    url: String,
    alt: String
  }],
  icon: String,
  isActive: {
    type: Boolean,
    default: true
  },
  requiresInspection: {
    type: Boolean,
    default: true
  },
  averageDuration: Number, // in minutes
  tags: [String]
}, {
  timestamps: true
});

// Create slug from name
serviceSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name.toLowerCase().replace(/ /g, '-');
  }
  next();
});

const Service = mongoose.model('Service', serviceSchema);

export default Service;