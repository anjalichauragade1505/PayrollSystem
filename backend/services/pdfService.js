const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const Employee = require('../models/Employee');

class PDFService {
  /**
   * Generate payslip PDF
   * @param {object} payrollData - Payroll calculation data
   * @param {string} outputPath - Path to save PDF
   * @returns {Promise} - Resolves when PDF is created
   */
  static async generatePayslip(payrollData, outputPath) {
    return new Promise(async (resolve, reject) => {
      try {
        // Get employee details
        const employee = await Employee.getById(payrollData.emp_id);
        if (!employee) {
          throw new Error('Employee not found');
        }

        // Create PDF document
        const doc = new PDFDocument({ margin: 50 });

        // Pipe to file
        const writeStream = fs.createWriteStream(outputPath);
        doc.pipe(writeStream);

        // Company Header
        doc.fontSize(20)
           .fillColor('#2c3e50')
           .text('PAYROLL MANAGEMENT SYSTEM', { align: 'center' })
           .moveDown(0.5);

        doc.fontSize(12)
           .fillColor('#7f8c8d')
           .text('Monthly Salary Slip', { align: 'center' })
           .moveDown(1.5);

        // Draw horizontal line
        doc.moveTo(50, doc.y)
           .lineTo(550, doc.y)
           .stroke();
        doc.moveDown(1);

        // Employee Information Section
        doc.fontSize(14)
           .fillColor('#2c3e50')
           .text('Employee Information', { underline: true })
           .moveDown(0.5);

        const leftX = 70;
        const rightX = 350;
        let currentY = doc.y;

        doc.fontSize(11)
           .fillColor('#34495e')
           .text('Employee ID:', leftX, currentY)
           .text(employee.emp_id, leftX + 120, currentY)
           .text('Department:', rightX, currentY)
           .text(employee.dept_name || 'N/A', rightX + 120, currentY);

        currentY += 20;
        doc.text('Name:', leftX, currentY)
           .text(employee.name, leftX + 120, currentY)
           .text('Month:', rightX, currentY)
           .text(payrollData.month, rightX + 120, currentY);

        currentY += 20;
        doc.text('Email:', leftX, currentY)
           .text(employee.email, leftX + 120, currentY);

        doc.moveDown(2);

        // Draw horizontal line
        doc.moveTo(50, doc.y)
           .lineTo(550, doc.y)
           .stroke();
        doc.moveDown(1);

        // Earnings Section
        doc.fontSize(14)
           .fillColor('#2c3e50')
           .text('Earnings', { underline: true })
           .moveDown(0.5);

        const tableTop = doc.y;
        const col1 = 70;
        const col2 = 450;

        doc.fontSize(11)
           .fillColor('#34495e');

        // Earnings rows
        this.addTableRow(doc, col1, col2, tableTop, 'Basic Salary', `₹${payrollData.basic_salary.toFixed(2)}`);
        this.addTableRow(doc, col1, col2, tableTop + 25, 'Bonus', `₹${payrollData.bonus.toFixed(2)}`);
        this.addTableRow(doc, col1, col2, tableTop + 50, 'Days Present', `${payrollData.days_present}/${payrollData.total_working_days}`);
        this.addTableRow(doc, col1, col2, tableTop + 75, 'Salary for Days Present', `₹${payrollData.salary_for_days_present}`);

        doc.moveDown(5);

        // Gross Salary
        doc.fontSize(12)
           .fillColor('#27ae60')
           .text('Gross Salary:', col1, doc.y, { continued: true })
           .text(`₹${payrollData.gross_salary}`, col2, doc.y);

        doc.moveDown(1.5);

        // Draw horizontal line
        doc.moveTo(50, doc.y)
           .lineTo(550, doc.y)
           .stroke();
        doc.moveDown(1);

        // Deductions Section
        doc.fontSize(14)
           .fillColor('#2c3e50')
           .text('Deductions', { underline: true })
           .moveDown(0.5);

        const deductionsTop = doc.y;

        doc.fontSize(11)
           .fillColor('#34495e');

        this.addTableRow(doc, col1, col2, deductionsTop, 'Absent Deduction', `₹${payrollData.deductions.absent_deduction}`);
        this.addTableRow(doc, col1, col2, deductionsTop + 25, 'Provident Fund (12%)', `₹${payrollData.deductions.provident_fund}`);
        this.addTableRow(doc, col1, col2, deductionsTop + 50, 'Professional Tax', `₹${payrollData.deductions.professional_tax}`);
        this.addTableRow(doc, col1, col2, deductionsTop + 75, 'Income Tax', `₹${payrollData.deductions.income_tax}`);

        doc.moveDown(5);

        // Total Deductions
        doc.fontSize(12)
           .fillColor('#e74c3c')
           .text('Total Deductions:', col1, doc.y, { continued: true })
           .text(`₹${payrollData.deductions.total}`, col2, doc.y);

        doc.moveDown(1.5);

        // Draw horizontal line
        doc.moveTo(50, doc.y)
           .lineTo(550, doc.y)
           .stroke();
        doc.moveDown(1);

        // Net Salary (highlighted)
        doc.fontSize(16)
           .fillColor('#2c3e50')
           .text('NET SALARY:', col1, doc.y, { continued: true })
           .fontSize(18)
           .fillColor('#27ae60')
           .text(`₹${payrollData.net_salary}`, col2 - 50, doc.y);

        doc.moveDown(2);

        // Draw horizontal line
        doc.moveTo(50, doc.y)
           .lineTo(550, doc.y)
           .stroke();
        doc.moveDown(1);

        // Footer
        doc.fontSize(9)
           .fillColor('#95a5a6')
           .text('This is a computer-generated payslip. No signature required.', { align: 'center' })
           .moveDown(0.5)
           .text(`Generated on: ${new Date().toLocaleDateString()}`, { align: 'center' });

        // Finalize PDF
        doc.end();

        writeStream.on('finish', () => {
          resolve(outputPath);
        });

        writeStream.on('error', (error) => {
          reject(error);
        });

      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Helper function to add table row
   */
  static addTableRow(doc, col1, col2, y, label, value) {
    doc.text(label, col1, y);
    doc.text(value, col2, y, { align: 'right' });
  }

  /**
   * Generate bulk payslips for multiple employees
   * @param {array} payrollDataArray - Array of payroll data
   * @param {string} outputDir - Directory to save PDFs
   * @returns {Promise} - Resolves with array of file paths
   */
  static async generateBulkPayslips(payrollDataArray, outputDir) {
    // Create output directory if it doesn't exist
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const results = [];

    for (const payrollData of payrollDataArray) {
      try {
        const filename = `payslip_${payrollData.emp_id}_${payrollData.month.replace(/\s/g, '_')}.pdf`;
        const filepath = path.join(outputDir, filename);
        
        await this.generatePayslip(payrollData, filepath);
        
        results.push({
          success: true,
          emp_id: payrollData.emp_id,
          filepath,
          filename
        });
      } catch (error) {
        results.push({
          success: false,
          emp_id: payrollData.emp_id,
          error: error.message
        });
      }
    }

    return results;
  }

  /**
   * Generate attendance report PDF
   * @param {array} attendanceData - Attendance records
   * @param {string} month - Month name
   * @param {string} outputPath - Path to save PDF
   */
  static async generateAttendanceReport(attendanceData, month, outputPath) {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({ margin: 50 });
        const writeStream = fs.createWriteStream(outputPath);
        doc.pipe(writeStream);

        // Header
        doc.fontSize(18)
           .text('Attendance Report', { align: 'center' })
           .moveDown(0.5);

        doc.fontSize(12)
           .text(`Month: ${month}`, { align: 'center' })
           .moveDown(1.5);

        // Table header
        const tableTop = doc.y;
        const col1 = 50;
        const col2 = 150;
        const col3 = 300;
        const col4 = 400;
        const col5 = 500;

        doc.fontSize(10)
           .fillColor('#2c3e50')
           .text('ID', col1, tableTop)
           .text('Name', col2, tableTop)
           .text('Department', col3, tableTop)
           .text('Present', col4, tableTop)
           .text('Absent', col5, tableTop);

        // Draw line under header
        doc.moveTo(50, tableTop + 20)
           .lineTo(550, tableTop + 20)
           .stroke();

        let y = tableTop + 30;

        // Table rows
        attendanceData.forEach((record, index) => {
          if (y > 700) { // New page if needed
            doc.addPage();
            y = 50;
          }

          doc.fontSize(9)
             .fillColor('#34495e')
             .text(record.emp_id, col1, y)
             .text(record.name, col2, y)
             .text(record.dept_name || 'N/A', col3, y)
             .text(record.days_present.toString(), col4, y)
             .text(record.days_absent.toString(), col5, y);

          y += 20;
        });

        doc.end();

        writeStream.on('finish', () => {
          resolve(outputPath);
        });

        writeStream.on('error', (error) => {
          reject(error);
        });

      } catch (error) {
        reject(error);
      }
    });
  }
}

module.exports = PDFService;