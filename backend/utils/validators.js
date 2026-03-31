const { body, param, query, validationResult } = require('express-validator');

/**
 * Validation middleware to check for errors
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

/**
 * Employee validation rules
 */
const employeeValidation = {
  create: [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Invalid email format')
      .normalizeEmail(),
    
    body('phone')
      .optional()
      .trim()
      .matches(/^[0-9]{10}$/).withMessage('Phone must be 10 digits'),
    
    body('dept_id')
      .notEmpty().withMessage('Department ID is required')
      .isInt({ min: 1 }).withMessage('Department ID must be a positive integer'),
    
    body('hire_date')
      .notEmpty().withMessage('Hire date is required')
      .isISO8601().withMessage('Invalid date format (use YYYY-MM-DD)'),
    
    validate
  ],

  update: [
    param('id')
      .isInt({ min: 1 }).withMessage('Invalid employee ID'),
    
    body('name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    
    body('email')
      .optional()
      .trim()
      .isEmail().withMessage('Invalid email format')
      .normalizeEmail(),
    
    body('phone')
      .optional()
      .trim()
      .matches(/^[0-9]{10}$/).withMessage('Phone must be 10 digits'),
    
    body('dept_id')
      .optional()
      .isInt({ min: 1 }).withMessage('Department ID must be a positive integer'),
    
    body('hire_date')
      .optional()
      .isISO8601().withMessage('Invalid date format (use YYYY-MM-DD)'),
    
    validate
  ]
};

/**
 * Salary validation rules
 */
const salaryValidation = {
  createOrUpdate: [
    body('emp_id')
      .notEmpty().withMessage('Employee ID is required')
      .isInt({ min: 1 }).withMessage('Employee ID must be a positive integer'),
    
    body('basic_salary')
      .notEmpty().withMessage('Basic salary is required')
      .isFloat({ min: 0 }).withMessage('Basic salary must be a positive number'),
    
    body('bonus')
      .optional()
      .isFloat({ min: 0 }).withMessage('Bonus must be a positive number'),
    
    validate
  ]
};

/**
 * Attendance validation rules
 */
const attendanceValidation = {
  create: [
    body('emp_id')
      .notEmpty().withMessage('Employee ID is required')
      .isInt({ min: 1 }).withMessage('Employee ID must be a positive integer'),
    
    body('days_present')
      .notEmpty().withMessage('Days present is required')
      .isInt({ min: 0, max: 31 }).withMessage('Days present must be between 0 and 31'),
    
    body('days_absent')
      .notEmpty().withMessage('Days absent is required')
      .isInt({ min: 0, max: 31 }).withMessage('Days absent must be between 0 and 31'),
    
    body('month')
      .notEmpty().withMessage('Month is required')
      .trim()
      .isLength({ min: 2, max: 20 }).withMessage('Invalid month format'),
    
    validate
  ],

  update: [
    param('id')
      .isInt({ min: 1 }).withMessage('Invalid attendance ID'),
    
    body('days_present')
      .optional()
      .isInt({ min: 0, max: 31 }).withMessage('Days present must be between 0 and 31'),
    
    body('days_absent')
      .optional()
      .isInt({ min: 0, max: 31 }).withMessage('Days absent must be between 0 and 31'),
    
    body('month')
      .optional()
      .trim()
      .isLength({ min: 2, max: 20 }).withMessage('Invalid month format'),
    
    validate
  ]
};

/**
 * Performance validation rules
 */
const performanceValidation = {
  create: [
    body('emp_id')
      .notEmpty().withMessage('Employee ID is required')
      .isInt({ min: 1 }).withMessage('Employee ID must be a positive integer'),
    
    body('rating')
      .notEmpty().withMessage('Rating is required')
      .isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    
    body('review_month')
      .notEmpty().withMessage('Review month is required')
      .trim()
      .isLength({ min: 2, max: 20 }).withMessage('Invalid month format'),
    
    validate
  ],

  update: [
    param('id')
      .isInt({ min: 1 }).withMessage('Invalid performance ID'),
    
    body('rating')
      .optional()
      .isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    
    body('review_month')
      .optional()
      .trim()
      .isLength({ min: 2, max: 20 }).withMessage('Invalid month format'),
    
    validate
  ]
};

/**
 * Department validation rules
 */
const departmentValidation = {
  create: [
    body('dept_name')
      .trim()
      .notEmpty().withMessage('Department name is required')
      .isLength({ min: 2, max: 100 }).withMessage('Department name must be between 2 and 100 characters'),
    
    validate
  ],

  update: [
    param('id')
      .isInt({ min: 1 }).withMessage('Invalid department ID'),
    
    body('dept_name')
      .trim()
      .notEmpty().withMessage('Department name is required')
      .isLength({ min: 2, max: 100 }).withMessage('Department name must be between 2 and 100 characters'),
    
    validate
  ]
};

/**
 * ID parameter validation
 */
const idValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid ID'),
  validate
];

/**
 * Search query validation
 */
const searchValidation = [
  query('q')
    .trim()
    .notEmpty().withMessage('Search query is required')
    .isLength({ min: 1, max: 100 }).withMessage('Search query must be between 1 and 100 characters'),
  validate
];

module.exports = {
  validate,
  employeeValidation,
  salaryValidation,
  attendanceValidation,
  performanceValidation,
  departmentValidation,
  idValidation,
  searchValidation
};