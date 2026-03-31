const db = require('../config/db');

class Attendance {
  // Get all attendance records
  static async getAll() {
    const [rows] = await db.query(`
      SELECT a.*, e.name, e.email, d.dept_name
      FROM attendance a
      JOIN employees e ON a.emp_id = e.emp_id
      LEFT JOIN departments d ON e.dept_id = d.dept_id
      ORDER BY a.attendance_id DESC
    `);
    return rows;
  }

  // Get attendance by employee ID
  static async getByEmployeeId(empId) {
    const [rows] = await db.query(`
      SELECT a.*, e.name
      FROM attendance a
      JOIN employees e ON a.emp_id = e.emp_id
      WHERE a.emp_id = ?
      ORDER BY a.attendance_id DESC
    `, [empId]);
    return rows;
  }

  // Get attendance by employee ID and month
  static async getByEmployeeAndMonth(empId, month) {
    const [rows] = await db.query(`
      SELECT a.*, e.name
      FROM attendance a
      JOIN employees e ON a.emp_id = e.emp_id
      WHERE a.emp_id = ? AND a.month = ?
    `, [empId, month]);
    return rows[0];
  }

  // Create attendance record
  static async create(attendanceData) {
    const { emp_id, days_present, days_absent, month } = attendanceData;
    
    // Check if record already exists for this month
    const existing = await this.getByEmployeeAndMonth(emp_id, month);
    
    if (existing) {
      throw new Error('Attendance record already exists for this month');
    }

    const [result] = await db.query(`
      INSERT INTO attendance (emp_id, days_present, days_absent, month)
      VALUES (?, ?, ?, ?)
    `, [emp_id, days_present, days_absent, month]);

    return { attendance_id: result.insertId, ...attendanceData };
  }

  // Update attendance
  static async update(id, attendanceData) {
    const { days_present, days_absent, month } = attendanceData;
    
    await db.query(`
      UPDATE attendance 
      SET days_present = ?, days_absent = ?, month = ?
      WHERE attendance_id = ?
    `, [days_present, days_absent, month, id]);

    const [rows] = await db.query('SELECT * FROM attendance WHERE attendance_id = ?', [id]);
    return rows[0];
  }

  // Delete attendance record
  static async delete(id) {
    const [result] = await db.query('DELETE FROM attendance WHERE attendance_id = ?', [id]);
    return result.affectedRows > 0;
  }

  // Get attendance summary by month
  static async getSummaryByMonth(month) {
    const [rows] = await db.query(`
      SELECT 
        COUNT(*) as total_employees,
        AVG(days_present) as avg_present,
        AVG(days_absent) as avg_absent,
        SUM(days_present) as total_present,
        SUM(days_absent) as total_absent
      FROM attendance
      WHERE month = ?
    `, [month]);
    return rows[0];
  }

  // Get employees with low attendance
  static async getLowAttendance(threshold = 20) {
    const [rows] = await db.query(`
      SELECT a.*, e.name, e.email, d.dept_name
      FROM attendance a
      JOIN employees e ON a.emp_id = e.emp_id
      LEFT JOIN departments d ON e.dept_id = d.dept_id
      WHERE a.days_present < ?
      ORDER BY a.days_present ASC
    `, [threshold]);
    return rows;
  }
}

module.exports = Attendance;