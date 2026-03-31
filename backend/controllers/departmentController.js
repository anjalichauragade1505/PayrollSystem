const Department = require('../models/Department');

// Get all departments
exports.getAllDepartments = async (req, res, next) => {
  try {
    const departments = await Department.getAll();
    res.json({
      success: true,
      count: departments.length,
      data: departments
    });
  } catch (error) {
    next(error);
  }
};

// Get department with employee count
exports.getDepartmentsWithCount = async (req, res, next) => {
  try {
    const departments = await Department.getWithEmployeeCount();
    res.json({
      success: true,
      count: departments.length,
      data: departments
    });
  } catch (error) {
    next(error);
  }
};

// Get department by ID
exports.getDepartmentById = async (req, res, next) => {
  try {
    const department = await Department.getById(req.params.id);
    
    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }

    res.json({
      success: true,
      data: department
    });
  } catch (error) {
    next(error);
  }
};

// Create new department
exports.createDepartment = async (req, res, next) => {
  try {
    const { dept_name } = req.body;

    if (!dept_name) {
      return res.status(400).json({
        success: false,
        message: 'Department name is required'
      });
    }

    const department = await Department.create(dept_name);

    res.status(201).json({
      success: true,
      message: 'Department created successfully',
      data: department
    });
  } catch (error) {
    next(error);
  }
};

// Update department
exports.updateDepartment = async (req, res, next) => {
  try {
    const { dept_name } = req.body;

    if (!dept_name) {
      return res.status(400).json({
        success: false,
        message: 'Department name is required'
      });
    }

    const department = await Department.getById(req.params.id);
    
    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }

    const updatedDepartment = await Department.update(req.params.id, dept_name);

    res.json({
      success: true,
      message: 'Department updated successfully',
      data: updatedDepartment
    });
  } catch (error) {
    next(error);
  }
};

// Delete department
exports.deleteDepartment = async (req, res, next) => {
  try {
    const deleted = await Department.delete(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }

    res.json({
      success: true,
      message: 'Department deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};