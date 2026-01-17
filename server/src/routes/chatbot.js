import express from 'express';
import { body } from 'express-validator';

const router = express.Router();

// Simple chatbot response (we'll enhance with AI later)
router.post('/message', [
  body('message').trim().notEmpty().withMessage('Message is required')
], async (req, res, next) => {
  try {
    const { message } = req.body;
    const lowerMessage = message.toLowerCase();

    // Simple keyword-based responses
    let response = '';

    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('quote')) {
      response = "I'd be happy to help you with pricing! Our costs vary depending on the service and property size. Would you like to submit a quote request for an accurate estimate?";
    } else if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
      response = "🚨 For immediate emergency service, please call us at 555-EMERGENCY. Our team is available 24/7 and typically responds within 30 minutes.";
    } else if (lowerMessage.includes('service') || lowerMessage.includes('maintenance')) {
      response = "We offer comprehensive maintenance services including:\n• HVAC Systems\n• Plumbing\n• Electrical\n• Fire Safety\n• Emergency Repairs\n• Predictive Analytics\n\nWhich service are you interested in?";
    } else if (lowerMessage.includes('schedule') || lowerMessage.includes('book') || lowerMessage.includes('appointment')) {
      response = "I can help you schedule a service! Please provide:\n1. Property type (Hotel/Commercial/Residential)\n2. Service needed\n3. Preferred date\n\nOr you can use our quote form for a detailed request.";
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      response = "Hello! 👋 Welcome to Hotels & Buildings Maintenance. How can I assist you today?";
    } else {
      response = "Thank you for your message! I can help you with:\n• Service information\n• Pricing and quotes\n• Scheduling appointments\n• Emergency assistance\n\nWhat would you like to know more about?";
    }

    res.status(200).json({
      success: true,
      data: {
        message: response,
        timestamp: new Date()
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;