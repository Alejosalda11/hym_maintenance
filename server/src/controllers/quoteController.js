import Quote from '../models/Quote.js';
import Service from '../models/Service.js';

// @desc    Create new quote request
// @route   POST /api/quotes
// @access  Private
export const createQuote = async (req, res, next) => {
  try {
    console.log('📝 Create quote endpoint hit');
    console.log('User:', req.user?.id);
    console.log('Body received:', JSON.stringify(req.body, null, 2));

    const {
      propertyType,
      services,
      propertyDetails,
      preferredDate,
      urgency,
      additionalNotes,
      estimatedCost,
      attachments  
    } = req.body;

    // Validate required fields
    if (!propertyType || !services || services.length === 0) {
      console.log('❌ Validation failed - missing required fields');
      return res.status(400).json({
        success: false,
        message: 'Please provide propertyType and at least one service'
      });
    }

    // Map urgency values from frontend to model enum
    const urgencyMap = {
      'low': 'flexible',
      'medium': 'within-month',
      'high': 'within-week',
      'urgent': 'immediate'
    };

    const mappedUrgency = urgencyMap[urgency] || 'within-month';
    console.log('📋 Urgency mapping:', urgency, '→', mappedUrgency);

    // Transform services array to match Quote model schema
    const servicesData = await Promise.all(
      services.map(async (serviceId) => {
        const service = await Service.findById(serviceId);
        if (!service) {
          console.log('⚠️ Service not found:', serviceId);
          throw new Error(`Service not found: ${serviceId}`);
        }
        return {
          service: serviceId,
          estimatedCost: service?.pricing?.basePrice || 0,
          notes: ''
        };
      })
    );

    console.log('✅ Services transformed:', servicesData.length, 'services');

    // Process attachments - convert to format for MongoDB
let processedAttachments = [];
if (attachments && Array.isArray(attachments) && attachments.length > 0) {
  processedAttachments = attachments.map(file => ({
    url: file.data, // Base64 data URL
    name: file.name,
    type: file.type
  }));
  console.log('📎 Attachments processed:', processedAttachments.length, 'files');
}
    // Transform data to match Quote model schema
    const quoteData = {
      user: req.user.id,
      property: {
        type: propertyType,
        address: {
          street: propertyDetails?.address || '',
          city: propertyDetails?.city || '',
          state: propertyDetails?.state || '',
          zipCode: propertyDetails?.zipCode || ''
        }
      },
      services: servicesData,
      scheduledDate: preferredDate ? new Date(preferredDate) : undefined,
      urgency: mappedUrgency,
      description: additionalNotes || '',
      notes: additionalNotes || '',
      status: 'pending',
      priority: urgency === 'urgent' ? 'urgent' : urgency === 'high' ? 'high' : 'medium',
      attachments: processedAttachments 
    };

    console.log('📋 Quote data to save:', JSON.stringify(quoteData, null, 2));

    // Create quote
    const quote = await Quote.create(quoteData);

    console.log('✅ Quote created successfully:', quote._id);

    // Populate services
    await quote.populate('services.service');

    res.status(201).json({
      success: true,
      message: 'Quote request submitted successfully! We will contact you soon.',
      data: quote
    });
  } catch (error) {
    console.error('❌ Error creating quote:', error);
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    if (error.errors) {
      console.error('Validation errors:', JSON.stringify(error.errors, null, 2));
    }
    
    // Send detailed error for debugging
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create quote',
      errors: error.errors
    });
  }
};

// @desc    Get user's own quotes
// @route   GET /api/quotes/my-quotes
// @access  Private
export const getMyQuotes = async (req, res, next) => {
  try {
    console.log('📋 Get my quotes endpoint hit');
    console.log('User ID:', req.user?.id);

    const quotes = await Quote.find({ user: req.user.id })
      .populate('services.service', 'name category pricing')
      .sort({ createdAt: -1 });

    console.log(`✅ Found ${quotes.length} quotes for user`);

    res.status(200).json({
      success: true,
      count: quotes.length,
      data: quotes
    });
  } catch (error) {
    console.error('❌ Error fetching user quotes:', error);
    next(error);
  }
};

// @desc    Get all quotes (Admin)
// @route   GET /api/quotes
// @access  Private/Admin
export const getQuotes = async (req, res, next) => {
  try {
    const { status, priority } = req.query;
    
    let query = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;

    const quotes = await Quote.find(query)
      .populate('user', 'name email')
      .populate('services.service', 'name category')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: quotes.length,
      data: quotes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single quote
// @route   GET /api/quotes/:id
// @access  Private
export const getQuote = async (req, res, next) => {
  try {
    console.log('🔍 Get quote by ID:', req.params.id);

    const quote = await Quote.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('services.service');

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found'
      });
    }

    // Check if user owns this quote (unless admin)
    if (quote.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this quote'
      });
    }

    res.status(200).json({
      success: true,
      data: quote
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update quote status
// @route   PUT /api/quotes/:id/status
// @access  Private/Admin
export const updateQuoteStatus = async (req, res, next) => {
  try {
    console.log('📝 Update quote status:', req.params.id);
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a status'
      });
    }

    const quote = await Quote.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('services.service');

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found'
      });
    }

    console.log('✅ Quote status updated to:', status);

    res.status(200).json({
      success: true,
      message: 'Quote status updated successfully',
      data: quote
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete quote
// @route   DELETE /api/quotes/:id
// @access  Private
export const deleteQuote = async (req, res, next) => {
  try {
    console.log('🗑️  Delete quote:', req.params.id);

    const quote = await Quote.findById(req.params.id);

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found'
      });
    }

    // Check if user owns this quote (unless admin)
    if (quote.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this quote'
      });
    }

    await quote.deleteOne();

    console.log('✅ Quote deleted successfully');

    res.status(200).json({
      success: true,
      message: 'Quote deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};