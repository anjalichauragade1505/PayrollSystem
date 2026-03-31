import React, { useState, useEffect } from 'react';
import { FaPlus } from 'react-icons/fa';
import { salaryAPI, employeeAPI } from '../services/api';

const Salary = () => {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ emp_id: '', basic_salary: '', bonus: '' });

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
  }, []);

  const fetchSalaries = async () => {
    const res = await salaryAPI.getAll();
    setSalaries(res.data.data);
  };

  const fetchEmployees = async () => {
    const res = await employeeAPI.getAll();
    setEmployees(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await salaryAPI.createOrUpdate(formData);
    alert('Salary saved!');
    setShowModal(false);
    fetchSalaries();
  };

  return (
    <div>
      <div className="page-header">
        <h1>Salary Management</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><FaPlus /> Add Salary</button>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr><th>Employee</th><th>Basic Salary</th><th>Bonus</th><th>Total</th></tr>
          </thead>
          <tbody>
            {salaries.map(s => (
              <tr key={s.salary_id}>
                <td>{s.name}</td>
                <td>₹{s.basic_salary}</td>
                <td>₹{s.bonus}</td>
                <td><strong>₹{s.total_salary}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Add/Update Salary</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Employee</label>
                <select className="form-control" value={formData.emp_id} onChange={e => setFormData({...formData, emp_id: e.target.value})} required>
                  <option value="">Select</option>
                  {employees.map(e => <option key={e.emp_id} value={e.emp_id}>{e.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Basic Salary</label>
                <input type="number" className="form-control" value={formData.basic_salary} onChange={e => setFormData({...formData, basic_salary: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Bonus</label>
                <input type="number" className="form-control" value={formData.bonus} onChange={e => setFormData({...formData, bonus: e.target.value})} />
              </div>
              <button type="submit" className="btn btn-primary">Save</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Salary;
