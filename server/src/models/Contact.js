import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide email'],
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email'
    ]
  },
  phone: String,
  subject: {
    type: String,
    required: [true, 'Please provide subject'],
    enum: ['quote', 'service', 'emergency', 'other']
  },
  message: {
    type: String,
    required: [true, 'Please provide message']
  },
  status: {
    type: String,
    enum: ['new', 'read', 'responded', 'closed'],
    default: 'new'
  },
  respondedAt: Date,
  response: String
}, {
  timestamps: true
});

export default mongoose.model('Contact', contactSchema);