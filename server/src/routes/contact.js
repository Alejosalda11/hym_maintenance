import express from 'express';
import {
  submitContact,
  getContacts,
  updateContactStatus
} from '../controllers/contactController.js';
import { protect, authorize } from '../middleware/auth.js';
import { body } from 'express-validator';

const router = express.Router();

// Validation
const contactValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('subject').isIn(['quote', 'service', 'emergency', 'other']).withMessage('Valid subject is required'),
  body('message').trim().notEmpty().withMessage('Message is required')
];

// Public route
router.post('/', contactValidation, submitContact);

// Protected routes (Admin only)
router.get('/', protect, authorize('admin'), getContacts);
router.put('/:id', protect, authorize('admin'), updateContactStatus);

export default router;