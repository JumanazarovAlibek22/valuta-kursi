import React, { useState, useEffect } from 'react';
import { Search, TrendingDown, TrendingUp } from 'lucide-react';
import FavoriteButton from './FavoriteButton';

const getFlagEmoji = (currencyCode) => {
  const code = currencyCode.substring(0, 2);
  if (code === 'XA') return '🌍';
  return String.fromCodePoint(...code.split('').map(c => c.charCodeAt(0) + 127397));
};

const CurrencyTable = ({ rates, baseCurrency }) => {
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem('valutaFavorites') || '["EUR", "GBP", "JPY", "UZS", "RUB"]');
  });

  useEffect(() => {
    localStorage.setItem('valutaFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (currency) => {
    setFavorites(prev => 
      prev.includes(currency) ? prev.filter(c => c !== currency) : [...prev, currency]
    );
  };

  const filteredRates = Object.keys(rates || {})
    .filter(c => c.toLowerCase().includes(search.toLowerCase()) && c !== baseCurrency)
    .sort((a, b) => {
      const aFav = favorites.includes(a);
      const bFav = favorites.includes(b);
      if (aFav !== bFav) return bFav ? 1 : -1;
      return a.localeCompare(b);
    });

  if (!rates) return null;

  return (
    <div className="surface-card flex flex-col h-full">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white dark:bg-slate-900 z-10">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Valyutani izlash..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 transition-all text-sm"
          />
        </div>
      </div>

      <div className="overflow-auto flex-grow">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-slate-50 dark:bg-slate-800/50 z-20">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Valyuta</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kurs</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Sotib olish</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredRates.map((currency) => {
              const rate = rates[currency];
              return (
                <tr 
                  key={currency} 
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-400 text-xs">
                        {currency.substring(0, 2)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{currency}</div>
                        <div className="text-[10px] text-slate-500 uppercase font-medium">Dunyo valyutasi</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                      {rate.toFixed(4)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>0.12%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <FavoriteButton 
                      isFavorite={favorites.includes(currency)} 
                      toggleFavorite={() => toggleFavorite(currency)} 
                    />
                  </td>
                </tr>
              );
            })}
            {filteredRates.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                  Valyuta topilmadi "{search}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CurrencyTable;
