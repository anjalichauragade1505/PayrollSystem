import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { employeeAPI, departmentAPI } from '../services/api';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ emp_id: '', name: '', email: '', phone: '', dept_id: '', hire_date: '' });

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchEmployees = async () => {
    const res = await employeeAPI.getAll();
    setEmployees(res.data.data);
  };

  const fetchDepartments = async () => {
    const res = await departmentAPI.getAll();
    setDepartments(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) await employeeAPI.update(formData.emp_id, formData);
      else await employeeAPI.create(formData);
      alert('Success!');
      setShowModal(false);
      fetchEmployees();
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || 'Failed'));
    }
  };

  const handleEdit = (emp) => {
    setFormData({ ...emp, hire_date: emp.hire_date?.split('T')[0] });
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete?')) {
      await employeeAPI.delete(id);
      fetchEmployees();
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Employees</h1>
        <button className="btn btn-primary" onClick={() => { setFormData({ emp_id: '', name: '', email: '', phone: '', dept_id: '', hire_date: '' }); setEditMode(false); setShowModal(true); }}>
          <FaPlus /> Add Employee
        </button>
      </div>
      <div className="card">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Department</th><th>Actions</th></tr></thead>
          <tbody>
            {employees.map(e => (
              <tr key={e.emp_id}>
                <td>{e.emp_id}</td>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.phone}</td>
                <td><span className="badge badge-info">{e.dept_name||'N/A'}</span></td>
                <td>
                  <button className="icon-btn edit" onClick={() => handleEdit(e)}><FaEdit /></button>
                  <button className="icon-btn delete" onClick={() => handleDelete(e.emp_id)}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editMode ? 'Edit' : 'Add'} Employee</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input type="text" className="form-control" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" className="form-control" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" className="form-control" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Department *</label>
                <select className="form-control" value={formData.dept_id} onChange={e => setFormData({...formData, dept_id: e.target.value})} required>
                  <option value="">Select</option>
                  {departments.map(d => <option key={d.dept_id} value={d.dept_id}>{d.dept_name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Hire Date *</label>
                <input type="date" className="form-control" value={formData.hire_date} onChange={e => setFormData({...formData, hire_date: e.target.value})} required />
              </div>
              <button type="submit" className="btn btn-primary">{editMode ? 'Update' : 'Create'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
