import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardOverview from './pages/DashboardOverview';
import QualifiedLeads from './pages/QualifiedLeads';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardOverview />} />
        <Route path="/qualified" element={<QualifiedLeads />} />
        <Route path="/analytics" element={<Navigate to="/" replace />} />
        <Route path="/settings" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
