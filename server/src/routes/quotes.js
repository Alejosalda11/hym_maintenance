import express from 'express';
import {
  createQuote,
  getQuotes,
  getQuote,
  updateQuoteStatus,
  deleteQuote,
  getMyQuotes
} from '../controllers/quoteController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Protected routes - must be authenticated
router.use(protect);

// User routes
router.post('/', createQuote);                    // Create quote
router.get('/my-quotes', getMyQuotes);            // Get my quotes
router.get('/:id', getQuote);                     // Get single quote
router.delete('/:id', deleteQuote);               // Delete quote

// Admin routes
router.get('/', authorize('admin'), getQuotes);   // Get all quotes (admin)
router.put('/:id/status', authorize('admin'), updateQuoteStatus); // Update status (admin)

export default router;