// File: src/pages/ManageUsers.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const ManageUsers = () => {
  const token = localStorage.getItem('token');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [createData, setCreateData] = useState({
    fullName: '', email: '', password: '', phone: '', address: '', role: 'CUSTOMER'
  });

  const [editData, setEditData] = useState({
    fullName: '', phone: '', address: '', role: '', accountStatus: ''
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8080/api/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      setError('Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      await axios.post('http://localhost:8080/api/users', createData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('User created successfully!');
      setShowCreateModal(false);
      setCreateData({ fullName: '', email: '', password: '', phone: '', address: '', role: 'CUSTOMER' });
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create user.');
    }
  };

  const openEdit = (user) => {
    setSelectedUser(user);
    setEditData({
      fullName: user.fullName,
      phone: user.phone || '',
      address: user.address || '',
      role: user.role,
      accountStatus: user.accountStatus,
    });
    setShowEditModal(true);
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      await axios.put(`http://localhost:8080/api/users/${selectedUser.userId}`, editData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('User updated successfully!');
      setShowEditModal(false);
      loadUsers();
    } catch (err) {
      setError('Failed to update user.');
    }
  };

  const handleDelete = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to delete user "${userName}"?`)) return;
    setMessage(''); setError('');
    try {
      await axios.delete(`http://localhost:8080/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('User deleted successfully!');
      loadUsers();
    } catch (err) {
      setError('Failed to delete user.');
    }
  };

  return (
    <div className="page-container">
      <Navbar />

      <div style={{ padding: '40px 32px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
          <div>
            <h1 className="page-title">Manage Users</h1>
            <p className="page-subtitle">Create, update and delete system users</p>
          </div>
          <button className="btn-yellow" style={{ width: 'auto', padding: '10px 20px' }} onClick={() => setShowCreateModal(true)}>
            + Add New User
          </button>
        </div>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {/* Users Table */}
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user, i) => (
                  <tr key={user.userId}>
                    <td style={{ color: '#555' }}>{i + 1}</td>
                    <td style={{ color: '#fff', fontWeight: 500 }}>{user.fullName}</td>
                    <td style={{ color: '#999' }}>{user.email}</td>
                    <td style={{ color: '#999' }}>{user.phone || '—'}</td>
                    <td>
                      <span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span>
                    </td>
                    <td>
                      <span className={user.accountStatus === 'ACTIVE' ? 'status-active' : 'status-inactive'}>
                        {user.accountStatus}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          className="btn-outline"
                          style={{ padding: '5px 12px', fontSize: '12px' }}
                          onClick={() => openEdit(user)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-danger"
                          onClick={() => handleDelete(user.userId, user.fullName)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========== CREATE USER MODAL ========== */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h2 className="modal-title">ADD NEW USER</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" value={createData.fullName}
                  onChange={e => setCreateData({ ...createData, fullName: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" value={createData.email}
                  onChange={e => setCreateData({ ...createData, email: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Password *</label>
                <input type="password" value={createData.password}
                  onChange={e => setCreateData({ ...createData, password: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="text" value={createData.phone}
                  onChange={e => setCreateData({ ...createData, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" value={createData.address}
                  onChange={e => setCreateData({ ...createData, address: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Role *</label>
                <select value={createData.role}
                  onChange={e => setCreateData({ ...createData, role: e.target.value })}>
                  <option value="CUSTOMER">CUSTOMER</option>
                  <option value="STAFF">STAFF</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button type="submit" className="btn-yellow">Create User</button>
                <button type="button" className="btn-outline" onClick={() => setShowCreateModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========== EDIT USER MODAL ========== */}
      {showEditModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h2 className="modal-title">EDIT USER</h2>
            <p style={{ color: '#888', fontSize: '13px', marginBottom: '20px' }}>
              Editing: {selectedUser.email}
            </p>
            <form onSubmit={handleEdit}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" value={editData.fullName}
                  onChange={e => setEditData({ ...editData, fullName: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="text" value={editData.phone}
                  onChange={e => setEditData({ ...editData, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" value={editData.address}
                  onChange={e => setEditData({ ...editData, address: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select value={editData.role}
                  onChange={e => setEditData({ ...editData, role: e.target.value })}>
                  <option value="CUSTOMER">CUSTOMER</option>
                  <option value="STAFF">STAFF</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
              <div className="form-group">
                <label>Account Status</label>
                <select value={editData.accountStatus}
                  onChange={e => setEditData({ ...editData, accountStatus: e.target.value })}>
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button type="submit" className="btn-yellow">Save Changes</button>
                <button type="button" className="btn-outline" onClick={() => setShowEditModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
