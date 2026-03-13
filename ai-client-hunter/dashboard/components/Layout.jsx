import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Target, Users, Settings } from 'lucide-react';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm hidden md:flex relative z-10">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 leading-tight">AI Hunter</h2>
            <p className="text-xs text-slate-500">SaaS Platform</p>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors font-medium hover:text-blue-600">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
          <Link href="/qualified" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors font-medium hover:text-blue-600">
            <Target className="w-5 h-5" /> Qualified Leads
          </Link>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 cursor-not-allowed font-medium">
            <Settings className="w-5 h-5" /> Settings
          </div>
        </nav>
        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-500 flex items-center justify-between border border-slate-100">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Pipeline Active</span>
          </div>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
