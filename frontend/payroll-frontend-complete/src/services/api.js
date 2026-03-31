import axios from 'axios';

const API_BASE_URL = 'http://localhost:5050/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const employeeAPI = {
  getAll: () => api.get('/employees'),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
  search: (query) => api.get(`/employees/search?q=${query}`),
};

export const departmentAPI = {
  getAll: () => api.get('/departments'),
  getWithCount: () => api.get('/departments/with-count'),
  create: (data) => api.post('/departments', data),
  update: (id, data) => api.put(`/departments/${id}`, data),
  delete: (id) => api.delete(`/departments/${id}`),
};

export const salaryAPI = {
  getAll: () => api.get('/salary'),
  getByEmployee: (empId) => api.get(`/salary/employee/${empId}`),
  createOrUpdate: (data) => api.post('/salary', data),
  getTotalCost: () => api.get('/salary/analytics/total-cost'),
};

export const attendanceAPI = {
  getAll: () => api.get('/attendance'),
  getByEmployee: (empId) => api.get(`/attendance/employee/${empId}`),
  create: (data) => api.post('/attendance', data),
  getSummary: (month) => api.get(`/attendance/summary/${month}`),
};

export const performanceAPI = {
  getAll: () => api.get('/performance'),
  getByEmployee: (empId) => api.get(`/performance/employee/${empId}`),
  create: (data) => api.post('/performance', data),
  getTopPerformers: (limit = 10) => api.get(`/performance/top-performers?limit=${limit}`),
  getSummary: () => api.get('/performance/analytics/summary'),
};

export const payrollAPI = {
  calculate: (empId, month) => api.get(`/payroll/calculate/${empId}/${month}`),
  processMonthly: (month) => api.post(`/payroll/process/${month}`),
  generatePayslip: (empId, month) => api.get(`/payroll/payslip/${empId}/${month}`),
};

export default api;
