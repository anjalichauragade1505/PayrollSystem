import React, { useState } from 'react';
import { FaFileDownload, FaCalculator } from 'react-icons/fa';
import { payrollAPI } from '../services/api';

const Payroll = () => {
  const [empId, setEmpId] = useState('');
  const [month, setMonth] = useState('');
  const [payrollData, setPayrollData] = useState(null);

  const calculatePayroll = async () => {
    if (!empId || !month) return alert('Enter Employee ID and Month');
    try {
      const res = await payrollAPI.calculate(empId, month);
      setPayrollData(res.data.data);
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || 'Failed'));
    }
  };

  const generatePayslip = async () => {
    if (!empId || !month) return alert('Enter Employee ID and Month');
    try {
      const res = await payrollAPI.generatePayslip(empId, month);
      const url = `http://localhost:5050${res.data.data.download_url}`;
      window.open(url, '_blank');
    } catch (err) {
      alert('Error generating payslip');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Payroll</h1>
      </div>
      <div className="card">
        <h3>Calculate Payroll</h3>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr auto auto',gap:'10px',marginTop:'20px'}}>
          <input type="number" className="form-control" placeholder="Employee ID" value={empId} onChange={e=>setEmpId(e.target.value)} />
          <input type="text" className="form-control" placeholder="Month (e.g., June)" value={month} onChange={e=>setMonth(e.target.value)} />
          <button className="btn btn-primary" onClick={calculatePayroll}><FaCalculator /> Calculate</button>
          <button className="btn btn-success" onClick={generatePayslip}><FaFileDownload /> Generate PDF</button>
        </div>
      </div>
      {payrollData && (
        <div className="card">
          <h3>Payroll Details - Employee ID: {payrollData.emp_id}</h3>
          <table style={{marginTop:'20px'}}>
            <tbody>
              <tr><td><strong>Month:</strong></td><td>{payrollData.month}</td></tr>
              <tr><td><strong>Basic Salary:</strong></td><td>₹{payrollData.basic_salary}</td></tr>
              <tr><td><strong>Bonus:</strong></td><td>₹{payrollData.bonus}</td></tr>
              <tr><td><strong>Days Present:</strong></td><td>{payrollData.days_present}/{payrollData.total_working_days}</td></tr>
              <tr><td><strong>Gross Salary:</strong></td><td>₹{payrollData.gross_salary}</td></tr>
              <tr style={{background:'#fadbd8'}}><td><strong>Total Deductions:</strong></td><td>₹{payrollData.deductions.total}</td></tr>
              <tr style={{background:'#d5f4e6',fontSize:'18px'}}><td><strong>NET SALARY:</strong></td><td><strong>₹{payrollData.net_salary}</strong></td></tr>
            </tbody>
          </table>
          <h4 style={{marginTop:'20px'}}>Deductions:</h4>
          <table>
            <tbody>
              <tr><td>Absent:</td><td>₹{payrollData.deductions.absent_deduction}</td></tr>
              <tr><td>PF (12%):</td><td>₹{payrollData.deductions.provident_fund}</td></tr>
              <tr><td>Professional Tax:</td><td>₹{payrollData.deductions.professional_tax}</td></tr>
              <tr><td>Income Tax:</td><td>₹{payrollData.deductions.income_tax}</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Payroll;
