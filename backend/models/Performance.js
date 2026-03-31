const db = require('../config/db');

class Performance {
  // Get all performance reviews
  static async getAll() {
    const [rows] = await db.query(`
      SELECT p.*, e.name, e.email, d.dept_name
      FROM performance p
      JOIN employees e ON p.emp_id = e.emp_id
      LEFT JOIN departments d ON e.dept_id = d.dept_id
      ORDER BY p.perf_id DESC
    `);
    return rows;
  }

  // Get performance by employee ID
  static async getByEmployeeId(empId) {
    const [rows] = await db.query(`
      SELECT p.*, e.name
      FROM performance p
      JOIN employees e ON p.emp_id = e.emp_id
      WHERE p.emp_id = ?
      ORDER BY p.perf_id DESC
    `, [empId]);
    return rows;
  }

  // Get performance by employee and month
  static async getByEmployeeAndMonth(empId, month) {
    const [rows] = await db.query(`
      SELECT p.*, e.name
      FROM performance p
      JOIN employees e ON p.emp_id = e.emp_id
      WHERE p.emp_id = ? AND p.review_month = ?
    `, [empId, month]);
    return rows[0];
  }

  // Create performance review
  static async create(performanceData) {
    const { emp_id, rating, review_month } = performanceData;
    
    // Validate rating
    if (rating < 1 || rating > 5) {
      throw new Error('Rating must be between 1 and 5');
    }

    // Check if review already exists for this month
    const existing = await this.getByEmployeeAndMonth(emp_id, review_month);
    
    if (existing) {
      throw new Error('Performance review already exists for this month');
    }

    const [result] = await db.query(`
      INSERT INTO performance (emp_id, rating, review_month)
      VALUES (?, ?, ?)
    `, [emp_id, rating, review_month]);

    return { perf_id: result.insertId, ...performanceData };
  }

  // Update performance review
  static async update(id, performanceData) {
    const { rating, review_month } = performanceData;
    
    // Validate rating
    if (rating < 1 || rating > 5) {
      throw new Error('Rating must be between 1 and 5');
    }

    await db.query(`
      UPDATE performance 
      SET rating = ?, review_month = ?
      WHERE perf_id = ?
    `, [rating, review_month, id]);

    const [rows] = await db.query('SELECT * FROM performance WHERE perf_id = ?', [id]);
    return rows[0];
  }

  // Delete performance review
  static async delete(id) {
    const [result] = await db.query('DELETE FROM performance WHERE perf_id = ?', [id]);
    return result.affectedRows > 0;
  }

  // Get average rating by department
  static async getAverageRatingByDept() {
    const [rows] = await db.query(`
      SELECT d.dept_name, AVG(p.rating) as avg_rating, COUNT(p.perf_id) as review_count
      FROM performance p
      JOIN employees e ON p.emp_id = e.emp_id
      JOIN departments d ON e.dept_id = d.dept_id
      GROUP BY d.dept_name
    `);
    return rows;
  }

  // Get top performers
  static async getTopPerformers(limit = 10) {
    const [rows] = await db.query(`
      SELECT p.*, e.name, e.email, d.dept_name
      FROM performance p
      JOIN employees e ON p.emp_id = e.emp_id
      LEFT JOIN departments d ON e.dept_id = d.dept_id
      WHERE p.rating >= 4
      ORDER BY p.rating DESC, p.perf_id DESC
      LIMIT ?
    `, [limit]);
    return rows;
  }

  // Get performance summary
  static async getSummary() {
    const [rows] = await db.query(`
      SELECT 
        COUNT(*) as total_reviews,
        AVG(rating) as avg_rating,
        COUNT(CASE WHEN rating = 5 THEN 1 END) as excellent_count,
        COUNT(CASE WHEN rating = 4 THEN 1 END) as good_count,
        COUNT(CASE WHEN rating = 3 THEN 1 END) as average_count,
        COUNT(CASE WHEN rating <= 2 THEN 1 END) as poor_count
      FROM performance
    `);
    return rows[0];
  }
}

module.exports = Performance;