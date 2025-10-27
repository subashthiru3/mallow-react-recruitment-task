import React, { useState } from 'react';
import { userAPI, authAPI, resourceAPI, formatResponse, formatError } from '../services/api';
import { RotateCcw, Code, Send } from 'lucide-react';

const ApiTester = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [response, setResponse] = useState(null);
  const [requestData, setRequestData] = useState('');
  const [selectedEndpoint, setSelectedEndpoint] = useState('');

  const endpoints = [
    {
      category: 'Users',
      methods: [
        {
          id: 'get-users',
          method: 'GET',
          url: '/api/users',
          description: 'Get all users with pagination',
          params: ['page'],
          example: { page: 1 }
        },
        {
          id: 'get-user',
          method: 'GET',
          url: '/api/users/{id}',
          description: 'Get single user by ID',
          params: ['id'],
          example: { id: 1 }
        },
        {
          id: 'create-user',
          method: 'POST',
          url: '/api/users',
          description: 'Create new user',
          body: true,
          example: { name: 'John Doe', job: 'Developer' }
        },
        {
          id: 'update-user',
          method: 'PUT',
          url: '/api/users/{id}',
          description: 'Update user',
          params: ['id'],
          body: true,
          example: { name: 'John Doe', job: 'Senior Developer' }
        },
        {
          id: 'patch-user',
          method: 'PATCH',
          url: '/api/users/{id}',
          description: 'Partially update user',
          params: ['id'],
          body: true,
          example: { job: 'Lead Developer' }
        },
        {
          id: 'delete-user',
          method: 'DELETE',
          url: '/api/users/{id}',
          description: 'Delete user',
          params: ['id'],
          example: { id: 1 }
        }
      ]
    },
    {
      category: 'Authentication',
      methods: [
        {
          id: 'login',
          method: 'POST',
          url: '/api/login',
          description: 'User login',
          body: true,
          example: { email: 'eve.holt@reqres.in', password: 'cityslicka' }
        },
        {
          id: 'register',
          method: 'POST',
          url: '/api/register',
          description: 'User registration',
          body: true,
          example: { email: 'eve.holt@reqres.in', password: 'pistol' }
        }
      ]
    },
    {
      category: 'Resources',
      methods: [
        {
          id: 'get-resources',
          method: 'GET',
          url: '/api/unknown',
          description: 'Get all resources with pagination',
          params: ['page'],
          example: { page: 1 }
        },
        {
          id: 'get-resource',
          method: 'GET',
          url: '/api/unknown/{id}',
          description: 'Get single resource by ID',
          params: ['id'],
          example: { id: 1 }
        }
      ]
    }
  ];

  const executeRequest = async () => {
    if (!selectedEndpoint) {
      setError('Please select an endpoint to test');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      let response;
      const endpoint = endpoints
        .flatMap(cat => cat.methods)
        .find(ep => ep.id === selectedEndpoint);

      if (!endpoint) {
        throw new Error('Endpoint not found');
      }

      // Parse request data if provided
      let parsedData = {};
      if (requestData.trim()) {
        try {
          parsedData = JSON.parse(requestData);
        } catch (e) {
          throw new Error('Invalid JSON in request data');
        }
      }

      // Execute the appropriate API call
      switch (endpoint.id) {
        case 'get-users':
          response = await userAPI.getUsers(parsedData.page || 1);
          break;
        case 'get-user':
          response = await userAPI.getUser(parsedData.id || 1);
          break;
        case 'create-user':
          response = await userAPI.createUser(parsedData);
          break;
        case 'update-user':
          response = await userAPI.updateUser(parsedData.id || 1, parsedData);
          break;
        case 'patch-user':
          response = await userAPI.patchUser(parsedData.id || 1, parsedData);
          break;
        case 'delete-user':
          response = await userAPI.deleteUser(parsedData.id || 1);
          break;
        case 'login':
          response = await authAPI.login(parsedData);
          break;
        case 'register':
          response = await authAPI.register(parsedData);
          break;
        case 'get-resources':
          response = await resourceAPI.getResources(parsedData.page || 1);
          break;
        case 'get-resource':
          response = await resourceAPI.getResource(parsedData.id || 1);
          break;
        default:
          throw new Error('Unknown endpoint');
      }

      setSuccess('Request executed successfully!');
      setResponse(formatResponse(response));
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  const loadExample = () => {
    const endpoint = endpoints
      .flatMap(cat => cat.methods)
      .find(ep => ep.id === selectedEndpoint);
    
    if (endpoint && endpoint.example) {
      setRequestData(JSON.stringify(endpoint.example, null, 2));
    }
  };

  const clearData = () => {
    setRequestData('');
    setError(null);
    setSuccess(null);
    setResponse(null);
  };

  const selectedEndpointData = endpoints
    .flatMap(cat => cat.methods)
    .find(ep => ep.id === selectedEndpoint);

  return (
    <div>
      <div className="card">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <Code size={24} />
          API Tester
        </h2>

        <div className="form-group">
          <label>Select Endpoint</label>
          <select
            className="input"
            value={selectedEndpoint}
            onChange={(e) => {
              setSelectedEndpoint(e.target.value);
              clearData();
            }}
          >
            <option value="">Choose an endpoint...</option>
            {endpoints.map(category => (
              <optgroup key={category.category} label={category.category}>
                {category.methods.map(method => (
                  <option key={method.id} value={method.id}>
                    {method.method} {method.url} - {method.description}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        {selectedEndpointData && (
          <div style={{ marginBottom: '20px', padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h4 style={{ marginBottom: '8px' }}>Endpoint Details</h4>
            <p><strong>Method:</strong> {selectedEndpointData.method}</p>
            <p><strong>URL:</strong> {selectedEndpointData.url}</p>
            <p><strong>Description:</strong> {selectedEndpointData.description}</p>
            {selectedEndpointData.params && (
              <p><strong>Parameters:</strong> {selectedEndpointData.params.join(', ')}</p>
            )}
            {selectedEndpointData.body && (
              <p><strong>Body Required:</strong> Yes</p>
            )}
          </div>
        )}

        {selectedEndpointData && selectedEndpointData.body && (
          <div className="form-group">
            <label>Request Body (JSON)</label>
            <textarea
              className="input"
              value={requestData}
              onChange={(e) => setRequestData(e.target.value)}
              placeholder="Enter JSON request data..."
              rows="6"
              style={{ fontFamily: 'monospace', fontSize: '12px' }}
            />
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <button
                className="btn btn-secondary"
                onClick={loadExample}
                style={{ padding: '8px 12px', fontSize: '12px' }}
              >
                Load Example
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setRequestData('')}
                style={{ padding: '8px 12px', fontSize: '12px' }}
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {selectedEndpointData && selectedEndpointData.params && !selectedEndpointData.body && (
          <div className="form-group">
            <label>Parameters (JSON)</label>
            <textarea
              className="input"
              value={requestData}
              onChange={(e) => setRequestData(e.target.value)}
              placeholder="Enter parameters as JSON..."
              rows="4"
              style={{ fontFamily: 'monospace', fontSize: '12px' }}
            />
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <button
                className="btn btn-secondary"
                onClick={loadExample}
                style={{ padding: '8px 12px', fontSize: '12px' }}
              >
                Load Example
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setRequestData('')}
                style={{ padding: '8px 12px', fontSize: '12px' }}
              >
                Clear
              </button>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          <button
            className="btn"
            onClick={executeRequest}
            disabled={loading || !selectedEndpoint}
          >
            <Send size={16} />
            {loading ? 'Executing...' : 'Execute Request'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={clearData}
            disabled={loading}
          >
            <RotateCcw size={16} />
            Clear All
          </button>
        </div>

        {error && <div className="error">{error.message}</div>}
        {success && <div className="success">{success}</div>}
      </div>

      {/* API Response */}
      {response && (
        <div className="card">
          <div className="response-section">
            <h4>Response Details</h4>
            <div style={{ marginBottom: '16px' }}>
              <p><strong>Status:</strong> {response.status} {response.statusText}</p>
              <p><strong>URL:</strong> {response.config?.url}</p>
              <p><strong>Method:</strong> {response.config?.method?.toUpperCase()}</p>
            </div>
            <h5>Response Data:</h5>
            <pre>{JSON.stringify(response.data, null, 2)}</pre>
          </div>
        </div>
      )}

      {/* Available Endpoints Reference */}
      <div className="card">
        <h3>Available Endpoints Reference</h3>
        {endpoints.map(category => (
          <div key={category.category} style={{ marginBottom: '24px' }}>
            <h4 style={{ color: '#667eea', marginBottom: '12px' }}>{category.category}</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '12px' }}>
              {category.methods.map(method => (
                <div key={method.id} style={{ padding: '12px', background: '#f8f9fa', borderRadius: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{
                      padding: '2px 6px',
                      borderRadius: '4px',
                      fontSize: '10px',
                      fontWeight: 'bold',
                      background: method.method === 'GET' ? '#28a745' : 
                                 method.method === 'POST' ? '#007bff' :
                                 method.method === 'PUT' ? '#ffc107' :
                                 method.method === 'PATCH' ? '#17a2b8' :
                                 method.method === 'DELETE' ? '#dc3545' : '#6c757d',
                      color: 'white'
                    }}>
                      {method.method}
                    </span>
                    <code style={{ fontSize: '12px' }}>{method.url}</code>
                  </div>
                  <p style={{ fontSize: '12px', color: '#6c757d', margin: 0 }}>
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApiTester;
