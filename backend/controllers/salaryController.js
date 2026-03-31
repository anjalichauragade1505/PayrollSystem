const Salary = require('../models/Salary');

// Get all salaries
exports.getAllSalaries = async (req, res, next) => {
  try {
    const salaries = await Salary.getAll();
    res.json({
      success: true,
      count: salaries.length,
      data: salaries
    });
  } catch (error) {
    next(error);
  }
};

// Get salary by employee ID
exports.getSalaryByEmployeeId = async (req, res, next) => {
  try {
    const salary = await Salary.getByEmployeeId(req.params.empId);
    
    if (!salary) {
      return res.status(404).json({
        success: false,
        message: 'Salary record not found for this employee'
      });
    }

    res.json({
      success: true,
      data: salary
    });
  } catch (error) {
    next(error);
  }
};

// Create or update salary
exports.createOrUpdateSalary = async (req, res, next) => {
  try {
    const { emp_id, basic_salary, bonus } = req.body;

    if (!emp_id || !basic_salary) {
      return res.status(400).json({
        success: false,
        message: 'Employee ID and basic salary are required'
      });
    }

    const salary = await Salary.createOrUpdate(req.body);

    res.json({
      success: true,
      message: 'Salary record saved successfully',
      data: salary
    });
  } catch (error) {
    next(error);
  }
};

// Delete salary
exports.deleteSalary = async (req, res, next) => {
  try {
    const deleted = await Salary.delete(req.params.empId);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Salary record not found'
      });
    }

    res.json({
      success: true,
      message: 'Salary record deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get average salary by department
exports.getAverageSalaryByDept = async (req, res, next) => {
  try {
    const data = await Salary.getAverageSalaryByDept();
    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

// Get total payroll cost
exports.getTotalPayrollCost = async (req, res, next) => {
  try {
    const data = await Salary.getTotalPayrollCost();
    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};