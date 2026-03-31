const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const { authenticateToken, checkRole } = require('../middleware/auth');

// Public/Basic routes (can add authentication later)
router.get('/', employeeController.getAllEmployees);
router.get('/search', employeeController.searchEmployees);
router.get('/:id', employeeController.getEmployeeById);
router.get('/:id/details', employeeController.getEmployeeFullDetails);

// Protected routes (require authentication)
// Uncomment when you implement authentication
// router.post('/', authenticateToken, checkRole(['admin', 'hr_manager']), employeeController.createEmployee);
// router.put('/:id', authenticateToken, checkRole(['admin', 'hr_manager']), employeeController.updateEmployee);
// router.delete('/:id', authenticateToken, checkRole(['admin']), employeeController.deleteEmployee);

// For now, allow all operations without auth (for development)
router.post('/', employeeController.createEmployee);
router.put('/:id', employeeController.updateEmployee);
router.delete('/:id', employeeController.deleteEmployee);

module.exports = router;