import mongoose from 'mongoose';

const chatConversationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  sessionId: {
    type: String,
    unique: true
  },
  messages: [{
    role: {
      type: String,
      enum: ['user', 'bot', 'human'],
      required: true
    },
    content: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    metadata: {
      intent: String,
      confidence: Number,
      entities: mongoose.Schema.Types.Mixed
    }
  }],
  status: {
    type: String,
    enum: ['active', 'closed', 'transferred'],
    default: 'active'
  },
  transferredToHuman: {
    type: Boolean,
    default: false
  },
  humanAgent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  context: {
    interestedServices: [String],
    propertyType: String,
    urgency: String,
    leadScore: Number
  },
  lastActivity: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Update last activity on message
chatConversationSchema.pre('save', function(next) {
  this.lastActivity = new Date();
  next();
});

const ChatConversation = mongoose.model('ChatConversation', chatConversationSchema);

export default ChatConversation;