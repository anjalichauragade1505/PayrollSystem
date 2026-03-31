const db = require('../config/db');

class Salary {
  // Get all salaries with employee details
  static async getAll() {
    const [rows] = await db.query(`
      SELECT s.*, e.name, e.email, d.dept_name
      FROM salary s
      JOIN employees e ON s.emp_id = e.emp_id
      LEFT JOIN departments d ON e.dept_id = d.dept_id
      ORDER BY s.salary_id DESC
    `);
    return rows;
  }

  // Get salary by employee ID
  static async getByEmployeeId(empId) {
    const [rows] = await db.query(`
      SELECT s.*, e.name, e.email
      FROM salary s
      JOIN employees e ON s.emp_id = e.emp_id
      WHERE s.emp_id = ?
    `, [empId]);
    return rows[0];
  }

  // Create or update salary
  static async createOrUpdate(salaryData) {
    const { emp_id, basic_salary, bonus } = salaryData;
    const total_salary = parseFloat(basic_salary) + parseFloat(bonus || 0);

    // Check if salary record exists
    const existing = await this.getByEmployeeId(emp_id);

    if (existing) {
      // Update existing
      await db.query(`
        UPDATE salary 
        SET basic_salary = ?, bonus = ?, total_salary = ?
        WHERE emp_id = ?
      `, [basic_salary, bonus, total_salary, emp_id]);
    } else {
      // Create new
      await db.query(`
        INSERT INTO salary (emp_id, basic_salary, bonus, total_salary)
        VALUES (?, ?, ?, ?)
      `, [emp_id, basic_salary, bonus, total_salary]);
    }

    return this.getByEmployeeId(emp_id);
  }

  // Delete salary record
  static async delete(empId) {
    const [result] = await db.query('DELETE FROM salary WHERE emp_id = ?', [empId]);
    return result.affectedRows > 0;
  }

  // Get average salary by department
  static async getAverageSalaryByDept() {
    const [rows] = await db.query(`
      SELECT d.dept_name, AVG(s.total_salary) as avg_salary, COUNT(e.emp_id) as emp_count
      FROM employees e
      JOIN salary s ON e.emp_id = s.emp_id
      JOIN departments d ON e.dept_id = d.dept_id
      GROUP BY d.dept_name
    `);
    return rows;
  }

  // Get total payroll cost
  static async getTotalPayrollCost() {
    const [rows] = await db.query('SELECT SUM(total_salary) as total_cost FROM salary');
    return rows[0];
  }
}

module.exports = Salary;