// Mock data service for SC Cluster Dashboard
// In production, this would connect to actual APIs

export const getClusterNodes = async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return [
    {
      nodeId: 'SC-NODE-001',
      location: 'New York, US',
      status: 'connected',
      connectionStatus: 'connected',
      activeServices: 4,
      totalServices: 4,
      uptime: '15d 8h 32m',
      lastSync: '2 minutes ago'
    },
    {
      nodeId: 'SC-NODE-002',
      location: 'London, UK',
      status: 'connected',
      connectionStatus: 'connected',
      activeServices: 3,
      totalServices: 4,
      uptime: '12d 5h 18m',
      lastSync: '1 minute ago'
    },
    {
      nodeId: 'SC-NODE-003',
      location: 'Tokyo, JP',
      status: 'warning',
      connectionStatus: 'connected',
      activeServices: 2,
      totalServices: 4,
      uptime: '8d 12h 45m',
      lastSync: '5 minutes ago'
    },
    {
      nodeId: 'SC-NODE-004',
      location: 'Sydney, AU',
      status: 'connected',
      connectionStatus: 'connected',
      activeServices: 4,
      totalServices: 4,
      uptime: '20d 3h 10m',
      lastSync: '30 seconds ago'
    },
    {
      nodeId: 'SC-NODE-005',
      location: 'Berlin, DE',
      status: 'disconnected',
      connectionStatus: 'disconnected',
      activeServices: 0,
      totalServices: 4,
      uptime: 'N/A',
      lastSync: '2 hours ago'
    },
    {
      nodeId: 'SC-NODE-006',
      location: 'Singapore, SG',
      status: 'connected',
      connectionStatus: 'connected',
      activeServices: 4,
      totalServices: 4,
      uptime: '5d 18h 22m',
      lastSync: '1 minute ago'
    }
  ];
};

export const getClusterHealth = async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return {
    totalNodes: 6,
    connectedNodes: 4,
    disconnectedNodes: 1,
    warningNodes: 1,
    overallHealth: 'healthy'
  };
};

export const getSupportRequests = async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return [
    {
      nodeId: 'SC-NODE-003',
      priority: 'high',
      issue: 'Service degradation detected',
      timestamp: '5 minutes ago'
    },
    {
      nodeId: 'SC-NODE-005',
      priority: 'high',
      issue: 'Connection lost',
      timestamp: '2 hours ago'
    }
  ];
};
