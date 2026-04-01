import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, ChevronDown, MessageSquare } from 'lucide-react';
import { leadService } from '../services/api';

export default function LeadsTable({ leads, onOutreach }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'score', direction: 'desc' });
  const [isSending, setIsSending] = useState(false);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleOutreach = async () => {
    setIsSending(true);
    try {
      if (onOutreach) await onOutreach();
    } finally {
      setIsSending(false);
    }
  };

  const filteredLeads = useMemo(() => {
    let result = [...leads];

    // Search filter
    if (searchTerm) {
      result = result.filter(
        (lead) =>
          lead.storeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          lead.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Platform filter
    if (platformFilter !== 'All') {
      result = result.filter((lead) => lead.platform === platformFilter);
    }

    // Sort
    if (sortConfig !== null) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [leads, searchTerm, platformFilter, sortConfig]);

  const getBadgeClass = (category) => {
    if (category?.includes('Qualified')) return 'badge-green';
    if (category?.includes('Potential')) return 'badge-yellow';
    return 'badge-red';
  };

  const getPlatformClass = (platform) => {
    if (platform === 'Shopee') return 'bg-orange-100 text-orange-700 ring-1 ring-inset ring-orange-600/20';
    return 'bg-slate-100 text-slate-800 ring-1 ring-inset ring-slate-600/20';
  };

  return (
    <div className="glass-card flex flex-col h-full rounded-2xl overflow-hidden border border-slate-200/60 shadow-sm bg-white/80">
      {/* Table Header / Controls */}
      <div className="p-6 border-b border-slate-100/60 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/40">
        <div className="relative w-full sm:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            placeholder="Search stores or emails..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
          />
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm outline-none cursor-pointer"
          >
            <option value="All">All Platforms</option>
            <option value="Shopee">Shopee</option>
            <option value="TikTok">TikTok</option>
          </select>

          <button 
            onClick={handleOutreach}
            disabled={isSending}
            className="btn-primary disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4" />
            {isSending ? 'Sending...' : 'Trigger Outreach'}
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Store
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer group" onClick={() => handleSort('platform')}>
                <div className="flex items-center gap-1">
                  Platform
                  <ArrowUpDown className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer group" onClick={() => handleSort('score')}>
                <div className="flex items-center gap-1">
                  Score
                  <ArrowUpDown className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Status / Category
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Contact Info
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100/60 bg-white/40">
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="hover:bg-blue-50/50 transition-colors duration-200 group">
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-800">{lead.storeName}</div>
                  <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      ⭐ {lead.rating}
                    </span>
                    <span>•</span>
                    <span>{lead.followers.toLocaleString()} fw</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getPlatformClass(lead.platform)}`}>
                    {lead.platform}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${lead.score > 70 ? 'bg-emerald-500' : lead.score >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${lead.score}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-slate-700">{lead.score}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1.5">
                    <span className={`badge ${getBadgeClass(lead.category)}`}>
                      {lead.category.replace(' Lead', '')}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {lead.contactStatus === 'Contacted' ? 'Sent 📤' : lead.contactStatus || 'Pending'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-slate-600 font-medium">{lead.email || 'N/A'}</div>
                  <div className="text-xs text-slate-400 mt-1 truncate max-w-[150px]" title={lead.instagram || lead.website}>
                    {lead.instagram || lead.website || 'No social links'}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <a 
                    href={`https://wa.me/923070736647?text=Lead Info:%0AStore: ${encodeURIComponent(lead.storeName)}%0AEmail: ${encodeURIComponent(lead.email || 'N/A')}%0AOther: ${encodeURIComponent(lead.instagram || lead.website || 'N/A')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </td>
              </tr>
            ))}
            
            {filteredLeads.length === 0 && (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center">
                    <Search className="w-8 h-8 text-slate-300 mb-2" />
                    <p className="font-medium">No leads found matching your criteria.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Footer */}
      <div className="p-4 border-t border-slate-100/60 bg-slate-50/50 flex justify-between items-center text-sm text-slate-500 font-medium">
        <span>Showing {filteredLeads.length} of {leads.length} results</span>
      </div>
    </div>
  );
}
