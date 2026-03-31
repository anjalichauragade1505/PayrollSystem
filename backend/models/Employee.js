const db = require('../config/db');

class Employee {
  // Get all employees with department info
  static async getAll() {
    const [rows] = await db.query(`
      SELECT e.*, d.dept_name 
      FROM employees e 
      LEFT JOIN departments d ON e.dept_id = d.dept_id
      ORDER BY e.emp_id DESC
    `);
    return rows;
  }

  // Get employee by ID
  static async getById(id) {
    const [rows] = await db.query(`
      SELECT e.*, d.dept_name 
      FROM employees e 
      LEFT JOIN departments d ON e.dept_id = d.dept_id
      WHERE e.emp_id = ?
    `, [id]);
    return rows[0];
  }

  // Create new employee
  static async create(employeeData) {
    const { name, email, phone, dept_id, hire_date, profile_image } = employeeData;
    const [result] = await db.query(`
      INSERT INTO employees (name, email, phone, dept_id, hire_date, profile_image)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [name, email, phone, dept_id, hire_date, profile_image || null]);
    
    return { emp_id: result.insertId, ...employeeData };
  }

  // Update employee
  static async update(id, employeeData) {
    const { name, email, phone, dept_id, hire_date, profile_image } = employeeData;
    await db.query(`
      UPDATE employees 
      SET name = ?, email = ?, phone = ?, dept_id = ?, hire_date = ?, profile_image = ?
      WHERE emp_id = ?
    `, [name, email, phone, dept_id, hire_date, profile_image, id]);
    
    return this.getById(id);
  }

  // Delete employee
  static async delete(id) {
    const [result] = await db.query('DELETE FROM employees WHERE emp_id = ?', [id]);
    return result.affectedRows > 0;
  }

  // Get employee with full details (salary, attendance, performance)
  static async getFullDetails(id) {
    const employee = await this.getById(id);
    
    if (!employee) return null;

    // Get salary info
    const [salary] = await db.query('SELECT * FROM salary WHERE emp_id = ?', [id]);
    
    // Get latest attendance
    const [attendance] = await db.query(
      'SELECT * FROM attendance WHERE emp_id = ? ORDER BY attendance_id DESC LIMIT 1', 
      [id]
    );
    
    // Get latest performance
    const [performance] = await db.query(
      'SELECT * FROM performance WHERE emp_id = ? ORDER BY perf_id DESC LIMIT 1', 
      [id]
    );

    return {
      ...employee,
      salary: salary[0] || null,
      attendance: attendance[0] || null,
      performance: performance[0] || null
    };
  }

  // Search employees
  static async search(searchTerm) {
    const [rows] = await db.query(`
      SELECT e.*, d.dept_name 
      FROM employees e 
      LEFT JOIN departments d ON e.dept_id = d.dept_id
      WHERE e.name LIKE ? OR e.email LIKE ?
    `, [`%${searchTerm}%`, `%${searchTerm}%`]);
    return rows;
  }
}

module.exports = Employee;