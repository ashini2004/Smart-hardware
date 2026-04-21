// File: src/components/Navbar.js

import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'ADMIN') return '/admin-dashboard';
    if (user.role === 'STAFF') return '/staff-dashboard';
    return '/customer-dashboard';
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div>
          <div className="navbar-logo">⚙ ATHUKORALA TRADERS</div>
          <div className="navbar-subtitle">Smart Hardware Inventory</div>
        </div>
      </div>

      <div className="navbar-user">
        {user && (
          <>
            <Link to={getDashboardLink()} style={{ color: '#ccc', textDecoration: 'none', fontSize: '13px' }}>
              Dashboard
            </Link>
            <Link to="/profile" style={{ color: '#ccc', textDecoration: 'none', fontSize: '13px' }}>
              Profile
            </Link>
            {user.role === 'ADMIN' && (
              <Link to="/manage-users" style={{ color: '#ccc', textDecoration: 'none', fontSize: '13px' }}>
                Manage Users
              </Link>
            )}
            <span style={{ color: '#444' }}>|</span>
            <span style={{ fontSize: '14px', color: '#ccc' }}>👤 {user.fullName}</span>
            <span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span>
            <button
              onClick={handleLogout}
              className="btn-outline"
              style={{ padding: '6px 16px', fontSize: '12px' }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
