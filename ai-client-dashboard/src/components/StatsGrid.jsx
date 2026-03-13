import React from 'react';
import { Users, Target, AlertCircle, Archive } from 'lucide-react';

export default function StatsGrid({ stats }) {
  if (!stats) return null;

  const cards = [
    {
      title: 'Total Sellers Indexed',
      value: stats.total,
      icon: Users,
      color: 'blue',
      trend: '+12% this week',
    },
    {
      title: 'Qualified Leads',
      value: stats.byCategory?.qualified || 0,
      icon: Target,
      color: 'emerald',
      trend: 'High Priority',
    },
    {
      title: 'Potential Leads',
      value: stats.byCategory?.potential || 0,
      icon: AlertCircle,
      color: 'amber',
      trend: 'Nurture Required',
    },
    {
      title: 'Low Value Leads',
      value: stats.byCategory?.lowValue || 0,
      icon: Archive,
      color: 'rose',
      trend: 'Archived',
    },
  ];

  const colorStyles = {
    blue: 'bg-blue-50 text-blue-600 ring-blue-100',
    emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    amber: 'bg-amber-50 text-amber-600 ring-amber-100',
    rose: 'bg-rose-50 text-rose-600 ring-rose-100',
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, i) => (
        <div key={i} className="glass-card p-6 flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-xl ring-1 ring-inset ${colorStyles[card.color]}`}>
              <card.icon className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-slate-500 text-sm font-medium mb-1">{card.title}</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-800">{card.value}</span>
          </div>
          <p className="text-xs font-semibold text-slate-400 mt-3 pt-3 border-t border-slate-100/60">
            {card.trend}
          </p>
        </div>
      ))}
    </div>
  );
}
