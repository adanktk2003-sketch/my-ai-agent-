"use client";

import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Charts({ leads }) {
  if (!leads || leads.length === 0) return null;

  const qualified = leads.filter(l => l.category === 'Qualified Lead').length;
  const potential = leads.filter(l => l.category === 'Potential Lead').length;
  const lowValue = leads.filter(l => l.category === 'Low Value Lead').length;

  const shopee = leads.filter(l => l.platform === 'Shopee').length;
  const tiktok = leads.filter(l => l.platform === 'TikTok').length;

  const scoreData = {
    labels: ['Qualified (>70)', 'Potential (50-70)', 'Low Value (<50)'],
    datasets: [
      {
        label: 'Lead Score Distribution',
        data: [qualified, potential, lowValue],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)', // Emerald
          'rgba(245, 158, 11, 0.8)', // Amber
          'rgba(244, 63, 94, 0.8)',  // Rose
        ],
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: false }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { grid: { display: false } }
    }
  };

  const platformData = {
    labels: ['Shopee', 'TikTok Shop'],
    datasets: [
      {
        data: [shopee, tiktok],
        backgroundColor: ['rgba(249, 115, 22, 0.8)', 'rgba(15, 23, 42, 0.8)'],
        borderWidth: 0,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' }
    },
    cutout: '70%'
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div className="glass-card p-6 lg:col-span-2 shadow-sm border border-slate-100 bg-white">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          Lead Category Breakdown
        </h3>
        <div className="h-64">
          <Bar data={scoreData} options={chartOptions} />
        </div>
      </div>
      
      <div className="glass-card p-6 shadow-sm border border-slate-100 bg-white">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          Platform Distribution
        </h3>
        <div className="h-64 flex items-center justify-center">
          <Doughnut data={platformData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
}
