// File: src/pages/StaffDashboard.js

import React from 'react';
import Navbar from '../components/Navbar';

const StaffDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div className="page-container">
      <Navbar />

      <div style={{ padding: '40px 32px' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 className="page-title">Staff Portal</h1>
          <p style={{ color: '#888', fontSize: '14px' }}>
            Welcome, <span style={{ color: '#FFD700' }}>{user?.fullName}</span> — Operational access
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
        }}>
          {[
            { icon: '📦', title: 'Products', desc: 'Add and update products', color: '#4db8ff' },
            { icon: '🏭', title: 'Inventory', desc: 'Update stock quantities and alerts', color: '#00cc66' },
            { icon: '🛒', title: 'Orders', desc: 'Process customer orders', color: '#FFD700' },
            { icon: '📊', title: 'Reports', desc: 'View basic inventory reports', color: '#b84dff' },
          ].map((item, i) => (
            <div
              key={i}
              className="card"
              style={{ cursor: 'pointer', transition: 'all 0.2s' }}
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
              }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#666' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
