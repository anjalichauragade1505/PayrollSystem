import React, { useState, useEffect } from 'react';
import { FaUsers, FaMoneyBillWave, FaChartLine, FaStar } from 'react-icons/fa';
import { employeeAPI, salaryAPI, performanceAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalEmployees: 0, totalSalary: 0, avgRating: 0, avgAttendance: 22 });
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const empRes = await employeeAPI.getAll();
      const salRes = await salaryAPI.getTotalCost();
      const perfRes = await performanceAPI.getSummary();
      
      setStats({
        totalEmployees: empRes.data.data.length,
        totalSalary: salRes.data.data.total_cost || 0,
        avgRating: parseFloat(perfRes.data.data.avg_rating || 0).toFixed(1),
        avgAttendance: 22
      });
      setEmployees(empRes.data.data.slice(0, 5));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon blue"><FaUsers /></div>
          <div className="stat-card-value">{stats.totalEmployees}</div>
          <div className="stat-card-label">Total Employees</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon green"><FaMoneyBillWave /></div>
          <div className="stat-card-value">₹{(stats.totalSalary/1000).toFixed(0)}K</div>
          <div className="stat-card-label">Total Payroll</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon orange"><FaChartLine /></div>
          <div className="stat-card-value">{stats.avgAttendance}</div>
          <div className="stat-card-label">Avg Attendance</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon purple"><FaStar /></div>
          <div className="stat-card-value">{stats.avgRating}</div>
          <div className="stat-card-label">Avg Performance</div>
        </div>
      </div>
      <div className="card">
        <h3>Recent Employees</h3>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Department</th></tr></thead>
          <tbody>
            {employees.map(e => <tr key={e.emp_id}><td>{e.name}</td><td>{e.email}</td><td><span className="badge badge-info">{e.dept_name||'N/A'}</span></td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
