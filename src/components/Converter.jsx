import React, { useState, useEffect } from 'react';
import { ArrowRightLeft } from 'lucide-react';

const Converter = ({ rates, baseCurrency, updateBaseCurrency }) => {
  const [amount, setAmount] = useState(1);
  const [toCurrency, setToCurrency] = useState('EUR');

  // Set default initial 'To' currency intelligently
  useEffect(() => {
    if (!rates) return;
    const available = Object.keys(rates);
    if (!available.includes(toCurrency) && available.length > 0) {
      if (available.includes('UZS')) setToCurrency('UZS');
      else if (available.includes('EUR')) setToCurrency('EUR');
      else setToCurrency(available[1] || available[0]);
    }
  }, [rates, toCurrency]);

  const handleSwap = () => {
    const prevTo = toCurrency;
    setToCurrency(baseCurrency);
    updateBaseCurrency(prevTo);
  };

  const getConvertedAmount = () => {
    if (!rates || !rates[toCurrency]) return 0;
    // The rates map is relative to `baseCurrency` hook
    const rate = rates[toCurrency];
    return (amount * rate).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    });
  };

  const getExchangeRateInfo = () => {
    if (!rates || !rates[toCurrency]) return '---';
    return `1 ${baseCurrency} = ${rates[toCurrency].toFixed(4)} ${toCurrency}`;
  };

  if (!rates || Object.keys(rates).length === 0) {
    return (
      <div className="glass p-6 rounded-2xl flex items-center justify-center min-h-[300px]">
        <div className="animate-pulse flex items-center space-x-2 text-slate-400">
          <span>Loading Converter...</span>
        </div>
      </div>
    );
  }

  const currencies = Object.keys(rates);

  return (
    <div className="surface-card p-6 md:p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-accent-50 dark:bg-accent-500/10 text-accent-500">
          <ArrowRightLeft className="w-5 h-5" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Konvertatsiya</h2>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Sizda bor</label>
          <div className="flex gap-3">
            <div className="relative flex-grow">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-lg font-medium focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none transition-all"
                placeholder="0.00"
              />
            </div>
            <select
              value={baseCurrency}
              onChange={(e) => updateBaseCurrency(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 font-bold text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none cursor-pointer"
            >
              {currencies.map(curr => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-center -my-3 relative z-10">
          <button
            onClick={handleSwap}
            className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-slate-500 hover:text-accent-500 hover:border-accent-500 shadow-sm hover:shadow-md transition-all active:scale-95"
          >
            <ArrowRightLeft className="w-5 h-5 rotate-90" />
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Siz olasiz</label>
          <div className="flex gap-3">
            <div className="relative flex-grow">
              <input
                type="text"
                readOnly
                value={getConvertedAmount()}
                className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-lg font-bold text-accent-600 dark:text-accent-500"
              />
            </div>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full appearance-none bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium cursor-pointer"
            >
              {currencies.map((cur) => (
                <option key={cur} value={cur}>{cur}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Result Display */}
      <div className="mt-4 pt-6 border-t border-slate-200 dark:border-slate-700 text-center flex flex-col items-center">
        <div className="text-4xl md:text-5xl font-bold tracking-tight text-slate-800 dark:text-white mb-2">
          {getConvertedAmount()} <span className="text-2xl text-slate-500 dark:text-slate-400 font-medium">{toCurrency}</span>
        </div>
        <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {getExchangeRateInfo()}
        </div>
      </div>
    </div>
  );
};

export default Converter;
