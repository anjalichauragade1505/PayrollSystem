import React, { useState, useEffect } from 'react';
import { FaUsers, FaMoneyBillWave, FaChartLine, FaStar } from 'react-icons/fa';
import { employeeAPI, salaryAPI, performanceAPI, attendanceAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalSalary: 0,
    avgRating: 0,
    avgAttendance: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [topPerformers, setTopPerformers] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch employees
      const employeesRes = await employeeAPI.getAll();
      const employees = employeesRes.data.data;

      // Fetch salary data
      const salaryRes = await salaryAPI.getTotalCost();
      const totalCost = salaryRes.data.data.total_cost || 0;

      // Fetch performance summary
      const perfRes = await performanceAPI.getSummary();
      const avgRating = perfRes.data.data.avg_rating || 0;

      // Fetch top performers
      const topPerfRes = await performanceAPI.getTopPerformers(5);
      const topPerf = topPerfRes.data.data || [];

      // Get current month for attendance
      const currentMonth = new Date().toLocaleString('default', { month: 'long' });
      
      let avgAttendance = 0;
      try {
        const attendanceRes = await attendanceAPI.getSummary(currentMonth);
        avgAttendance = attendanceRes.data.data.avg_present || 0;
      } catch (err) {
        console.log('No attendance data for current month');
      }

      setStats({
        totalEmployees: employees.length,
        totalSalary: totalCost,
        avgRating: parseFloat(avgRating).toFixed(1),
        avgAttendance: parseFloat(avgAttendance).toFixed(1),
      });

      setRecentEmployees(employees.slice(0, 5));
      setTopPerformers(topPerf);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p style={{ color: '#7f8c8d', marginTop: '5px' }}>
          Welcome to Payroll Management System
        </p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon blue">
              <FaUsers />
            </div>
          </div>
          <div className="stat-card-value">{stats.totalEmployees}</div>
          <div className="stat-card-label">Total Employees</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon green">
              <FaMoneyBillWave />
            </div>
          </div>
          <div className="stat-card-value">₹{(stats.totalSalary / 1000).toFixed(0)}K</div>
          <div className="stat-card-label">Total Payroll</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon orange">
              <FaChartLine />
            </div>
          </div>
          <div className="stat-card-value">{stats.avgAttendance}</div>
          <div className="stat-card-label">Avg Attendance (Days)</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon purple">
              <FaStar />
            </div>
          </div>
          <div className="stat-card-value">{stats.avgRating}</div>
          <div className="stat-card-label">Avg Performance Rating</div>
        </div>
      </div>

      {/* Recent Employees and Top Performers */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Recent Employees */}
        <div className="card">
          <div className="card-header">
            <h3>Recent Employees</h3>
          </div>
          <div className="card-body">
            {recentEmployees.length === 0 ? (
              <p style={{ color: '#7f8c8d', textAlign: 'center', padding: '20px' }}>
                No employees found
              </p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                  </tr>
                </thead>
                <tbody>
                  {recentEmployees.map((emp) => (
                    <tr key={emp.emp_id}>
                      <td>{emp.name}</td>
                      <td>{emp.email}</td>
                      <td>
                        <span className="badge badge-info">
                          {emp.dept_name || 'N/A'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Top Performers */}
        <div className="card">
          <div className="card-header">
            <h3>Top Performers</h3>
          </div>
          <div className="card-body">
            {topPerformers.length === 0 ? (
              <p style={{ color: '#7f8c8d', textAlign: 'center', padding: '20px' }}>
                No performance data available
              </p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Rating</th>
                    <th>Month</th>
                  </tr>
                </thead>
                <tbody>
                  {topPerformers.map((perf) => (
                    <tr key={perf.perf_id}>
                      <td>{perf.name}</td>
                      <td>
                        <span className="badge badge-success">
                          {perf.rating} ⭐
                        </span>
                      </td>
                      <td>{perf.review_month}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
