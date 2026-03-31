import axios from 'axios';

// Base API URL - Update this to match your backend port
const API_BASE_URL = 'http://localhost:5050/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Employee APIs
export const employeeAPI = {
  getAll: () => api.get('/employees'),
  getById: (id) => api.get(`/employees/${id}`),
  getFullDetails: (id) => api.get(`/employees/${id}/details`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
  search: (query) => api.get(`/employees/search?q=${query}`),
};

// Department APIs
export const departmentAPI = {
  getAll: () => api.get('/departments'),
  getWithCount: () => api.get('/departments/with-count'),
  getById: (id) => api.get(`/departments/${id}`),
  create: (data) => api.post('/departments', data),
  update: (id, data) => api.put(`/departments/${id}`, data),
  delete: (id) => api.delete(`/departments/${id}`),
};

// Salary APIs
export const salaryAPI = {
  getAll: () => api.get('/salary'),
  getByEmployee: (empId) => api.get(`/salary/employee/${empId}`),
  createOrUpdate: (data) => api.post('/salary', data),
  delete: (empId) => api.delete(`/salary/employee/${empId}`),
  getByDepartment: () => api.get('/salary/analytics/by-department'),
  getTotalCost: () => api.get('/salary/analytics/total-cost'),
};

// Attendance APIs
export const attendanceAPI = {
  getAll: () => api.get('/attendance'),
  getByEmployee: (empId) => api.get(`/attendance/employee/${empId}`),
  create: (data) => api.post('/attendance', data),
  update: (id, data) => api.put(`/attendance/${id}`, data),
  delete: (id) => api.delete(`/attendance/${id}`),
  getSummary: (month) => api.get(`/attendance/summary/${month}`),
  getLowAttendance: (threshold = 20) => api.get(`/attendance/low-attendance?threshold=${threshold}`),
};

// Performance APIs
export const performanceAPI = {
  getAll: () => api.get('/performance'),
  getByEmployee: (empId) => api.get(`/performance/employee/${empId}`),
  create: (data) => api.post('/performance', data),
  update: (id, data) => api.put(`/performance/${id}`, data),
  delete: (id) => api.delete(`/performance/${id}`),
  getByDepartment: () => api.get('/performance/analytics/by-department'),
  getTopPerformers: (limit = 10) => api.get(`/performance/top-performers?limit=${limit}`),
  getSummary: () => api.get('/performance/analytics/summary'),
};

// Payroll APIs
export const payrollAPI = {
  calculate: (empId, month) => api.get(`/payroll/calculate/${empId}/${month}`),
  processMonthly: (month) => api.post(`/payroll/process/${month}`),
  getSummary: (month) => api.get(`/payroll/summary/${month}`),
  generatePayslip: (empId, month) => api.get(`/payroll/payslip/${empId}/${month}`),
  generateBulk: (month) => api.post(`/payroll/payslips/bulk/${month}`),
  calculateOvertime: (data) => api.post('/payroll/calculate/overtime', data),
  calculateBonus: (data) => api.post('/payroll/calculate/bonus', data),
};

export default api;
