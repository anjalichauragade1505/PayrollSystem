const db = require('../config/db');

class Department {
  // Get all departments
  static async getAll() {
    const [rows] = await db.query('SELECT * FROM departments ORDER BY dept_id');
    return rows;
  }

  // Get department by ID
  static async getById(id) {
    const [rows] = await db.query('SELECT * FROM departments WHERE dept_id = ?', [id]);
    return rows[0];
  }

  // Create new department
  static async create(deptName) {
    const [result] = await db.query(
      'INSERT INTO departments (dept_name) VALUES (?)', 
      [deptName]
    );
    return { dept_id: result.insertId, dept_name: deptName };
  }

  // Update department
  static async update(id, deptName) {
    await db.query(
      'UPDATE departments SET dept_name = ? WHERE dept_id = ?', 
      [deptName, id]
    );
    return this.getById(id);
  }

  // Delete department
  static async delete(id) {
    const [result] = await db.query('DELETE FROM departments WHERE dept_id = ?', [id]);
    return result.affectedRows > 0;
  }

  // Get department with employee count
  static async getWithEmployeeCount() {
    const [rows] = await db.query(`
      SELECT d.*, COUNT(e.emp_id) as employee_count
      FROM departments d
      LEFT JOIN employees e ON d.dept_id = e.dept_id
      GROUP BY d.dept_id
    `);
    return rows;
  }
}

module.exports = Department;