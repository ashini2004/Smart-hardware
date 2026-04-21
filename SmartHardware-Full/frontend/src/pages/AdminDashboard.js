// File: src/pages/AdminDashboard.js

import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  const adminCards = [
    { icon: '👥', title: 'Manage Users', desc: 'Create, edit, delete all users', link: '/manage-users', color: '#FFD700' },
    { icon: '📦', title: 'Products', desc: 'Manage product catalog', link: '#', color: '#4db8ff' },
    { icon: '🏭', title: 'Inventory', desc: 'Stock levels and alerts', link: '#', color: '#00cc66' },
    { icon: '🏷️', title: 'Discounts', desc: 'Promotions & discount management', link: '#', color: '#ff8c00' },
    { icon: '🛒', title: 'Orders', desc: 'View and manage all orders', link: '#', color: '#ff4db8' },
    { icon: '📊', title: 'Reports', desc: 'Sales & inventory reports', link: '#', color: '#b84dff' },
  ];

  return (
    <div className="page-container">
      <Navbar />

      <div style={{ padding: '40px 32px' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 className="page-title">Admin Dashboard</h1>
          <p style={{ color: '#888', fontSize: '14px' }}>
            Welcome, <span style={{ color: '#FFD700' }}>{user?.fullName}</span> — Full system access
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
        }}>
          {adminCards.map((item, i) => (
            <Link key={i} to={item.link} style={{ textDecoration: 'none' }}>
              <div
                className="card"
                style={{ cursor: 'pointer', transition: 'all 0.2s', height: '100%' }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = item.color;
                  e.currentTarget.style.boxShadow = `0 0 15px ${item.color}22`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#2a2a2a';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{item.icon}</div>
                <h3 style={{
                  fontFamily: 'Rajdhani, sans-serif',
                  fontWeight: 700,
                  fontSize: '16px',
                  color: item.color,
                  marginBottom: '6px',
                  letterSpacing: '0.5px',
                }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '13px', color: '#666' }}>{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
