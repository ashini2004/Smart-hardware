// File: src/pages/LoginPage.js

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();

  const [loginType, setLoginType] = useState('CUSTOMER'); // 'CUSTOMER' or 'STAFF_ADMIN'
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email: formData.email,
        password: formData.password,
      });

      const data = response.data;
      const userRole = data.role;

      // If user clicked "Customer Login" but role is ADMIN/STAFF — block
      if (loginType === 'CUSTOMER' && (userRole === 'ADMIN' || userRole === 'STAFF')) {
        setError('Please use Staff/Admin login for this account.');
        setLoading(false);
        return;
      }

      // If user clicked "Staff/Admin Login" but role is CUSTOMER — block
      if (loginType === 'STAFF_ADMIN' && userRole === 'CUSTOMER') {
        setError('Please use Customer login for this account.');
        setLoading(false);
        return;
      }

      // Save token and user info
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({
        userId: data.userId,
        fullName: data.fullName,
        email: data.email,
        role: data.role,
      }));

      // Redirect based on role
      if (userRole === 'ADMIN') {
        navigate('/admin-dashboard');
      } else if (userRole === 'STAFF') {
        navigate('/staff-dashboard');
      } else {
        navigate('/customer-dashboard');
      }

    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Background Pattern */}
      <div className="login-bg-pattern"></div>

      {/* Left Side - Branding */}
      <div className="login-left">
        <div className="brand-section">
          <div className="brand-icon">⚙</div>
          <h1 className="brand-name">ATHUKORALA<br />TRADERS</h1>
          <p className="brand-tagline">Smart Hardware Inventory System</p>
          <div className="brand-divider"></div>
          <p className="brand-desc">
            Professional hardware management platform for modern business operations.
          </p>
          <div className="brand-stats">
            <div className="stat-item">
              <span className="stat-num">3</span>
              <span className="stat-label">User Roles</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">24/7</span>
              <span className="stat-label">Access</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">100%</span>
              <span className="stat-label">Secure</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="login-right">
        <div className="login-box">
          {/* Login Type Toggle */}
          <div className="login-type-toggle">
            <button
              className={`toggle-btn ${loginType === 'CUSTOMER' ? 'active' : ''}`}
              onClick={() => setLoginType('CUSTOMER')}
              type="button"
            >
              👤 Customer Login
            </button>
            <button
              className={`toggle-btn ${loginType === 'STAFF_ADMIN' ? 'active' : ''}`}
              onClick={() => setLoginType('STAFF_ADMIN')}
              type="button"
            >
              🔐 Staff / Admin Login
            </button>
          </div>

          <h2 className="login-title">
            {loginType === 'CUSTOMER' ? 'Welcome Back' : 'Staff Portal'}
          </h2>
          <p className="login-subtitle">
            {loginType === 'CUSTOMER'
              ? 'Sign in to your customer account'
              : 'Authorized personnel only'}
          </p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn-yellow"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          {loginType === 'CUSTOMER' && (
            <div className="login-footer">
              <p>Don't have an account?{' '}
                <Link to="/register" className="link-yellow">Create Account</Link>
              </p>
            </div>
          )}

          {loginType === 'STAFF_ADMIN' && (
            <div className="staff-note">
              <span>🔒</span> Staff and Admin accounts are created by the system administrator.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
