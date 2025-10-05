const express = require('express');
const { body, validationResult } = require('express-validator');
const Query = require('../models/Query');
const { authenticateToken, optionalAuth, userRateLimit } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/legal/query
// @desc    Submit a legal query
// @access  Private
router.post('/query', authenticateToken, userRateLimit(50, 15 * 60 * 1000), [
  body('query').trim().isLength({ min: 10, max: 1000 }),
  body('category').optional().isIn([
    'fraud', 'harassment', 'cybercrime', 'property', 'consumer',
    'domestic_violence', 'employment', 'medical_negligence',
    'general', 'other'
  ]),
  body('urgency').optional().isIn(['low', 'medium', 'high', 'emergency']),
  body('location').optional().trim().isLength({ max: 100 }),
  body('language').optional().isIn(['en', 'hi'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      query,
      category = 'general',
      urgency = 'medium',
      location,
      language = 'en'
    } = req.body;

    const startTime = Date.now();

    // Create query record
    const queryRecord = new Query({
      userId: req.user._id,
      query,
      category,
      urgency,
      location,
      language,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    // Process the query (this would integrate with your AI services)
    const response = await processLegalQuery(query, {
      category,
      urgency,
      location,
      language,
      user: req.user
    });

    // Update query record with response
    queryRecord.response = response.response;
    queryRecord.processingTime = Date.now() - startTime;
    queryRecord.usage.lastQuery = new Date();
    queryRecord.usage.monthlyQueries += 1;

    await queryRecord.save();

    // Update user's monthly query count
    await updateUserMonthlyQueries(req.user._id);

    res.json({
      success: true,
      data: {
        queryId: queryRecord._id,
        response: response.response,
        processingTime: queryRecord.processingTime,
        confidence: response.confidence
      }
    });
  } catch (error) {
    console.error('Legal query error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error processing query'
    });
  }
});

// @route   GET /api/legal/categories
// @desc    Get available legal categories
// @access  Public
router.get('/categories', (req, res) => {
  const categories = [
    {
      id: 'fraud',
      name: 'Fraud & Financial Crimes',
      description: 'Financial fraud, scams, identity theft, etc.',
      icon: '🕵️'
    },
    {
      id: 'harassment',
      name: 'Harassment & Abuse',
      description: 'Workplace harassment, domestic violence, stalking, etc.',
      icon: '🚫'
    },
    {
      id: 'cybercrime',
      name: 'Cybercrime',
      description: 'Online harassment, cyberbullying, data breaches, etc.',
      icon: '💻'
    },
    {
      id: 'property',
      name: 'Property & Real Estate',
      description: 'Property disputes, landlord-tenant issues, etc.',
      icon: '🏠'
    },
    {
      id: 'consumer',
      name: 'Consumer Rights',
      description: 'Product defects, service issues, refunds, etc.',
      icon: '🛒'
    },
    {
      id: 'domestic_violence',
      name: 'Domestic Violence',
      description: 'Domestic abuse, protection orders, etc.',
      icon: '🛡️'
    },
    {
      id: 'employment',
      name: 'Employment Law',
      description: 'Workplace discrimination, wrongful termination, etc.',
      icon: '💼'
    },
    {
      id: 'medical_negligence',
      name: 'Medical Negligence',
      description: 'Medical malpractice, hospital negligence, etc.',
      icon: '🏥'
    },
    {
      id: 'general',
      name: 'General Legal Issues',
      description: 'Other legal matters not covered above',
      icon: '⚖️'
    }
  ];

  res.json({
    success: true,
    data: categories
  });
});

// @route   GET /api/legal/emergency-contacts
// @desc    Get emergency legal contacts
// @access  Public
router.get('/emergency-contacts', (req, res) => {
  const contacts = {
    police: {
      number: '100',
      description: 'Police Emergency'
    },
    women_helpline: {
      number: '181',
      description: 'Women Helpline'
    },
    cyber_crime: {
      number: '1930',
      description: 'Cyber Crime Helpline'
    },
    child_helpline: {
      number: '1098',
      description: 'Child Helpline'
    },
    domestic_violence: {
      number: '181',
      description: 'Domestic Violence Helpline'
    }
  };

  res.json({
    success: true,
    data: contacts
  });
});

// @route   GET /api/legal/legal-aid
// @desc    Get legal aid information
// @access  Public
router.get('/legal-aid', (req, res) => {
  const legalAid = {
    national_legal_services: {
      name: 'National Legal Services Authority (NALSA)',
      website: 'https://nalsa.gov.in',
      description: 'Free legal aid for eligible citizens',
      eligibility: [
        'Annual income below Rs. 1,00,000',
        'Women and children',
        'SC/ST members',
        'Victims of human trafficking',
        'Disabled persons'
      ]
    },
    state_legal_services: {
      name: 'State Legal Services Authority',
      description: 'State-level free legal aid',
      contact: 'Contact your state legal services authority'
    },
    lok_adalat: {
      name: 'Lok Adalat',
      description: 'Alternative dispute resolution mechanism',
      benefits: [
        'Free and fast resolution',
        'No court fees',
        'Binding decisions'
      ]
    }
  };

  res.json({
    success: true,
    data: legalAid
  });
});

// @route   POST /api/legal/feedback
// @desc    Submit feedback for a query
// @access  Private
router.post('/feedback', authenticateToken, [
  body('queryId').isMongoId(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').optional().trim().isLength({ max: 500 }),
  body('helpful').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { queryId, rating, comment, helpful } = req.body;

    const query = await Query.findOne({
      _id: queryId,
      userId: req.user._id
    });

    if (!query) {
      return res.status(404).json({
        success: false,
        message: 'Query not found'
      });
    }

    query.feedback = {
      rating,
      comment,
      helpful
    };

    await query.save();

    res.json({
      success: true,
      message: 'Feedback submitted successfully'
    });
  } catch (error) {
    console.error('Submit feedback error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Helper function to process legal query
async function processLegalQuery(query, context) {
  // This would integrate with your AI services
  // For now, return a mock response
  
  const mockResponse = {
    law: "Based on your query, here are the relevant legal provisions...",
    explanation: "This is a detailed explanation of the legal aspects...",
    nextSteps: [
      "Document all evidence",
      "Contact relevant authorities",
      "Consider legal consultation"
    ],
    aiProvider: "heuristic",
    confidence: 0.8
  };

  return {
    response: mockResponse,
    confidence: mockResponse.confidence
  };
}

// Helper function to update user monthly queries
async function updateUserMonthlyQueries(userId) {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  
  await User.findByIdAndUpdate(userId, {
    $inc: { 'usage.monthlyQueries': 1 },
    $set: { 'usage.lastQuery': now }
  });
}

module.exports = router;
