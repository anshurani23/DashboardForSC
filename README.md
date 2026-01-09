# SC Node Dashboards

Two separate React.js dashboards for managing and monitoring SC Node (Sovereign Circle Node) infrastructure.

## Overview

The SC Node (Sovereign Circle Node) is a low-cost, self-hosted mini-PC setup designed to run basic banking infrastructure (nodes, pools, exchanges, etc.) for its owner and members. Its successful operation depends on a constant connection with a bigger, more complete, node (i.e. "SC Cluster" Node) with technical support readily available.

## Dashboards

### 1. SC Node Dashboard (`/node-dashboard`)
Designed for individual SC Node owners to monitor their local node:
- **Node Status**: Connection status with SC Cluster, node ID, uptime, last sync
- **Network Status**: Ethernet connection status, IP address, bandwidth
- **System Resources**: CPU, memory, disk usage with visual progress bars
- **Running Services**: List of active services (nodes, pools, exchanges, validators)
- **Technical Support**: Quick access to support and documentation

### 2. SC Cluster Dashboard (`/cluster-dashboard`)
Designed for monitoring multiple SC Nodes from the cluster perspective:
- **Cluster Overview**: Total nodes, connected/disconnected counts, overall health
- **Support Requests**: Active support requests from nodes
- **Nodes Table**: Detailed view of all connected SC Nodes with:
  - Node ID and location
  - Connection status
  - Active services count
  - Uptime and last sync time
  - Quick actions (view, support, settings)
- **Filtering**: Filter nodes by status (all, connected, disconnected, warnings)

## Features

- ✅ Modern, responsive UI with gradient design
- ✅ Real-time status indicators with color coding
- ✅ Auto-refresh every 5 seconds
- ✅ Mock data services (ready to be replaced with actual APIs)
- ✅ React Router for navigation between dashboards
- ✅ Mobile-friendly responsive design

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
sc_node/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   └── Navigation.css
│   ├── dashboards/
│   │   ├── SCNodeDashboard.js
│   │   ├── SCClusterDashboard.js
│   │   └── Dashboard.css
│   ├── services/
│   │   ├── nodeDataService.js
│   │   └── clusterDataService.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Customization

### Connecting to Real APIs

Replace the mock data services in `src/services/` with actual API calls:

- `nodeDataService.js` - Connect to your SC Node API
- `clusterDataService.js` - Connect to your SC Cluster API

### Styling

The dashboards use CSS modules. Modify `Dashboard.css` and `Navigation.css` to customize the appearance.

## Technologies Used

- React 18.2.0
- React Router DOM 6.20.0
- CSS3 (with modern features like gradients, flexbox, grid)

## License

This project is part of the SC Node repository for Sovereign Circle owners.
