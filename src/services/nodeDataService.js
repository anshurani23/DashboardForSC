// Mock data service for SC Node Dashboard
// In production, this would connect to actual APIs

export const getNodeStatus = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return {
    nodeId: 'SC-NODE-001',
    clusterConnection: 'connected',
    uptime: '15d 8h 32m',
    lastSync: '2 minutes ago',
    version: '1.2.3'
  };
};

export const getServicesStatus = async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return [
    { name: 'Banking Node', type: 'Node', status: 'running' },
    { name: 'Pool Service', type: 'Pool', status: 'running' },
    { name: 'Exchange API', type: 'Exchange', status: 'running' },
    { name: 'Validator Service', type: 'Validator', status: 'running' }
  ];
};

export const getNetworkStatus = async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return {
    connectionType: 'Wired Ethernet',
    status: 'online',
    ipAddress: '192.168.1.100',
    bandwidth: '100 Mbps',
    latency: '12 ms'
  };
};

export const getSystemResources = async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Simulate varying resource usage
  const baseCpu = 35;
  const baseMemory = 42;
  const baseDisk = 28;
  
  return {
    cpuUsage: baseCpu + Math.floor(Math.random() * 10),
    memoryUsage: baseMemory + Math.floor(Math.random() * 10),
    diskUsage: baseDisk + Math.floor(Math.random() * 5),
    temperature: 45 + Math.floor(Math.random() * 5)
  };
};
