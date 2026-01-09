import React, { useState, useEffect } from 'react';
import { getNodeStatus, getServicesStatus, getNetworkStatus, getSystemResources } from '../services/nodeDataService';
import './Dashboard.css';

const SCNodeDashboard = () => {
  const [nodeStatus, setNodeStatus] = useState(null);
  const [services, setServices] = useState([]);
  const [networkStatus, setNetworkStatus] = useState(null);
  const [systemResources, setSystemResources] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [node, servicesData, network, resources] = await Promise.all([
        getNodeStatus(),
        getServicesStatus(),
        getNetworkStatus(),
        getSystemResources()
      ]);
      setNodeStatus(node);
      setServices(servicesData);
      setNetworkStatus(network);
      setSystemResources(resources);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
      case 'running':
      case 'online':
        return '#10b981';
      case 'disconnected':
      case 'stopped':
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
      case 'running':
      case 'online':
        return '●';
      case 'disconnected':
      case 'stopped':
      case 'offline':
        return '●';
      default:
        return '●';
    }
  };

  if (loading && !nodeStatus) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>SC Node Dashboard</h2>
        <p className="dashboard-subtitle">Monitor your local SC Node status and services</p>
      </div>

      <div className="dashboard-grid">
        {/* Node Status Card */}
        <div className="dashboard-card status-card">
          <div className="card-header">
            <h3>Node Status</h3>
            <span 
              className="status-indicator"
              style={{ color: getStatusColor(nodeStatus?.clusterConnection) }}
            >
              {getStatusIcon(nodeStatus?.clusterConnection)}
            </span>
          </div>
          <div className="card-content">
            <div className="status-item">
              <span className="status-label">Cluster Connection:</span>
              <span 
                className="status-value"
                style={{ color: getStatusColor(nodeStatus?.clusterConnection) }}
              >
                {nodeStatus?.clusterConnection || 'Unknown'}
              </span>
            </div>
            <div className="status-item">
              <span className="status-label">Node ID:</span>
              <span className="status-value">{nodeStatus?.nodeId || 'N/A'}</span>
            </div>
            <div className="status-item">
              <span className="status-label">Uptime:</span>
              <span className="status-value">{nodeStatus?.uptime || 'N/A'}</span>
            </div>
            <div className="status-item">
              <span className="status-label">Last Sync:</span>
              <span className="status-value">{nodeStatus?.lastSync || 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* Network Status Card */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Network Status</h3>
          </div>
          <div className="card-content">
            <div className="status-item">
              <span className="status-label">Connection Type:</span>
              <span className="status-value">{networkStatus?.connectionType || 'N/A'}</span>
            </div>
            <div className="status-item">
              <span className="status-label">Status:</span>
              <span 
                className="status-value"
                style={{ color: getStatusColor(networkStatus?.status) }}
              >
                {networkStatus?.status || 'Unknown'}
              </span>
            </div>
            <div className="status-item">
              <span className="status-label">IP Address:</span>
              <span className="status-value">{networkStatus?.ipAddress || 'N/A'}</span>
            </div>
            <div className="status-item">
              <span className="status-label">Bandwidth:</span>
              <span className="status-value">{networkStatus?.bandwidth || 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* System Resources Card */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>System Resources</h3>
          </div>
          <div className="card-content">
            <div className="resource-item">
              <div className="resource-header">
                <span className="resource-label">CPU Usage</span>
                <span className="resource-value">{systemResources?.cpuUsage || 0}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${systemResources?.cpuUsage || 0}%`,
                    backgroundColor: systemResources?.cpuUsage > 80 ? '#ef4444' : '#667eea'
                  }}
                />
              </div>
            </div>
            <div className="resource-item">
              <div className="resource-header">
                <span className="resource-label">Memory Usage</span>
                <span className="resource-value">{systemResources?.memoryUsage || 0}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${systemResources?.memoryUsage || 0}%`,
                    backgroundColor: systemResources?.memoryUsage > 80 ? '#ef4444' : '#667eea'
                  }}
                />
              </div>
            </div>
            <div className="resource-item">
              <div className="resource-header">
                <span className="resource-label">Disk Usage</span>
                <span className="resource-value">{systemResources?.diskUsage || 0}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${systemResources?.diskUsage || 0}%`,
                    backgroundColor: systemResources?.diskUsage > 80 ? '#ef4444' : '#667eea'
                  }}
                />
              </div>
            </div>
            <div className="status-item">
              <span className="status-label">Temperature:</span>
              <span className="status-value">{systemResources?.temperature || 'N/A'}°C</span>
            </div>
          </div>
        </div>

        {/* Services Card */}
        <div className="dashboard-card services-card">
          <div className="card-header">
            <h3>Running Services</h3>
          </div>
          <div className="card-content">
            {services.length === 0 ? (
              <p className="no-data">No services running</p>
            ) : (
              <div className="services-list">
                {services.map((service, index) => (
                  <div key={index} className="service-item">
                    <div className="service-info">
                      <span className="service-name">{service.name}</span>
                      <span className="service-type">{service.type}</span>
                    </div>
                    <span 
                      className="service-status"
                      style={{ color: getStatusColor(service.status) }}
                    >
                      {getStatusIcon(service.status)} {service.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Technical Support Card */}
        <div className="dashboard-card support-card">
          <div className="card-header">
            <h3>Technical Support</h3>
          </div>
          <div className="card-content">
            <p className="support-description">
              Need help? Technical support is readily available from the SC Cluster Node.
            </p>
            <div className="support-actions">
              <button className="btn btn-primary">Request Support</button>
              <button className="btn btn-secondary">View Documentation</button>
            </div>
            <div className="support-info">
              <div className="info-item">
                <span className="info-label">Support Status:</span>
                <span className="info-value" style={{ color: '#10b981' }}>Available</span>
              </div>
              <div className="info-item">
                <span className="info-label">Response Time:</span>
                <span className="info-value">&lt; 5 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SCNodeDashboard;
