// File: src/pages/ProfilePage.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const ProfilePage = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({});
  const [pwData, setPwData] = useState({ oldPassword: '', newPassword: '', confirmNew: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [pwMessage, setPwMessage] = useState('');
  const [pwError, setPwError] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/auth/profile/${user.userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data);
      setEditData({
        fullName: res.data.fullName,
        phone: res.data.phone || '',
        address: res.data.address || '',
      });
    } catch (err) {
      setError('Failed to load profile.');
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      await axios.put(`http://localhost:8080/api/auth/profile/${user.userId}`, editData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Profile updated successfully!');
      setEditMode(false);
      loadProfile();
    } catch (err) {
      setError('Failed to update profile.');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwMessage(''); setPwError('');
    if (pwData.newPassword !== pwData.confirmNew) {
      setPwError('New passwords do not match!');
      return;
    }
    if (pwData.newPassword.length < 6) {
      setPwError('New password must be at least 6 characters.');
      return;
    }
    try {
      await axios.put(`http://localhost:8080/api/auth/change-password/${user.userId}`, {
        oldPassword: pwData.oldPassword,
        newPassword: pwData.newPassword,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPwMessage('Password changed successfully!');
      setPwData({ oldPassword: '', newPassword: '', confirmNew: '' });
    } catch (err) {
      setPwError(err.response?.data?.message || 'Failed to change password.');
    }
  };

  if (!profile) return (
    <div className="page-container">
      <Navbar />
      <div style={{ padding: '40px 32px', color: '#888' }}>Loading profile...</div>
    </div>
  );

  return (
    <div className="page-container">
      <Navbar />

      <div style={{ padding: '40px 32px', maxWidth: '800px' }}>
        <h1 className="page-title">My Profile</h1>
        <p className="page-subtitle" style={{ marginBottom: '32px' }}>Manage your account details</p>

        {/* Profile Info Card */}
        <div className="card" style={{ marginBottom: '24px', borderTop: '2px solid #FFD700' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontWeight: 700,
              fontSize: '18px',
              color: '#FFD700',
              letterSpacing: '1px',
            }}>
              ACCOUNT INFORMATION
            </h2>
            {!editMode && (
              <button className="btn-outline" onClick={() => setEditMode(true)} style={{ padding: '6px 16px' }}>
                Edit Profile
              </button>
            )}
          </div>

          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-error">{error}</div>}

          {!editMode ? (
            /* View Mode */
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                { label: 'Full Name', value: profile.fullName },
                { label: 'Email', value: profile.email },
                { label: 'Phone', value: profile.phone || '—' },
                { label: 'Role', value: profile.role },
                { label: 'Address', value: profile.address || '—' },
                { label: 'Account Status', value: profile.accountStatus },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '14px', color: '#ddd' }}>{item.value}</div>
                </div>
              ))}
            </div>
          ) : (
            /* Edit Mode */
            <form onSubmit={handleUpdate}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={editData.fullName}
                    onChange={e => setEditData({ ...editData, fullName: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="text"
                    value={editData.phone}
                    onChange={e => setEditData({ ...editData, phone: e.target.value })}
                  />
                </div>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label>Address</label>
                  <input
                    type="text"
                    value={editData.address}
                    onChange={e => setEditData({ ...editData, address: e.target.value })}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button type="submit" className="btn-yellow" style={{ width: 'auto', padding: '10px 24px' }}>
                  Save Changes
                </button>
                <button type="button" className="btn-outline" onClick={() => setEditMode(false)}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Change Password Card */}
        <div className="card">
          <h2 style={{
            fontFamily: 'Rajdhani, sans-serif',
            fontWeight: 700,
            fontSize: '18px',
            color: '#FFD700',
            letterSpacing: '1px',
            marginBottom: '20px',
          }}>
            CHANGE PASSWORD
          </h2>

          {pwMessage && <div className="alert alert-success">{pwMessage}</div>}
          {pwError && <div className="alert alert-error">{pwError}</div>}

          <form onSubmit={handlePasswordChange}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  value={pwData.oldPassword}
                  onChange={e => setPwData({ ...pwData, oldPassword: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  value={pwData.newPassword}
                  onChange={e => setPwData({ ...pwData, newPassword: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={pwData.confirmNew}
                  onChange={e => setPwData({ ...pwData, confirmNew: e.target.value })}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn-yellow" style={{ width: 'auto', padding: '10px 24px', marginTop: '8px' }}>
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
