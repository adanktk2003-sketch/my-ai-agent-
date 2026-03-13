"use client";

import React, { useState } from 'react';
import { Mail, MessageCircle, Globe, Instagram, MoreHorizontal } from 'lucide-react';

export default function LeadTable({ leads }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState('All');

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.storeName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (lead.email && lead.email.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPlatform = platformFilter === 'All' || lead.platform === platformFilter;
    return matchesSearch && matchesPlatform;
  });

  const getScoreColor = (score) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 60) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Contacted': return <span className="badge badge-green">Contacted</span>;
      case 'Pending': return <span className="badge badge-yellow">Pending</span>;
      case 'Review': return <span className="badge badge-yellow">Review</span>;
      case 'Ignored': return <span className="badge badge-red">Ignored</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-slate-200/50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/40">
        <input 
          type="text" 
          placeholder="Search stores or emails..." 
          className="w-full sm:w-80 px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-white/80"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select 
          className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-white/80 outline-none cursor-pointer"
          value={platformFilter}
          onChange={(e) => setPlatformFilter(e.target.value)}
        >
          <option value="All">All Platforms</option>
          <option value="Shopee">Shopee</option>
          <option value="TikTok">TikTok</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50/50 text-slate-500 font-semibold uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-4">Store</th>
              <th className="px-6 py-4">Platform</th>
              <th className="px-6 py-4">AI Score</th>
              <th className="px-6 py-4">Status & Segment</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredLeads.map((lead) => (
              <tr key={lead._id || lead.storeName} className="hover:bg-blue-50/30 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-800 text-base">{lead.storeName}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                    <span className="text-amber-500">★ {lead.rating}</span>
                    <span>•</span>
                    <span>{(lead.followers || 0).toLocaleString()} fw</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    lead.platform === 'Shopee' ? 'bg-orange-100 text-orange-700' : 'bg-slate-200 text-slate-800'
                  }`}>
                    {lead.platform}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${getScoreColor(lead.score)}`} style={{ width: `${lead.score}%` }}></div>
                    </div>
                    <span className="font-bold text-slate-700">{lead.score}</span>
                  </div>
                </td>
                <td className="px-6 py-4 space-y-1">
                  <div className="font-medium text-slate-800 block mb-1">{lead.category}</div>
                  {getStatusBadge(lead.contactStatus)}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {filteredLeads.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                  No leads found matching your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
