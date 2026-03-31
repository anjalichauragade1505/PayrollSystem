import React, { useState, useEffect } from 'react';
import { FaPlus, FaStar } from 'react-icons/fa';
import { performanceAPI, employeeAPI } from '../services/api';

const Performance = () => {
  const [performance, setPerformance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ emp_id: '', rating: '', review_month: '' });

  useEffect(() => {
    fetchPerformance();
    fetchEmployees();
  }, []);

  const fetchPerformance = async () => {
    const res = await performanceAPI.getAll();
    setPerformance(res.data.data);
  };

  const fetchEmployees = async () => {
    const res = await employeeAPI.getAll();
    setEmployees(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await performanceAPI.create(formData);
    alert('Performance review added!');
    setShowModal(false);
    fetchPerformance();
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(rating);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Performance Reviews</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><FaPlus /> Add Review</button>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr><th>Employee</th><th>Department</th><th>Rating</th><th>Month</th></tr>
          </thead>
          <tbody>
            {performance.map(p => (
              <tr key={p.perf_id}>
                <td>{p.name}</td>
                <td>{p.dept_name}</td>
                <td><span className="badge badge-success">{renderStars(p.rating)}</span></td>
                <td>{p.review_month}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Add Performance Review</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Employee</label>
                <select className="form-control" value={formData.emp_id} onChange={e => setFormData({...formData, emp_id: e.target.value})} required>
                  <option value="">Select</option>
                  {employees.map(e => <option key={e.emp_id} value={e.emp_id}>{e.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Rating (1-5)</label>
                <input type="number" min="1" max="5" className="form-control" value={formData.rating} onChange={e => setFormData({...formData, rating: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Review Month</label>
                <input type="text" className="form-control" placeholder="January" value={formData.review_month} onChange={e => setFormData({...formData, review_month: e.target.value})} required />
              </div>
              <button type="submit" className="btn btn-primary">Save</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Performance;
