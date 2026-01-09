import React, { useState, useEffect } from 'react';
import { getClusterNodes, getClusterHealth, getSupportRequests } from '../services/clusterDataService';
import './Dashboard.css';

const SCClusterDashboard = () => {
  const [nodes, setNodes] = useState([]);
  const [clusterHealth, setClusterHealth] = useState(null);
  const [supportRequests, setSupportRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadClusterData();
    const interval = setInterval(loadClusterData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const loadClusterData = async () => {
    setLoading(true);
    try {
      const [nodesData, health, requests] = await Promise.all([
        getClusterNodes(),
        getClusterHealth(),
        getSupportRequests()
      ]);
      setNodes(nodesData);
      setClusterHealth(health);
      setSupportRequests(requests);
    } catch (error) {
      console.error('Error loading cluster data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
      case 'healthy':
      case 'online':
        return '#10b981';
      case 'disconnected':
      case 'unhealthy':
      case 'offline':
        return '#ef4444';
      case 'warning':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
      case 'healthy':
      case 'online':
        return '●';
      case 'disconnected':
      case 'unhealthy':
      case 'offline':
        return '●';
      default:
        return '●';
    }
  };

  const filteredNodes = filter === 'all' 
    ? nodes 
    : nodes.filter(node => node.status === filter);

  if (loading && !clusterHealth) {
    return <div className="dashboard-loading">Loading cluster dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>SC Cluster Dashboard</h2>
        <p className="dashboard-subtitle">Monitor all connected SC Nodes and cluster health</p>
      </div>

      {/* Cluster Overview Cards */}
      <div className="dashboard-grid">
        <div className="dashboard-card overview-card">
          <div className="card-header">
            <h3>Cluster Overview</h3>
          </div>
          <div className="card-content">
            <div className="overview-stats">
              <div className="stat-item">
                <span className="stat-value">{clusterHealth?.totalNodes || 0}</span>
                <span className="stat-label">Total Nodes</span>
              </div>
              <div className="stat-item">
                <span className="stat-value" style={{ color: '#10b981' }}>
                  {clusterHealth?.connectedNodes || 0}
                </span>
                <span className="stat-label">Connected</span>
              </div>
              <div className="stat-item">
                <span className="stat-value" style={{ color: '#ef4444' }}>
                  {clusterHealth?.disconnectedNodes || 0}
                </span>
                <span className="stat-label">Disconnected</span>
              </div>
              <div className="stat-item">
                <span className="stat-value" style={{ color: '#f59e0b' }}>
                  {clusterHealth?.warningNodes || 0}
                </span>
                <span className="stat-label">Warnings</span>
              </div>
            </div>
            <div className="cluster-health">
              <div className="health-item">
                <span className="health-label">Overall Health:</span>
                <span 
                  className="health-value"
                  style={{ color: getStatusColor(clusterHealth?.overallHealth) }}
                >
                  {getStatusIcon(clusterHealth?.overallHealth)} {clusterHealth?.overallHealth || 'Unknown'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Support Requests</h3>
          </div>
          <div className="card-content">
            <div className="support-count">
              <span className="count-value">{supportRequests.length}</span>
              <span className="count-label">Active Requests</span>
            </div>
            {supportRequests.length > 0 && (
              <div className="support-preview">
                {supportRequests.slice(0, 3).map((request, index) => (
                  <div key={index} className="support-item">
                    <span className="support-node">{request.nodeId}</span>
                    <span className="support-priority" style={{ 
                      color: request.priority === 'high' ? '#ef4444' : '#f59e0b' 
                    }}>
                      {request.priority}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
              View All Requests
            </button>
          </div>
        </div>
      </div>

      {/* Nodes List */}
      <div className="dashboard-section">
        <div className="section-header">
          <h3>Connected SC Nodes</h3>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({nodes.length})
            </button>
            <button 
              className={`filter-btn ${filter === 'connected' ? 'active' : ''}`}
              onClick={() => setFilter('connected')}
            >
              Connected ({nodes.filter(n => n.status === 'connected').length})
            </button>
            <button 
              className={`filter-btn ${filter === 'disconnected' ? 'active' : ''}`}
              onClick={() => setFilter('disconnected')}
            >
              Disconnected ({nodes.filter(n => n.status === 'disconnected').length})
            </button>
            <button 
              className={`filter-btn ${filter === 'warning' ? 'active' : ''}`}
              onClick={() => setFilter('warning')}
            >
              Warnings ({nodes.filter(n => n.status === 'warning').length})
            </button>
          </div>
        </div>

        <div className="nodes-table-container">
          {filteredNodes.length === 0 ? (
            <div className="no-data">No nodes found</div>
          ) : (
            <table className="nodes-table">
              <thead>
                <tr>
                  <th>Node ID</th>
                  <th>Status</th>
                  <th>Connection</th>
                  <th>Services</th>
                  <th>Uptime</th>
                  <th>Last Sync</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredNodes.map((node, index) => (
                  <tr key={index}>
                    <td>
                      <div className="node-id-cell">
                        <span className="node-id">{node.nodeId}</span>
                        {node.location && (
                          <span className="node-location">{node.location}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span 
                        className="status-badge"
                        style={{ color: getStatusColor(node.status) }}
                      >
                        {getStatusIcon(node.status)} {node.status}
                      </span>
                    </td>
                    <td>
                      <span 
                        className="connection-status"
                        style={{ color: getStatusColor(node.connectionStatus) }}
                      >
                        {node.connectionStatus}
                      </span>
                    </td>
                    <td>
                      <div className="services-count">
                        <span>{node.activeServices || 0}</span>
                        <span className="services-total">/{node.totalServices || 0}</span>
                      </div>
                    </td>
                    <td>{node.uptime || 'N/A'}</td>
                    <td>{node.lastSync || 'N/A'}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" title="View Details">👁️</button>
                        <button className="btn-icon" title="Support">💬</button>
                        <button className="btn-icon" title="Settings">⚙️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default SCClusterDashboard;
