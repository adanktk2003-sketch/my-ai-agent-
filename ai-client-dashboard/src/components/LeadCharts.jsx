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

export default function LeadCharts({ leads }) {
  if (!leads || leads.length === 0) return null;

  // Calculate score distribution
  const scoreRanges = {
    '0-40': leads.filter(l => l.score <= 40).length,
    '41-60': leads.filter(l => l.score > 40 && l.score <= 60).length,
    '61-80': leads.filter(l => l.score > 60 && l.score <= 80).length,
    '81-100': leads.filter(l => l.score > 80).length,
  };

  const barData = {
    labels: ['0-40', '41-60', '61-80', '81-100 (HQ)'],
    datasets: [
      {
        label: 'Number of Leads',
        data: Object.values(scoreRanges),
        backgroundColor: [
          'rgba(244, 63, 94, 0.8)', // rose
          'rgba(245, 158, 11, 0.8)', // amber
          'rgba(59, 130, 246, 0.8)', // blue
          'rgba(16, 185, 129, 0.8)', // emerald
        ],
        borderRadius: 6,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
        grid: { color: 'rgba(0, 0, 0, 0.04)' }
      },
      x: {
        grid: { display: false }
      }
    },
  };

  // Calculate platform breakdown
  const shopeeCount = leads.filter(l => l.platform === 'Shopee').length;
  const tiktokCount = leads.filter(l => l.platform === 'TikTok').length;

  const doughnutData = {
    labels: ['Shopee', 'TikTok Shop'],
    datasets: [
      {
        data: [shopeeCount, tiktokCount],
        backgroundColor: [
          'rgba(249, 115, 22, 0.8)', // orange for Shopee
          'rgba(15, 23, 42, 0.8)',   // dark slate for TikTok
        ],
        borderWidth: 0,
        hoverOffset: 4
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 20, usePointStyle: true, boxWidth: 8 }
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div className="lg:col-span-2 glass-card p-6 min-h-[300px] flex flex-col">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Score Distribution</h3>
        <div className="flex-1 relative">
          <Bar data={barData} options={barOptions} />
        </div>
      </div>
      
      <div className="glass-card p-6 min-h-[300px] flex flex-col">
        <h3 className="text-lg font-bold text-slate-800 mb-6 text-center">Platform Breakdown</h3>
        <div className="flex-1 relative pb-4">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
}
