import React from 'react';
import { TrendingUp, Moon, Sun, Clock } from 'lucide-react';

const Navbar = ({ lastUpdated, theme, toggleTheme }) => {
  return (
    <nav className="flex items-center justify-between py-4 border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-3">
        <div className="bg-slate-900 dark:bg-white p-2 rounded-xl">
          <TrendingUp className="w-6 h-6 text-white dark:text-slate-900" />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Valuta<span className="font-light">Kursi</span></span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
          <Clock className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Yangilangan: {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : 'Yuklanmoqda...'}
          </span>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
