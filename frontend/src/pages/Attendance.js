import React, { useState, useEffect } from 'react';
import { FaPlus } from 'react-icons/fa';
import { attendanceAPI, employeeAPI } from '../services/api';

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ emp_id: '', days_present: '', days_absent: '', month: '' });

  useEffect(() => {
    fetchAttendance();
    fetchEmployees();
  }, []);

  const fetchAttendance = async () => {
    const res = await attendanceAPI.getAll();
    setAttendance(res.data.data);
  };

  const fetchEmployees = async () => {
    const res = await employeeAPI.getAll();
    setEmployees(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await attendanceAPI.create(formData);
    alert('Attendance recorded!');
    setShowModal(false);
    fetchAttendance();
  };

  return (
    <div>
      <div className="page-header">
        <h1>Attendance</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><FaPlus /> Mark Attendance</button>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr><th>Employee</th><th>Month</th><th>Present</th><th>Absent</th></tr>
          </thead>
          <tbody>
            {attendance.map(a => (
              <tr key={a.attendance_id}>
                <td>{a.name}</td>
                <td>{a.month}</td>
                <td><span className="badge badge-success">{a.days_present}</span></td>
                <td><span className="badge badge-danger">{a.days_absent}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Mark Attendance</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Employee</label>
                <select className="form-control" value={formData.emp_id} onChange={e => setFormData({...formData, emp_id: e.target.value})} required>
                  <option value="">Select</option>
                  {employees.map(e => <option key={e.emp_id} value={e.emp_id}>{e.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Month</label>
                <input type="text" className="form-control" placeholder="January" value={formData.month} onChange={e => setFormData({...formData, month: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Days Present</label>
                <input type="number" className="form-control" value={formData.days_present} onChange={e => setFormData({...formData, days_present: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Days Absent</label>
                <input type="number" className="form-control" value={formData.days_absent} onChange={e => setFormData({...formData, days_absent: e.target.value})} required />
              </div>
              <button type="submit" className="btn btn-primary">Save</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
