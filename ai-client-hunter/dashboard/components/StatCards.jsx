import React from 'react';
import { Users, Target, Activity, Archive } from 'lucide-react';

export default function StatCards({ stats }) {
  if (!stats) return null;

  const cards = [
    { title: 'Total Sellers Indexed', value: stats.total || 0, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Qualified Leads', value: stats.byCategory?.qualified || 0, icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { title: 'Potential Leads', value: stats.byCategory?.potential || 0, icon: Activity, color: 'text-amber-600', bg: 'bg-amber-100' },
    { title: 'Low Value Leads', value: stats.byCategory?.lowValue || 0, icon: Archive, color: 'text-rose-600', bg: 'bg-rose-100' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, idx) => (
        <div key={idx} className="glass-card p-6 flex flex-col justify-between group">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${card.bg} ${card.color}`}>
            <card.icon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">{card.title}</p>
            <h3 className="text-3xl font-bold text-slate-900">{card.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
