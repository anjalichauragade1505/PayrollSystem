import React, { useState } from 'react';
import { FaFileDownload, FaCalculator } from 'react-icons/fa';
import { payrollAPI } from '../services/api';

const Payroll = () => {
  const [empId, setEmpId] = useState('');
  const [month, setMonth] = useState('');
  const [payrollData, setPayrollData] = useState(null);
  const [loading, setLoading] = useState(false);

  const calculatePayroll = async () => {
    if (!empId || !month) {
      alert('Please enter Employee ID and Month');
      return;
    }
    
    setLoading(true);
    try {
      const res = await payrollAPI.calculate(empId, month);
      setPayrollData(res.data.data);
    } catch (error) {
      alert('Error calculating payroll: ' + (error.response?.data?.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const generatePayslip = async () => {
    if (!empId || !month) {
      alert('Please enter Employee ID and Month');
      return;
    }

    try {
      const res = await payrollAPI.generatePayslip(empId, month);
      const downloadUrl = `http://localhost:5050${res.data.data.download_url}`;
      window.open(downloadUrl, '_blank');
      alert('Payslip generated! Opening in new tab...');
    } catch (error) {
      alert('Error generating payslip: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  const processMonthly = async () => {
    const monthInput = prompt('Enter month to process payroll for:');
    if (!monthInput) return;

    try {
      const res = await payrollAPI.processMonthly(monthInput);
      alert(`Processed payroll for ${res.data.data.processed} employees!`);
    } catch (error) {
      alert('Error processing monthly payroll');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Payroll Processing</h1>
        <button className="btn btn-success" onClick={processMonthly}>
          Process Monthly Payroll
        </button>
      </div>

      <div className="card">
        <h3>Calculate Employee Payroll</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto auto', gap: '10px', marginTop: '20px' }}>
          <input
            type="number"
            className="form-control"
            placeholder="Employee ID"
            value={empId}
            onChange={(e) => setEmpId(e.target.value)}
          />
          <input
            type="text"
            className="form-control"
            placeholder="Month (e.g., June)"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
          <button className="btn btn-primary" onClick={calculatePayroll} disabled={loading}>
            <FaCalculator /> Calculate
          </button>
          <button className="btn btn-success" onClick={generatePayslip}>
            <FaFileDownload /> Generate PDF
          </button>
        </div>
      </div>

      {payrollData && (
        <div className="card">
          <h3>Payroll Details - Employee ID: {payrollData.emp_id}</h3>
          <div style={{ marginTop: '20px' }}>
            <table>
              <tbody>
                <tr><td><strong>Month:</strong></td><td>{payrollData.month}</td></tr>
                <tr><td><strong>Basic Salary:</strong></td><td>₹{payrollData.basic_salary}</td></tr>
                <tr><td><strong>Bonus:</strong></td><td>₹{payrollData.bonus}</td></tr>
                <tr><td><strong>Days Present:</strong></td><td>{payrollData.days_present}/{payrollData.total_working_days}</td></tr>
                <tr><td><strong>Gross Salary:</strong></td><td>₹{payrollData.gross_salary}</td></tr>
                <tr style={{backgroundColor: '#fadbd8'}}><td><strong>Total Deductions:</strong></td><td>₹{payrollData.deductions.total}</td></tr>
                <tr style={{backgroundColor: '#d5f4e6', fontSize: '18px'}}><td><strong>NET SALARY:</strong></td><td><strong>₹{payrollData.net_salary}</strong></td></tr>
              </tbody>
            </table>

            <h4 style={{marginTop: '20px'}}>Deduction Breakdown:</h4>
            <table>
              <tbody>
                <tr><td>Absent Deduction:</td><td>₹{payrollData.deductions.absent_deduction}</td></tr>
                <tr><td>Provident Fund (12%):</td><td>₹{payrollData.deductions.provident_fund}</td></tr>
                <tr><td>Professional Tax:</td><td>₹{payrollData.deductions.professional_tax}</td></tr>
                <tr><td>Income Tax:</td><td>₹{payrollData.deductions.income_tax}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payroll;
