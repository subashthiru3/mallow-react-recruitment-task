import React, { useState } from 'react';
import { authAPI, formatResponse, formatError } from '../services/api';
import { LogIn, UserPlus, Key, Mail, Lock } from 'lucide-react';

const Authentication = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [response, setResponse] = useState(null);
  const [activeMode, setActiveMode] = useState('login');

  // Form states
  const [loginData, setLoginData] = useState({
    email: 'eve.holt@reqres.in',
    password: 'cityslicka',
  });

  const [registerData, setRegisterData] = useState({
    email: 'eve.holt@reqres.in',
    password: 'pistol',
  });

  // Login function
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await authAPI.login(loginData);
      setSuccess('Login successful!');
      setResponse(formatResponse(response));
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await authAPI.register(registerData);
      setSuccess('Registration successful!');
      setResponse(formatResponse(response));
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Clear responses
  const clearResponses = () => {
    setError(null);
    setSuccess(null);
    setResponse(null);
  };

  return (
    <div>
      <div className="card">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <Key size={24} />
          Authentication
        </h2>

        <div className="tabs" style={{ marginBottom: '20px' }}>
          <button
            className={`tab ${activeMode === 'login' ? 'active' : ''}`}
            onClick={() => {
              setActiveMode('login');
              clearResponses();
            }}
          >
            <LogIn size={16} />
            Login
          </button>
          <button
            className={`tab ${activeMode === 'register' ? 'active' : ''}`}
            onClick={() => {
              setActiveMode('register');
              clearResponses();
            }}
          >
            <UserPlus size={16} />
            Register
          </button>
        </div>

        {error && <div className="error">{error.message}</div>}
        {success && <div className="success">{success}</div>}

        {activeMode === 'login' && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>User Login</h3>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={16} />
                  Email
                </label>
                <input
                  type="email"
                  className="input"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Lock size={16} />
                  Password
                </label>
                <input
                  type="password"
                  className="input"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  placeholder="Enter your password"
                  required
                />
              </div>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div style={{ marginTop: '20px', padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
              <h4 style={{ marginBottom: '8px' }}>Test Credentials:</h4>
              <p><strong>Email:</strong> eve.holt@reqres.in</p>
              <p><strong>Password:</strong> cityslicka</p>
            </div>
          </div>
        )}

        {activeMode === 'register' && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>User Registration</h3>
            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={16} />
                  Email
                </label>
                <input
                  type="email"
                  className="input"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Lock size={16} />
                  Password
                </label>
                <input
                  type="password"
                  className="input"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  placeholder="Enter your password"
                  required
                />
              </div>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Registering...' : 'Register'}
              </button>
            </form>

            <div style={{ marginTop: '20px', padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
              <h4 style={{ marginBottom: '8px' }}>Test Credentials:</h4>
              <p><strong>Email:</strong> eve.holt@reqres.in</p>
              <p><strong>Password:</strong> pistol</p>
            </div>
          </div>
        )}
      </div>

      {/* API Response */}
      {response && (
        <div className="card">
          <div className="response-section">
            <h4>API Response</h4>
            <pre>{JSON.stringify(response, null, 2)}</pre>
          </div>
        </div>
      )}

      {/* API Information */}
      <div className="card">
        <h3>API Endpoints Used</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h4 style={{ color: '#667eea', marginBottom: '8px' }}>POST /api/login</h4>
            <p style={{ color: '#6c757d', fontSize: '14px' }}>
              Authenticate user with email and password. Returns a token on success.
            </p>
          </div>
          <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h4 style={{ color: '#667eea', marginBottom: '8px' }}>POST /api/register</h4>
            <p style={{ color: '#6c757d', fontSize: '14px' }}>
              Register a new user with email and password. Returns user ID and token.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Authentication;
