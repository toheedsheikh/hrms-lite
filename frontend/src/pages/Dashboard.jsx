import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    presentToday: 0,
    absentToday: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/dashboard');
      setStats(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch dashboard stats", err);
      setError("Failed to load dashboard data. Ensure backend is running.");
      setLoading(false);
    }
  };

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="card stat-card">
          <span className="stat-value">{stats.totalEmployees}</span>
          <span className="stat-label">Total Employees</span>
        </div>
        <div className="card stat-card">
          <span className="stat-value" style={{ color: '#10b981' }}>{stats.presentToday}</span>
          <span className="stat-label">Present Today</span>
        </div>
        <div className="card stat-card">
          <span className="stat-value" style={{ color: '#ef4444' }}>{stats.absentToday}</span>
          <span className="stat-label">Absent Today</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
