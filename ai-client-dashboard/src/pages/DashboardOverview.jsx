import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import StatsGrid from '../components/StatsGrid';
import LeadsTable from '../components/LeadsTable';
import LeadCharts from '../components/LeadCharts';
import { leadService } from '../services/api';
import { RefreshCw } from 'lucide-react';

export default function DashboardOverview() {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [leadsData, statsData] = await Promise.all([
        leadService.getAllLeads(),
        leadService.getStats()
      ]);
      setLeads(leadsData.leads || []);
      setStats(statsData.stats || null);
    } catch (err) {
      setError('Failed to fetch dashboard data. Make sure the Node.js backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOutreach = async () => {
    try {
      await leadService.triggerOutreach();
      await fetchData(); // Refresh data after outreach
    } catch (err) {
      alert('Failed to trigger outreach: ' + err.message);
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Overview</h1>
          <p className="text-slate-500 mt-1">Real-time performance metrics and lead status</p>
        </div>
        
        <button 
          onClick={fetchData} 
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm text-sm font-medium"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh Data
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 mb-8 font-medium">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <StatsGrid stats={stats} />
          <LeadCharts leads={leads} />
          
          <div className="mt-8">
            <h2 className="text-xl font-bold text-slate-800 mb-4">All Identified Leads</h2>
            <LeadsTable leads={leads} onOutreach={handleOutreach} />
          </div>
        </div>
      )}
      
      {loading && (
        <div className="flex flex-col items-center justify-center h-64">
           <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
           <p className="text-slate-500 font-medium animate-pulse">Loading intelligence...</p>
        </div>
      )}
    </Layout>
  );
}
