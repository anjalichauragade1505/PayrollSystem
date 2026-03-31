const Performance = require('../models/Performance');

// Get all performance reviews
exports.getAllPerformance = async (req, res, next) => {
  try {
    const performance = await Performance.getAll();
    res.json({
      success: true,
      count: performance.length,
      data: performance
    });
  } catch (error) {
    next(error);
  }
};

// Get performance by employee ID
exports.getPerformanceByEmployeeId = async (req, res, next) => {
  try {
    const performance = await Performance.getByEmployeeId(req.params.empId);
    res.json({
      success: true,
      count: performance.length,
      data: performance
    });
  } catch (error) {
    next(error);
  }
};

// Create performance review
exports.createPerformance = async (req, res, next) => {
  try {
    const { emp_id, rating, review_month } = req.body;

    if (!emp_id || !rating || !review_month) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const performance = await Performance.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Performance review created successfully',
      data: performance
    });
  } catch (error) {
    if (error.message.includes('Rating must be') || error.message.includes('already exists')) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    next(error);
  }
};

// Update performance review
exports.updatePerformance = async (req, res, next) => {
  try {
    const performance = await Performance.update(req.params.id, req.body);

    res.json({
      success: true,
      message: 'Performance review updated successfully',
      data: performance
    });
  } catch (error) {
    if (error.message.includes('Rating must be')) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    next(error);
  }
};

// Delete performance review
exports.deletePerformance = async (req, res, next) => {
  try {
    const deleted = await Performance.delete(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Performance review not found'
      });
    }

    res.json({
      success: true,
      message: 'Performance review deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get average rating by department
exports.getAverageRatingByDept = async (req, res, next) => {
  try {
    const data = await Performance.getAverageRatingByDept();
    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

// Get top performers
exports.getTopPerformers = async (req, res, next) => {
  try {
    const limit = req.query.limit || 10;
    const performers = await Performance.getTopPerformers(limit);
    
    res.json({
      success: true,
      count: performers.length,
      data: performers
    });
  } catch (error) {
    next(error);
  }
};

// Get performance summary
exports.getPerformanceSummary = async (req, res, next) => {
  try {
    const summary = await Performance.getSummary();
    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    next(error);
  }
};