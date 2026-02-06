import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [filterDate, setFilterDate] = useState('');
  
  // Mark Attendance Form
  const [markData, setMarkData] = useState({
    employee_id: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present'
  });
  const [summary, setSummary] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchEmployees();
    // Initially fetch nothing or all? But endpoint requires employee_id
    // Let's rely on filter or selection
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await api.get('/employees');
      setEmployees(response.data);
    } catch (err) {
      console.error("Failed to load employees");
    }
  };

  const fetchAttendance = async (employeeId, dateFilter) => {
    if (!employeeId) return;
    try {
      // 1. Fetch Records
      let url = `/attendance/${employeeId}`;
      if (dateFilter) {
        url += `?date=${dateFilter}`;
      }
      const response = await api.get(url);
      setAttendance(response.data);

      // 2. Fetch Summary (Total Present) if we haven't filtered by date, 
      // or just always fetch it to show general stats
      const summaryRes = await api.get(`/attendance-summary/${employeeId}`);
      setSummary(summaryRes.data);

    } catch (err) {
      console.error("Failed to load attendance data", err);
    }
  };

  // Fetch when filters change
  useEffect(() => {
    if (selectedEmployee) {
      fetchAttendance(selectedEmployee, filterDate);
    }
  }, [selectedEmployee, filterDate]);

  const handleMarkChange = (e) => {
    setMarkData({ ...markData, [e.target.name]: e.target.value });
  };

  const handleMarkSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      await api.post('/attendance', markData);
      setMessage({ type: 'success', text: 'Attendance marked successfully!' });
      // Refresh list if viewing that employee
      if (selectedEmployee === markData.employee_id) {
        fetchAttendance(selectedEmployee, filterDate);
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.detail || "Failed to mark attendance." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Attendance Management</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Mark Attendance Section */}
        <div className="card">
          <h2>Mark Attendance</h2>
          {message.text && (
            <div style={{ color: message.type === 'error' ? 'red' : 'green', marginBottom: '1rem' }}>
              {message.text}
            </div>
          )}
          <form onSubmit={handleMarkSubmit}>
            <div style={{marginBottom: '1rem'}}>
              <label style={{display: 'block', marginBottom: '0.5rem'}}>Employee</label>
              <select 
                name="employee_id" 
                value={markData.employee_id} 
                onChange={handleMarkChange} 
                required
                style={{width: '100%'}}
              >
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp.employee_id} value={emp.employee_id}>
                    {emp.full_name} ({emp.employee_id})
                  </option>
                ))}
              </select>
            </div>
            <div style={{marginBottom: '1rem'}}>
              <label style={{display: 'block', marginBottom: '0.5rem'}}>Date</label>
              <input 
                type="date" 
                name="date" 
                value={markData.date} 
                onChange={handleMarkChange} 
                required
                style={{width: '95%'}}
              />
            </div>
            <div style={{marginBottom: '1rem'}}>
              <label style={{display: 'block', marginBottom: '0.5rem'}}>Status</label>
              <select 
                name="status" 
                value={markData.status} 
                onChange={handleMarkChange} 
                required
                style={{width: '100%'}}
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
            <button type="submit" className="btn-primary" disabled={submitting} style={{width: '100%'}}>
              {submitting ? 'Saving...' : 'Mark Attendance'}
            </button>
          </form>
        </div>

        {/* View Attendance Section */}
        <div className="card">
          <h2>View Attendance</h2>
          <div style={{display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap'}}>
            <select 
              value={selectedEmployee} 
              onChange={(e) => setSelectedEmployee(e.target.value)}
              style={{flex: 1}}
            >
              <option value="">Select Employee to View</option>
              {employees.map(emp => (
                <option key={emp.employee_id} value={emp.employee_id}>
                  {emp.full_name}
                </option>
              ))}
            </select>
            <input 
              type="date" 
              value={filterDate} 
              onChange={(e) => setFilterDate(e.target.value)}
              placeholder="Filter by Date"
            />
          </div>

          {!selectedEmployee ? (
            <p style={{color: '#6b7280', textAlign: 'center', marginTop: '2rem'}}>
              Select an employee to view attendance history.
            </p>
          ) : (
            <>
              {summary && (
                <div style={{
                  marginBottom: '1rem', 
                  padding: '1rem', 
                  backgroundColor: '#eff6ff', 
                  border: '1px solid #bfdbfe', 
                  borderRadius: '8px'
                }}>
                  <strong style={{color: '#1e3a8a'}}>Total Present Days: </strong>
                  <span style={{
                    fontSize: '1.25rem', 
                    fontWeight: 'bold', 
                    color: '#2563eb', 
                    marginLeft: '0.5rem',
                    marginRight: '2rem'
                  }}>
                    {summary.present_days}
                  </span>

                  <strong style={{color: '#7f1d1d'}}>Total Absent Days: </strong>
                  <span style={{
                    fontSize: '1.25rem', 
                    fontWeight: 'bold', 
                    color: '#dc2626', 
                    marginLeft: '0.5rem'
                  }}>
                    {summary.absent_days}
                  </span>
                </div>
              )}

              {attendance.length === 0 ? (
                <p>No attendance records found.</p>
              ) : (
            <table style={{width: '100%'}}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((record) => (
                  <tr key={record.id}>
                    <td>{record.date}</td>
                    <td>
                      <span style={{
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '9999px',
                        fontSize: '0.875rem',
                        backgroundColor: record.status === 'Present' ? '#d1fae5' : '#fee2e2',
                        color: record.status === 'Present' ? '#065f46' : '#991b1b',
                        fontWeight: '600'
                      }}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          </>
        )}
        </div>
      </div>
    </div>
  );
};

export default Attendance;
