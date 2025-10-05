const mongoose = require('mongoose');

const querySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  query: {
    type: String,
    required: true,
    trim: true
  },
  language: {
    type: String,
    enum: ['en', 'hi'],
    default: 'en'
  },
  category: {
    type: String,
    enum: [
      'fraud', 'harassment', 'cybercrime', 'property', 'consumer',
      'domestic_violence', 'employment', 'medical_negligence',
      'general', 'other'
    ],
    default: 'general'
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'emergency'],
    default: 'medium'
  },
  location: {
    type: String,
    trim: true
  },
  response: {
    law: {
      type: String,
      required: true
    },
    explanation: {
      type: String,
      required: true
    },
    nextSteps: [{
      type: String
    }],
    aiProvider: {
      type: String,
      enum: ['openai', 'anthropic', 'google', 'heuristic'],
      default: 'heuristic'
    },
    confidence: {
      type: Number,
      min: 0,
      max: 1,
      default: 0.8
    }
  },
  feedback: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: {
      type: String,
      trim: true
    },
    helpful: {
      type: Boolean
    }
  },
  processingTime: {
    type: Number, // in milliseconds
    default: 0
  },
  ipAddress: {
    type: String
  },
  userAgent: {
    type: String
  },
  isResolved: {
    type: Boolean,
    default: false
  },
  resolution: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Indexes for better performance
querySchema.index({ userId: 1, createdAt: -1 });
querySchema.index({ category: 1 });
querySchema.index({ urgency: 1 });
querySchema.index({ createdAt: -1 });
querySchema.index({ 'response.aiProvider': 1 });

// Virtual for query length
querySchema.virtual('queryLength').get(function() {
  return this.query.length;
});

// Static method to get analytics
querySchema.statics.getAnalytics = async function(startDate, endDate) {
  const matchStage = {};
  if (startDate && endDate) {
    matchStage.createdAt = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    };
  }

  const analytics = await this.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: null,
        totalQueries: { $sum: 1 },
        avgProcessingTime: { $avg: '$processingTime' },
        avgRating: { $avg: '$feedback.rating' },
        categories: {
          $push: '$category'
        },
        aiProviders: {
          $push: '$response.aiProvider'
        },
        languages: {
          $push: '$language'
        }
      }
    },
    {
      $project: {
        _id: 0,
        totalQueries: 1,
        avgProcessingTime: { $round: ['$avgProcessingTime', 2] },
        avgRating: { $round: ['$avgRating', 2] },
        categoryDistribution: {
          $reduce: {
            input: '$categories',
            initialValue: {},
            in: {
              $mergeObjects: [
                '$$value',
                { $arrayToObject: [[{ k: '$$this', v: { $add: [{ $ifNull: [{ $getField: { field: '$$this', input: '$$value' } }, 0] }, 1] }]] }
              ]
            }
          }
        },
        aiProviderDistribution: {
          $reduce: {
            input: '$aiProviders',
            initialValue: {},
            in: {
              $mergeObjects: [
                '$$value',
                { $arrayToObject: [[{ k: '$$this', v: { $add: [{ $ifNull: [{ $getField: { field: '$$this', input: '$$value' } }, 0] }, 1] }]] }
              ]
            }
          }
        },
        languageDistribution: {
          $reduce: {
            input: '$languages',
            initialValue: {},
            in: {
              $mergeObjects: [
                '$$value',
                { $arrayToObject: [[{ k: '$$this', v: { $add: [{ $ifNull: [{ $getField: { field: '$$this', input: '$$value' } }, 0] }, 1] }]] }
              ]
            }
          }
        }
      }
    }
  ]);

  return analytics[0] || {
    totalQueries: 0,
    avgProcessingTime: 0,
    avgRating: 0,
    categoryDistribution: {},
    aiProviderDistribution: {},
    languageDistribution: {}
  };
};

// Static method to get user queries
querySchema.statics.getUserQueries = async function(userId, page = 1, limit = 10) {
  const skip = (page - 1) * limit;
  
  const queries = await this.find({ userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .select('-ipAddress -userAgent');
  
  const total = await this.countDocuments({ userId });
  
  return {
    queries,
    pagination: {
      current: page,
      pages: Math.ceil(total / limit),
      total,
      hasNext: page * limit < total,
      hasPrev: page > 1
    }
  };
};

module.exports = mongoose.model('Query', querySchema);
