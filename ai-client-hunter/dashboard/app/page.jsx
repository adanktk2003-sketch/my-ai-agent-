"use client";

import React, { useState, useEffect } from 'react';
import StatCards from '../components/StatCards';
import LeadTable from '../components/LeadTable';
import Charts from '../components/Charts';
import { apiService } from '../services/api';
import { RefreshCw, PlayCircle } from 'lucide-react';

export default function DashboardOverview() {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Mock stats locally since backend API requires running pipeline
      const leadsData = await apiService.getLeads();
      setLeads(leadsData.leads || []);
      
      // Calculate simple stats dynamically if no dedicated stats endpoint
      const list = leadsData.leads || [];
      const derivedStats = {
        total: list.length,
        byCategory: {
          qualified: list.filter(l => l.category === 'Qualified Lead').length,
          potential: list.filter(l => l.category === 'Potential Lead').length,
          lowValue: list.filter(l => l.category === 'Low Value Lead').length
        },
        byPlatform: {
          Shopee: list.filter(l => l.platform === 'Shopee').length,
          TikTok: list.filter(l => l.platform === 'TikTok').length
        }
      };
      setStats(derivedStats);
    } catch (err) {
      console.warn("API not reachable yet, waiting for backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTriggerPipeline = async () => {
    try {
      await apiService.triggerScrape();
      alert('Autonomous pipeline triggered! Check backend logs.');
      setTimeout(fetchData, 2000);
    } catch (error) {
      alert('Failed to trigger pipeline via API.');
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Executive Dashboard</h1>
          <p className="text-slate-500 mt-1">Real-time performance metrics for autonomous outreach</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleTriggerPipeline}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 border border-blue-700 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
          >
            <PlayCircle className="w-4 h-4" />
            Trigger Pipeline Run
          </button>
          <button 
            onClick={fetchData} 
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm text-sm font-medium"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {!loading ? (
        <>
          <StatCards stats={stats} />
          <Charts leads={leads} />
          <LeadTable leads={leads} />
        </>
      ) : (
        <div className="flex justify-center items-center h-64">
           <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
}
