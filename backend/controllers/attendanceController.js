const Attendance = require('../models/Attendance');

// Get all attendance records
exports.getAllAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.getAll();
    res.json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    next(error);
  }
};

// Get attendance by employee ID
exports.getAttendanceByEmployeeId = async (req, res, next) => {
  try {
    const attendance = await Attendance.getByEmployeeId(req.params.empId);
    res.json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    next(error);
  }
};

// Create attendance record
exports.createAttendance = async (req, res, next) => {
  try {
    const { emp_id, days_present, days_absent, month } = req.body;

    if (!emp_id || days_present === undefined || days_absent === undefined || !month) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const attendance = await Attendance.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Attendance record created successfully',
      data: attendance
    });
  } catch (error) {
    if (error.message.includes('already exists')) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    next(error);
  }
};

// Update attendance
exports.updateAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.update(req.params.id, req.body);

    res.json({
      success: true,
      message: 'Attendance updated successfully',
      data: attendance
    });
  } catch (error) {
    next(error);
  }
};

// Delete attendance
exports.deleteAttendance = async (req, res, next) => {
  try {
    const deleted = await Attendance.delete(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found'
      });
    }

    res.json({
      success: true,
      message: 'Attendance record deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get attendance summary by month
exports.getSummaryByMonth = async (req, res, next) => {
  try {
    const { month } = req.params;
    const summary = await Attendance.getSummaryByMonth(month);
    
    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    next(error);
  }
};

// Get employees with low attendance
exports.getLowAttendance = async (req, res, next) => {
  try {
    const threshold = req.query.threshold || 20;
    const employees = await Attendance.getLowAttendance(threshold);
    
    res.json({
      success: true,
      count: employees.length,
      data: employees
    });
  } catch (error) {
    next(error);
  }
};