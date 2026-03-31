const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

router.get('/', attendanceController.getAllAttendance);
router.get('/employee/:empId', attendanceController.getAttendanceByEmployeeId);
router.get('/summary/:month', attendanceController.getSummaryByMonth);
router.get('/low-attendance', attendanceController.getLowAttendance);
router.post('/', attendanceController.createAttendance);
router.put('/:id', attendanceController.updateAttendance);
router.delete('/:id', attendanceController.deleteAttendance);

module.exports = router;