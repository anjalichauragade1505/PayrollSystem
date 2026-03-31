import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaUsers, 
  FaBuilding, 
  FaMoneyBillWave, 
  FaCalendarCheck, 
  FaStar, 
  FaFileInvoiceDollar 
} from 'react-icons/fa';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: <FaHome />, label: 'Dashboard' },
    { path: '/employees', icon: <FaUsers />, label: 'Employees' },
    { path: '/departments', icon: <FaBuilding />, label: 'Departments' },
    { path: '/salary', icon: <FaMoneyBillWave />, label: 'Salary' },
    { path: '/attendance', icon: <FaCalendarCheck />, label: 'Attendance' },
    { path: '/performance', icon: <FaStar />, label: 'Performance' },
    { path: '/payroll', icon: <FaFileInvoiceDollar />, label: 'Payroll' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Payroll System</h2>
        <p>Management Dashboard</p>
      </div>
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link 
              to={item.path} 
              className={location.pathname === item.path ? 'active' : ''}
            >
              {item.icon}
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
