import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import LeadsTable from '../components/LeadsTable';
import { leadService } from '../services/api';
import { Target, RefreshCw } from 'lucide-react';

export default function QualifiedLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await leadService.getAllLeads();
      const highValueLeads = data.leads ? data.leads.filter(l => l.category !== 'Low Value Lead') : [];
      setLeads(highValueLeads);
    } catch (err) {
      setError('Failed to fetch leads. Make sure the Node.js backend is running.');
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
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <Target className="w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">High Potential Leads</h1>
          </div>
          <p className="text-slate-500 mt-1">Potential and Qualified targets ready for outreach</p>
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

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 mb-8 font-medium">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-[calc(100vh-200px)]">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 mb-8 text-white shadow-lg shadow-blue-500/20">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">Ready for Action</h3>
                <p className="text-blue-100/80 max-w-xl">
                  You have {leads.length} high-potential leads ready for action.
                </p>
              </div>
              <button
                onClick={handleOutreach}
                className="bg-white text-blue-600 flex items-center gap-2 px-6 py-3 rounded-xl font-bold shadow-sm hover:scale-105 transition-transform"
              >
                Launch Campaign 🚀
              </button>
            </div>
          </div>

          <LeadsTable leads={leads} onOutreach={handleOutreach} />
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center h-64">
          <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500 font-medium animate-pulse">Loading target list...</p>
        </div>
      )}
    </Layout>
  );
}
