import React, { useState, useEffect } from 'react';
import { resourceAPI, formatResponse, formatError } from '../services/api';
import { Package, Eye, RefreshCw, Palette } from 'lucide-react';

const ResourceManagement = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [response, setResponse] = useState(null);
  const [selectedResource, setSelectedResource] = useState(null);

  // Load resources
  const loadResources = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const response = await resourceAPI.getResources(page);
      setResources(response.data.data);
      setTotalPages(response.data.total_pages);
      setCurrentPage(page);
      setResponse(formatResponse(response));
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Load single resource
  const loadResource = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await resourceAPI.getResource(id);
      setSelectedResource(response.data.data);
      setResponse(formatResponse(response));
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Load resources on component mount
  useEffect(() => {
    loadResources();
  }, []);

  const getColorClass = (year) => {
    if (year >= 2005) return '#28a745';
    if (year >= 2000) return '#ffc107';
    if (year >= 1995) return '#fd7e14';
    return '#dc3545';
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Package size={24} />
            Resource Management
          </h2>
          <button
            className="btn"
            onClick={() => loadResources(currentPage)}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {error && <div className="error">{error.message}</div>}
        {success && <div className="success">{success}</div>}

        {loading && <div className="loading">Loading...</div>}

        {!loading && (
          <>
            <div className="grid">
              {resources.map((resource) => (
                <div key={resource.id} className="user-card">
                  <div
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      margin: '0 auto 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: `linear-gradient(135deg, ${getColorClass(resource.year)} 0%, ${getColorClass(resource.year)}80 100%)`,
                      color: 'white',
                      fontSize: '24px',
                      fontWeight: 'bold',
                    }}
                  >
                    <Palette size={32} />
                  </div>
                  <div className="user-name">{resource.name}</div>
                  <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                    <div style={{ color: '#6c757d', fontSize: '14px' }}>
                      Year: <strong>{resource.year}</strong>
                    </div>
                    <div style={{ color: '#6c757d', fontSize: '14px' }}>
                      Color: <span style={{ color: getColorClass(resource.year) }}>●</span> {resource.color}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                    <button
                      className="btn btn-secondary"
                      onClick={() => loadResource(resource.id)}
                      style={{ padding: '8px 12px', fontSize: '12px' }}
                    >
                      <Eye size={14} />
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => loadResources(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span style={{ padding: '12px 16px', color: '#6c757d' }}>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  className="btn btn-secondary"
                  onClick={() => loadResources(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Selected Resource Details */}
      {selectedResource && (
        <div className="card">
          <h3>Resource Details</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
              <h4 style={{ color: '#667eea', marginBottom: '8px' }}>ID</h4>
              <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedResource.id}</p>
            </div>
            <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
              <h4 style={{ color: '#667eea', marginBottom: '8px' }}>Name</h4>
              <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedResource.name}</p>
            </div>
            <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
              <h4 style={{ color: '#667eea', marginBottom: '8px' }}>Year</h4>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: getColorClass(selectedResource.year) }}>
                {selectedResource.year}
              </p>
            </div>
            <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
              <h4 style={{ color: '#667eea', marginBottom: '8px' }}>Color</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: getColorClass(selectedResource.year), fontSize: '24px' }}>●</span>
                <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedResource.color}</p>
              </div>
            </div>
          </div>
          <button
            className="btn btn-secondary"
            onClick={() => setSelectedResource(null)}
            style={{ marginTop: '16px' }}
          >
            Close Details
          </button>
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

      {/* API Information */}
      <div className="card">
        <h3>API Endpoints Used</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h4 style={{ color: '#667eea', marginBottom: '8px' }}>GET /api/unknown</h4>
            <p style={{ color: '#6c757d', fontSize: '14px' }}>
              Get a list of resources with pagination support.
            </p>
          </div>
          <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h4 style={{ color: '#667eea', marginBottom: '8px' }}>GET /api/unknown/&#123;id&#125;</h4>
            <p style={{ color: '#6c757d', fontSize: '14px' }}>
              Get a single resource by ID with detailed information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceManagement;
