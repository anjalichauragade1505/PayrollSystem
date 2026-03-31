import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { departmentAPI } from '../services/api';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ dept_id: '', dept_name: '' });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    const res = await departmentAPI.getWithCount();
    setDepartments(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) await departmentAPI.update(formData.dept_id, { dept_name: formData.dept_name });
      else await departmentAPI.create({ dept_name: formData.dept_name });
      alert('Success!');
      setShowModal(false);
      fetchDepartments();
    } catch (err) {
      alert('Error!');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete?')) {
      await departmentAPI.delete(id);
      fetchDepartments();
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Departments</h1>
        <button className="btn btn-primary" onClick={() => { setFormData({ dept_id: '', dept_name: '' }); setEditMode(false); setShowModal(true); }}>
          <FaPlus /> Add Department
        </button>
      </div>
      <div className="card">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Employees</th><th>Actions</th></tr></thead>
          <tbody>
            {departments.map(d => (
              <tr key={d.dept_id}>
                <td>{d.dept_id}</td>
                <td>{d.dept_name}</td>
                <td><span className="badge badge-info">{d.employee_count}</span></td>
                <td>
                  <button className="icon-btn edit" onClick={() => { setFormData(d); setEditMode(true); setShowModal(true); }}><FaEdit /></button>
                  <button className="icon-btn delete" onClick={() => handleDelete(d.dept_id)}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{editMode ? 'Edit' : 'Add'} Department</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Department Name *</label>
                <input type="text" className="form-control" value={formData.dept_name} onChange={e => setFormData({...formData, dept_name: e.target.value})} required />
              </div>
              <button type="submit" className="btn btn-primary">{editMode ? 'Update' : 'Create'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Departments;
