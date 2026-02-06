import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    employee_id: '',
    full_name: '',
    email: '',
    department: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await api.get('/employees');
      setEmployees(response.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch employees.");
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/employees', formData);
      setFormData({ employee_id: '', full_name: '', email: '', department: '' });
      fetchEmployees(); // Refresh list
      setError(null);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to add employee.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (employee_id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await api.delete(`/employees/${employee_id}`);
      fetchEmployees();
    } catch (err) {
      alert("Failed to delete employee.");
    }
  };

  if (loading) return <div>Loading employees...</div>;

  return (
    <div>
      <h1>Employees</h1>

      {/* Add Employee Form */}
      <div className="card">
        <h2>Add Employee</h2>
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end' }}>
          <div>
            <label style={{display: 'block', marginBottom: '0.25rem'}}>Employee ID</label>
            <input 
              name="employee_id" 
              value={formData.employee_id} 
              onChange={handleInputChange} 
              placeholder="e.g. EMP001" 
              required 
              style={{width: '90%'}}
            />
          </div>
          <div>
            <label style={{display: 'block', marginBottom: '0.25rem'}}>Full Name</label>
            <input 
              name="full_name" 
              value={formData.full_name} 
              onChange={handleInputChange} 
              placeholder="John Doe" 
              required 
              style={{width: '90%'}}
            />
          </div>
          <div>
            <label style={{display: 'block', marginBottom: '0.25rem'}}>Email</label>
            <input 
              name="email" 
              type="email"
              value={formData.email} 
              onChange={handleInputChange} 
              placeholder="john@example.com" 
              required 
              style={{width: '90%'}}
            />
          </div>
          <div>
            <label style={{display: 'block', marginBottom: '0.25rem'}}>Department</label>
            <input 
              name="department" 
              value={formData.department} 
              onChange={handleInputChange} 
              placeholder="HR" 
              required 
              style={{width: '90%'}}
            />
          </div>
          <div>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Adding...' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>

      {/* Employee List */}
      <div className="card" style={{overflowX: 'auto'}}>
        <h2>Employee List</h2>
        {employees.length === 0 ? (
          <p>No employees found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.employee_id}>
                  <td>{emp.employee_id}</td>
                  <td>{emp.full_name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>
                    <button 
                      className="btn-danger" 
                      onClick={() => handleDelete(emp.employee_id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Employees;
