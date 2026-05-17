import { useState, useEffect, useCallback } from 'react';
import { fetchRates } from '../services/api';

/**
 * Custom hook to manage exchange rates state, loading, and errors.
 */
export const useExchangeRates = (initialBase = 'USD', refreshIntervalMs = 300000) => {
  const [baseCurrency, setBaseCurrency] = useState(initialBase);
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const getRates = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      const data = await fetchRates(baseCurrency);
      setRates(data.rates);
      setLastUpdated(new Date(data.time_last_update_utc));
    } catch (err) {
      setError(err.message || 'Failed to connect to the rates service.');
    } finally {
      setLoading(false);
    }
  }, [baseCurrency]);

  // Initial Fetch & Base Currency changes
  useEffect(() => {
    getRates();
  }, [getRates]);

  // Auto-refresh logic
  useEffect(() => {
    if (!refreshIntervalMs) return;

    const intervalId = setInterval(() => {
      getRates(true); // silent update
    }, refreshIntervalMs);

    return () => clearInterval(intervalId);
  }, [getRates, refreshIntervalMs]);

  // Update base currency safely exposing the set function
  const updateBaseCurrency = (newBase) => {
    // If the new base is the same, no action
    if (newBase === baseCurrency) return;
    setBaseCurrency(newBase);
  };

  return {
    baseCurrency,
    updateBaseCurrency,
    rates,
    loading,
    error,
    lastUpdated,
    refreshRates: () => getRates(false)
  };
};
