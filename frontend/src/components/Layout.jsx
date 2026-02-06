import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <>
      <header>
        <div style={{ fontWeight: 'bold', fontSize: '1.25rem', color: '#2563eb' }}>
          HRMS Lite
        </div>
        <nav>
          <Link to="/" className={isActive('/')}>Dashboard</Link>
          <Link to="/employees" className={isActive('/employees')}>Employees</Link>
          <Link to="/attendance" className={isActive('/attendance')}>Attendance</Link>
        </nav>
      </header>
      <main>
        {children}
      </main>
    </>
  );
};

export default Layout;
