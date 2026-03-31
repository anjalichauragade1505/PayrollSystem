const express = require('express');
const router = express.Router();
const salaryController = require('../controllers/salaryController');

router.get('/', salaryController.getAllSalaries);
router.get('/employee/:empId', salaryController.getSalaryByEmployeeId);
router.get('/analytics/by-department', salaryController.getAverageSalaryByDept);
router.get('/analytics/total-cost', salaryController.getTotalPayrollCost);
router.post('/', salaryController.createOrUpdateSalary);
router.delete('/employee/:empId', salaryController.deleteSalary);

module.exports = router;