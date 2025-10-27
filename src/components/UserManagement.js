import React, { useState, useEffect } from 'react';
import { userAPI, formatResponse, formatError } from '../services/api';
import { Users, UserPlus, Edit, Trash2, RefreshCw, Search, Table, LayoutGrid } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [response, setResponse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('table');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    job: '',
    email: '',
  });

  // Load users
  const loadUsers = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const response = await userAPI.getUsers(page);
      setUsers(response.data.data);
      setTotalPages(response.data.total_pages);
      setCurrentPage(page);
      setResponse(formatResponse(response));
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Load single user
  const loadUser = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await userAPI.getUser(id);
      setResponse(formatResponse(response));
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Create user
  const createUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // ReqRes API only accepts name and job fields for user creation
      const userData = {
        name: formData.name,
        job: formData.job
      };
      const response = await userAPI.createUser(userData);
      setSuccess('User created successfully!');
      setResponse(formatResponse(response));
      setFormData({ name: '', job: '', email: '' });
      setShowCreateForm(false);
      loadUsers(currentPage);
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Update user
  const updateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // ReqRes API only accepts name and job fields for user updates
      const userData = {
        name: formData.name,
        job: formData.job
      };
      const response = await userAPI.updateUser(editingUser.id, userData);
      setSuccess('User updated successfully!');
      setResponse(formatResponse(response));
      setFormData({ name: '', job: '', email: '' });
      setShowEditForm(false);
      setEditingUser(null);
      loadUsers(currentPage);
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await userAPI.deleteUser(id);
      setSuccess('User deleted successfully!');
      setResponse(formatResponse(response));
      loadUsers(currentPage);
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Start editing
  const startEdit = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.first_name + ' ' + user.last_name,
      job: user.job || '',
      email: user.email || '',
    });
    setShowEditForm(true);
  };

  // Load users on component mount
  useEffect(() => {
    loadUsers();
  }, []);

  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="user-management-container">
      <div className="user-management-header">
        <h2>Users</h2>
        <button
          className="refresh-btn"
          onClick={() => loadUsers(currentPage)}
          disabled={loading}
        >
          {loading ? <RefreshCw size={18} className="loading-spinner" /> : <RefreshCw size={18} />}
          Refresh
        </button>
      </div>

      {/* View Toggle */}
      <div className="view-toggle">
        <button
          className={viewMode === 'table' ? 'active' : ''}
          onClick={() => setViewMode('table')}
        >
          <Table size={18} /> Table
        </button>
        <button
          className={viewMode === 'card' ? 'active' : ''}
          onClick={() => setViewMode('card')}
        >
          <LayoutGrid size={18} /> Card
        </button>
      </div>

      {/* Search and Create Section */}
      <div className="toolbar">
        <div className="search-input-group">
          <input
            type="text"
            placeholder="input search text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button>
            <Search size={20} />
          </button>
        </div>
        <button
          className="create-user-btn"
          onClick={() => setShowCreateForm(true)}
        >
          <UserPlus size={18} style={{ marginRight: '8px' }} /> Create User
        </button>
      </div>

      {error && (
        <div className="message error">
          <span role="img" aria-label="error">❌</span> {error.message}
        </div>
      )}
      {success && (
        <div className="message success">
          <span role="img" aria-label="success">✅</span> {success}
        </div>
      )}

      {/* User List */}
      {loading && !response && (
        <div className="message info">
          <span className="loading-spinner"></span> Loading users...
        </div>
      )}

      {viewMode === 'table' ? (
        <div className="card">
          <table className="user-table">
            <thead>
              <tr>
                <th></th> {/* For avatar */}
                <th>Email</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <img
                        src={user.avatar}
                        alt={`${user.first_name} ${user.last_name}`}
                        className="user-avatar"
                      />
                    </td>
                    <td>
                      <a href={`mailto:${user.email}`} className="user-email">
                        {user.email}
                      </a>
                    </td>
                    <td>{user.first_name}</td>
                    <td>{user.last_name}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn btn-primary"
                          onClick={() => startEdit(user)}
                        >
                          <Edit size={16} /> Edit
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => deleteUser(user.id)}
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                    {loading ? 'Loading users...' : 'No users found.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card-grid">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div key={user.id} className="user-card">
                <img
                  src={user.avatar}
                  alt={`${user.first_name} ${user.last_name}`}
                  className="user-card-avatar"
                />
                <h4 className="user-card-name">
                  {user.first_name} {user.last_name}
                </h4>
                <p className="user-card-email">{user.email}</p>
                <div className="user-card-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => startEdit(user)}
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteUser(user.id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', padding: '20px' }}>
              {loading ? 'Loading users...' : 'No users found.'}
            </p>
          )}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => loadUsers(currentPage - 1)}
            disabled={currentPage === 1 || loading}
          >
            &lt;
          </button>
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index + 1}
              onClick={() => loadUsers(index + 1)}
              className={currentPage === index + 1 ? 'active' : ''}
              disabled={loading}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => loadUsers(currentPage + 1)}
            disabled={currentPage === totalPages || loading}
          >
            &gt;
          </button>
        </div>
      )}

      {/* Create User Form */}
      {showCreateForm && (
        <div className="card">
          <h3>Create New User</h3>
          <div style={{ padding: '12px', background: '#e3f2fd', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' }}>
            <strong>Note:</strong> ReqRes API only accepts <code>name</code> and <code>job</code> fields for user creation. Email is for display only.
          </div>
          <form onSubmit={createUser}>
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                className="input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Job *</label>
              <input
                type="text"
                className="input"
                value={formData.job}
                onChange={(e) => setFormData({ ...formData, job: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Email (Display Only)</label>
              <input
                type="email"
                className="input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Email will not be sent to API"
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="submit" className="btn btn-success" disabled={loading}>
                Create User
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowCreateForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit User Form */}
      {showEditForm && (
        <div className="card">
          <h3>Edit User</h3>
          <div style={{ padding: '12px', background: '#e3f2fd', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' }}>
            <strong>Note:</strong> ReqRes API only accepts <code>name</code> and <code>job</code> fields for user updates. Email is for display only.
          </div>
          <form onSubmit={updateUser}>
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                className="input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Job *</label>
              <input
                type="text"
                className="input"
                value={formData.job}
                onChange={(e) => setFormData({ ...formData, job: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Email (Display Only)</label>
              <input
                type="email"
                className="input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Email will not be sent to API"
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="submit" className="btn btn-success" disabled={loading}>
                Update User
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowEditForm(false);
                  setEditingUser(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* API Response */}
      {response && (
        <div className="card">
          <div className="response-section">
            <h4>API Response</h4>
            <pre>{JSON.stringify(response, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
