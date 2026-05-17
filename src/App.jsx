import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Converter from './components/Converter';
import ChartsSection from './components/ChartsSection';
import CurrencyTable from './components/CurrencyTable';
import { useExchangeRates } from './hooks/useExchangeRates';
import { AlertCircle } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem('valutaTheme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  );

  const { rates, baseCurrency, updateBaseCurrency, loading, error, lastUpdated } = useExchangeRates('USD');

  useEffect(() => {
    localStorage.setItem('valutaTheme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Subtle Grainy Background Pattern */}
      <div className="fixed inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none -z-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      <div className="max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8">
        <header className="mb-12">
          <Navbar lastUpdated={lastUpdated} theme={theme} toggleTheme={toggleTheme} />
          
          <div className="mt-12 text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Valuta Kurslari <span className="text-accent-500">Markazi</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Dunyo valyutalarining real vaqt rejimidagi kurslari va qulay konvertatsiya vositalari.
            </p>
          </div>
        </header>

        {error && (
          <div className="mb-8 p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 flex items-center gap-3 text-red-600 dark:text-red-400 max-w-3xl mx-auto">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="font-medium text-sm">{error}</p>
          </div>
        )}

        <main className="space-y-12">
          {/* Top Section: Converter and Trends */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <Converter 
                rates={rates} 
                baseCurrency={baseCurrency} 
                updateBaseCurrency={updateBaseCurrency} 
              />
            </div>
            <div className="lg:col-span-7">
              <ChartsSection 
                rates={rates}
                baseCurrency={baseCurrency}
              />
            </div>
          </section>

          {/* Bottom Section: Full Market Table */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Bozor Kurslari</h2>
              <div className="h-px flex-grow mx-6 bg-slate-200 dark:bg-slate-800 hidden md:block"></div>
            </div>
            <CurrencyTable 
              rates={rates}
              baseCurrency={baseCurrency}
            />
          </section>
        </main>

        <footer className="mt-20 py-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Valuta Kursi — Odamlar tomonidan, odamlar uchun yaratilgan.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
