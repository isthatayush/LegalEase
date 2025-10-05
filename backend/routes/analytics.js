const express = require('express');
const Query = require('../models/Query');
const User = require('../models/User');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Apply authentication and admin check to all routes
router.use(authenticateToken);
router.use(requireAdmin);

// @route   GET /api/analytics/overview
// @desc    Get analytics overview
// @access  Admin
router.get('/overview', async (req, res) => {
  try {
    const startDate = req.query.startDate;
    const endDate = req.query.endDate;

    // Get basic analytics
    const analytics = await Query.getAnalytics(startDate, endDate);

    // Get user statistics
    const userStats = await User.aggregate([
      {
        $group: {
          _id: null,
          totalUsers: { $sum: 1 },
          activeUsers: {
            $sum: { $cond: ['$isActive', 1, 0] }
          },
          newUsers: {
            $sum: {
              $cond: [
                startDate && endDate ? {
                  $and: [
                    { $gte: ['$createdAt', new Date(startDate)] },
                    { $lte: ['$createdAt', new Date(endDate)] }
                  ]
                } : { $gte: ['$createdAt', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)] },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    // Get query statistics
    const queryStats = await Query.aggregate([
      {
        $match: startDate && endDate ? {
          createdAt: {
            $gte: new Date(startDate),
            $lte: new Date(endDate)
          }
        } : {}
      },
      {
        $group: {
          _id: null,
          totalQueries: { $sum: 1 },
          avgProcessingTime: { $avg: '$processingTime' },
          avgRating: { $avg: '$feedback.rating' },
          resolvedQueries: {
            $sum: { $cond: ['$isResolved', 1, 0] }
          }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        ...analytics,
        userStats: userStats[0] || {
          totalUsers: 0,
          activeUsers: 0,
          newUsers: 0
        },
        queryStats: queryStats[0] || {
          totalQueries: 0,
          avgProcessingTime: 0,
          avgRating: 0,
          resolvedQueries: 0
        }
      }
    });
  } catch (error) {
    console.error('Analytics overview error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/trends
// @desc    Get trend data
// @access  Admin
router.get('/trends', async (req, res) => {
  try {
    const startDate = req.query.startDate;
    const endDate = req.query.endDate;
    const period = req.query.period || 'daily'; // daily, weekly, monthly

    let groupFormat;
    switch (period) {
      case 'hourly':
        groupFormat = {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
          day: { $dayOfMonth: '$createdAt' },
          hour: { $hour: '$createdAt' }
        };
        break;
      case 'daily':
        groupFormat = {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
          day: { $dayOfMonth: '$createdAt' }
        };
        break;
      case 'weekly':
        groupFormat = {
          year: { $year: '$createdAt' },
          week: { $week: '$createdAt' }
        };
        break;
      case 'monthly':
        groupFormat = {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        };
        break;
    }

    const matchStage = {};
    if (startDate && endDate) {
      matchStage.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const trends = await Query.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: groupFormat,
          queries: { $sum: 1 },
          avgProcessingTime: { $avg: '$processingTime' },
          avgRating: { $avg: '$feedback.rating' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1, '_id.hour': 1 } }
    ]);

    res.json({
      success: true,
      data: trends
    });
  } catch (error) {
    console.error('Analytics trends error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/categories
// @desc    Get category distribution
// @access  Admin
router.get('/categories', async (req, res) => {
  try {
    const startDate = req.query.startDate;
    const endDate = req.query.endDate;

    const matchStage = {};
    if (startDate && endDate) {
      matchStage.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const categories = await Query.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgRating: { $avg: '$feedback.rating' },
          avgProcessingTime: { $avg: '$processingTime' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Analytics categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/ai-providers
// @desc    Get AI provider usage
// @access  Admin
router.get('/ai-providers', async (req, res) => {
  try {
    const startDate = req.query.startDate;
    const endDate = req.query.endDate;

    const matchStage = {};
    if (startDate && endDate) {
      matchStage.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const providers = await Query.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$response.aiProvider',
          count: { $sum: 1 },
          avgRating: { $avg: '$feedback.rating' },
          avgProcessingTime: { $avg: '$processingTime' },
          successRate: {
            $avg: {
              $cond: [
                { $gt: ['$feedback.rating', 3] },
                1,
                0
              ]
            }
          }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: providers
    });
  } catch (error) {
    console.error('Analytics AI providers error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/performance
// @desc    Get performance metrics
// @access  Admin
router.get('/performance', async (req, res) => {
  try {
    const startDate = req.query.startDate;
    const endDate = req.query.endDate;

    const matchStage = {};
    if (startDate && endDate) {
      matchStage.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const performance = await Query.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalQueries: { $sum: 1 },
          avgProcessingTime: { $avg: '$processingTime' },
          minProcessingTime: { $min: '$processingTime' },
          maxProcessingTime: { $max: '$processingTime' },
          avgRating: { $avg: '$feedback.rating' },
          highRatedQueries: {
            $sum: {
              $cond: [
                { $gte: ['$feedback.rating', 4] },
                1,
                0
              ]
            }
          },
          lowRatedQueries: {
            $sum: {
              $cond: [
                { $lte: ['$feedback.rating', 2] },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    const result = performance[0] || {};
    const successRate = result.totalQueries > 0 
      ? ((result.highRatedQueries || 0) / result.totalQueries * 100).toFixed(2)
      : 0;

    res.json({
      success: true,
      data: {
        ...result,
        successRate: parseFloat(successRate)
      }
    });
  } catch (error) {
    console.error('Analytics performance error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
