const express = require('express');
const router = express.Router();
const performanceController = require('../controllers/performanceController');

router.get('/', performanceController.getAllPerformance);
router.get('/employee/:empId', performanceController.getPerformanceByEmployeeId);
router.get('/analytics/by-department', performanceController.getAverageRatingByDept);
router.get('/analytics/summary', performanceController.getPerformanceSummary);
router.get('/top-performers', performanceController.getTopPerformers);
router.post('/', performanceController.createPerformance);
router.put('/:id', performanceController.updatePerformance);
router.delete('/:id', performanceController.deletePerformance);

module.exports = router;