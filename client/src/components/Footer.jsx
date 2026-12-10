import React from 'react';
import { Car, ShieldCheck, Lock } from 'lucide-react';

// Reusable footer displaying system information, demo accounts, and academic project metadata
export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                <Car className="w-5 h-5" />
              </div>
              <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Vehicle Parking Management System
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md">
              Three-tier full-stack platform across four Bengaluru hubs offering 10s live slot sync, atomic conflict locking, and portrait A5 PDF QR passes.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>4 Hubs · 130 Slots</span>
              </span>
              <span className="flex items-center gap-1">
                <Lock className="w-4 h-4 text-indigo-500" />
                <span>Atomic 409 Mutex Lock</span>
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Seeded Bengaluru Hubs</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li>MG Road Central Parking</li>
              <li>Indiranagar 100ft Hub</li>
              <li>Koramangala 5th Block</li>
              <li>Whitefield ITPL Parkade</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Demo Credentials</h4>
            <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
              <p><strong className="text-slate-700 dark:text-slate-300">Driver:</strong> driver@vpms.in / User@123</p>
              <p><strong className="text-slate-700 dark:text-slate-300">Admin:</strong> admin@vpms.in / Admin@123</p>
            </div>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Vehicle Parking Management System · Dept. of CSE, EPCET</p>
          <p>24CS51 Software Engineering &amp; Project Management · Incremental Process Model</p>
        </div>
      </div>
    </footer>
  );
}
