import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import SCNodeDashboard from './dashboards/SCNodeDashboard';
import SCClusterDashboard from './dashboards/SCClusterDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<Navigate to="/node-dashboard" replace />} />
          <Route path="/node-dashboard" element={<SCNodeDashboard />} />
          <Route path="/cluster-dashboard" element={<SCClusterDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
