// File: src/pages/CustomerDashboard.js

import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const CustomerDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div className="page-container">
      <Navbar />

      <div style={{ padding: '40px 32px' }}>
        {/* Welcome Section */}
        <div style={{ marginBottom: '40px' }}>
          <h1 className="page-title">Welcome Back!</h1>
          <p style={{ fontSize: '16px', color: '#aaa', marginTop: '8px' }}>
            Hello, <span style={{ color: '#FFD700', fontWeight: 600 }}>{user?.fullName}</span> 👋
            &nbsp;— You're logged in as a Customer.
          </p>
        </div>

        {/* Quick Access Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginBottom: '32px'
        }}>
          {[
            { icon: '🛒', title: 'Browse Products', desc: 'View all available hardware products', link: '#' },
            { icon: '📦', title: 'My Orders', desc: 'Track and view your order history', link: '#' },
            { icon: '👤', title: 'My Profile', desc: 'View and update your profile info', link: '/profile' },
            { icon: '🔔', title: 'Announcements', desc: 'See latest offers and notices', link: '#' },
          ].map((item, i) => (
            <Link key={i} to={item.link} style={{ textDecoration: 'none' }}>
              <div
                className="card"
                style={{
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  borderColor: '#2a2a2a',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#FFD700';
                  e.currentTarget.style.boxShadow = '0 0 15px rgba(255,215,0,0.1)';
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
                  color: '#FFD700',
                  marginBottom: '6px',
                  letterSpacing: '0.5px',
                }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '13px', color: '#777' }}>{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Info Notice */}
        <div className="card" style={{
          borderLeft: '3px solid #FFD700',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          padding: '16px 20px',
        }}>
          <span style={{ fontSize: '20px' }}>ℹ️</span>
          <div>
            <p style={{ fontSize: '13px', color: '#aaa' }}>
              You're signed in as a <strong style={{ color: '#FFD700' }}>Customer</strong>.
              Browse our hardware catalog, place orders, and track deliveries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
