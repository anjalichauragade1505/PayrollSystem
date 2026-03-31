const db = require('../config/db');
const Salary = require('../models/Salary');
const Attendance = require('../models/Attendance');

class PayrollService {
  /**
   * Calculate net salary for an employee
   * @param {number} empId - Employee ID
   * @param {string} month - Month name
   * @returns {object} - Calculated payroll details
   */
  static async calculatePayroll(empId, month) {
    try {
      // Get salary details
      const salary = await Salary.getByEmployeeId(empId);
      if (!salary) {
        throw new Error('Salary record not found for this employee');
      }

      // Get attendance for the month
      const attendance = await Attendance.getByEmployeeAndMonth(empId, month);
      if (!attendance) {
        throw new Error('Attendance record not found for this month');
      }

      const basicSalary = parseFloat(salary.basic_salary);
      const bonus = parseFloat(salary.bonus || 0);
      
      // Calculate working days (assuming 26 working days per month)
      const totalWorkingDays = 26;
      const daysPresent = attendance.days_present;
      const daysAbsent = attendance.days_absent;

      // Calculate per day salary
      const perDaySalary = basicSalary / totalWorkingDays;

      // Calculate salary based on attendance
      const salaryForDaysPresent = perDaySalary * daysPresent;

      // Deductions
      const absentDeduction = perDaySalary * daysAbsent;
      const providentFund = basicSalary * 0.12; // 12% PF
      const professionalTax = 200; // Fixed PT
      const incomeTax = this.calculateIncomeTax(basicSalary); // Progressive tax

      const totalDeductions = absentDeduction + providentFund + professionalTax + incomeTax;

      // Gross and net calculation
      const grossSalary = salaryForDaysPresent + bonus;
      const netSalary = grossSalary - totalDeductions;

      return {
        emp_id: empId,
        month,
        basic_salary: basicSalary,
        bonus,
        days_present: daysPresent,
        days_absent: daysAbsent,
        total_working_days: totalWorkingDays,
        per_day_salary: perDaySalary.toFixed(2),
        salary_for_days_present: salaryForDaysPresent.toFixed(2),
        deductions: {
          absent_deduction: absentDeduction.toFixed(2),
          provident_fund: providentFund.toFixed(2),
          professional_tax: professionalTax.toFixed(2),
          income_tax: incomeTax.toFixed(2),
          total: totalDeductions.toFixed(2)
        },
        gross_salary: grossSalary.toFixed(2),
        net_salary: netSalary.toFixed(2)
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Calculate income tax (simplified progressive tax)
   * @param {number} basicSalary - Basic salary
   * @returns {number} - Tax amount
   */
  static calculateIncomeTax(basicSalary) {
    const annualSalary = basicSalary * 12;

    if (annualSalary <= 250000) {
      return 0; // No tax
    } else if (annualSalary <= 500000) {
      return (annualSalary - 250000) * 0.05 / 12; // 5%
    } else if (annualSalary <= 1000000) {
      return ((250000 * 0.05) + (annualSalary - 500000) * 0.20) / 12; // 20%
    } else {
      return ((250000 * 0.05) + (500000 * 0.20) + (annualSalary - 1000000) * 0.30) / 12; // 30%
    }
  }

  /**
   * Process payroll for all employees for a given month
   * @param {string} month - Month name
   * @returns {array} - Payroll details for all employees
   */
  static async processMonthlyPayroll(month) {
    try {
      // Get all employees
      const [employees] = await db.query('SELECT emp_id FROM employees');
      
      const payrollResults = [];
      const errors = [];

      for (const employee of employees) {
        try {
          const payroll = await this.calculatePayroll(employee.emp_id, month);
          payrollResults.push(payroll);
        } catch (error) {
          errors.push({
            emp_id: employee.emp_id,
            error: error.message
          });
        }
      }

      return {
        success: true,
        month,
        processed: payrollResults.length,
        failed: errors.length,
        payrolls: payrollResults,
        errors
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get payroll summary for a month
   * @param {string} month - Month name
   * @returns {object} - Summary statistics
   */
  static async getPayrollSummary(month) {
    try {
      const result = await this.processMonthlyPayroll(month);
      
      const totalGrossSalary = result.payrolls.reduce((sum, p) => sum + parseFloat(p.gross_salary), 0);
      const totalDeductions = result.payrolls.reduce((sum, p) => sum + parseFloat(p.deductions.total), 0);
      const totalNetSalary = result.payrolls.reduce((sum, p) => sum + parseFloat(p.net_salary), 0);

      return {
        month,
        total_employees: result.processed,
        total_gross_salary: totalGrossSalary.toFixed(2),
        total_deductions: totalDeductions.toFixed(2),
        total_net_salary: totalNetSalary.toFixed(2),
        average_net_salary: (totalNetSalary / result.processed).toFixed(2)
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Calculate overtime pay
   * @param {number} basicSalary - Basic salary
   * @param {number} overtimeHours - Number of overtime hours
   * @returns {number} - Overtime pay
   */
  static calculateOvertimePay(basicSalary, overtimeHours) {
    const hourlyRate = basicSalary / (26 * 8); // 26 days, 8 hours per day
    const overtimeRate = hourlyRate * 1.5; // 1.5x for overtime
    return overtimeRate * overtimeHours;
  }

  /**
   * Calculate bonus based on performance rating
   * @param {number} basicSalary - Basic salary
   * @param {number} rating - Performance rating (1-5)
   * @returns {number} - Bonus amount
   */
  static calculatePerformanceBonus(basicSalary, rating) {
    const bonusPercentages = {
      5: 0.20, // 20% for excellent
      4: 0.15, // 15% for good
      3: 0.10, // 10% for average
      2: 0.05, // 5% for below average
      1: 0     // No bonus for poor
    };

    return basicSalary * (bonusPercentages[rating] || 0);
  }
}

module.exports = PayrollService;