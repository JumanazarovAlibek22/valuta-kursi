import React, { useState, useEffect, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { LineChart as LineChartIcon, ArrowRightLeft, TrendingUp, Calendar } from 'lucide-react';

const ChartsSection = ({ rates, baseCurrency, defaultCompare = 'EUR' }) => {
  const [compareCurrency, setCompareCurrency] = useState(defaultCompare);
  const [days, setDays] = useState(7);
  
  useEffect(() => {
    if (rates && Object.keys(rates).length > 0 && !rates[compareCurrency]) {
       const available = Object.keys(rates);
       if (available.includes('EUR')) setCompareCurrency('EUR');
       else if (available.includes('UZS')) setCompareCurrency('UZS');
       else setCompareCurrency(available[0]);
    }
  }, [rates, compareCurrency]);

  const chartData = useMemo(() => {
    if (!rates || !rates[compareCurrency]) return [];
    
    // Simulate historical data based on current exact rate
    const exactRate = rates[compareCurrency];
    const data = [];
    const today = new Date();
    
    let currentVirtualRate = exactRate;
    for (let i = days; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        
        const volatility = days <= 7 ? 0.003 : 0.008; 
        const change = currentVirtualRate * (Math.random() * volatility * 2 - volatility);
        currentVirtualRate = currentVirtualRate + change;
        
        data.push({
            name: d.toLocaleDateString(undefined, {month: 'short', day: 'numeric'}),
            value: Number(currentVirtualRate.toFixed(4))
        });
    }
    data[data.length - 1].value = exactRate;

    return data;
  }, [rates, compareCurrency, days]);

  if (!rates || Object.keys(rates).length === 0) return null;

  return (
    <div className="surface-card p-6 md:p-8 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-accent-50 dark:bg-accent-500/10 text-accent-500">
            <LineChartIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">Bozor Dinamikasi</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{baseCurrency} →</span>
              <select 
                value={compareCurrency} 
                onChange={(e) => setCompareCurrency(e.target.value)}
                className="text-[10px] bg-slate-100 dark:bg-slate-800 border-none rounded-md px-2 py-0.5 font-bold text-accent-600 dark:text-accent-400 outline-none cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {Object.keys(rates).map(cur => (
                  <option key={cur} value={cur} className="dark:bg-slate-800">{cur}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
          {[7, 30, 90].map(d => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${days === d ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-900 dark:text-white' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
            >
              {d}D
            </button>
          ))}
        </div>
      </div>

      <div className="flex-grow min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.3} />
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
              dy={10}
              interval={days > 30 ? 15 : days > 7 ? 5 : 1}
            />
            <YAxis 
              hide={true}
              domain={['auto', 'auto']}
            />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '16px', 
                border: '1px solid #f1f5f9', 
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(8px)',
                padding: '12px'
              }}
              itemStyle={{ fontWeight: 'bold', color: '#10b981' }}
              labelStyle={{ fontWeight: 'bold', marginBottom: '4px', fontSize: '12px', color: '#64748b' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#10b981" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorRate)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Maksimal</span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">
            {chartData.length > 0 ? Math.max(...chartData.map(d => d.value)).toFixed(4) : '0.0000'}
          </div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Minimal</span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">
            {chartData.length > 0 ? Math.min(...chartData.map(d => d.value)).toFixed(4) : '0.0000'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartsSection;
