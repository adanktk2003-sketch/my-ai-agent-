"use client";

import React, { useState, useEffect } from 'react';
import LeadTable from '../../components/LeadTable';
import { apiService } from '../../services/api';
import { Target, RefreshCw } from 'lucide-react';

export default function QualifiedLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await apiService.getQualifiedLeads();
      setLeads(data.leads || []);
    } catch (err) {
      console.warn("API not reachable yet, waiting for backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOutreach = async () => {
    try {
      await apiService.triggerOutreach();
      alert('Outreach job triggered! Check backend logs.');
      setTimeout(fetchData, 2000);
    } catch (err) {
      alert('Failed to trigger outreach.');
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <Target className="w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Qualified Leads</h1>
          </div>
          <p className="text-slate-500 mt-1">High-priority targets ready for immediate autonomous outreach</p>
        </div>
        
        <button 
          onClick={fetchData} 
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm text-sm font-medium"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh List
        </button>
      </div>

      {!loading ? (
        <div className="h-[calc(100vh-200px)]">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 mb-8 text-white shadow-lg flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-1">Ready for Action</h3>
              <p className="text-blue-100/80 max-w-xl">
                You have {leads.length} pre-qualified leads waiting. The autonomous engine can handle outreach for them.
              </p>
            </div>
            <button 
              onClick={handleOutreach}
              className="bg-white text-blue-600 flex items-center gap-2 px-6 py-3 rounded-xl font-bold shadow-sm hover:scale-105 transition-transform"
            >
              Force Launch Campaign 🚀
            </button>
          </div>

          <LeadTable leads={leads} />
        </div>
      ) : (
        <div className="flex justify-center items-center h-64">
           <div className="w-8 h-8 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
}
