/**
 * API Service
 * Handles data fetching from ExchangeRate-API.
 */

const API_BASE_URL = 'https://open.er-api.com/v6/latest/';

/**
 * Fetch latest exchange rates for a given base currency.
 * @param {string} base - Base currency code (e.g., 'USD').
 * @returns {Promise<Object>} The API response data.
 */
export const fetchRates = async (base = 'USD') => {
  try {
    const response = await fetch(`${API_BASE_URL}${base}`);
    if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    if (data.result !== 'success') {
        throw new Error('API returned unsuccessful response');
    }
    return data;
  } catch (error) {
    console.error('API Service Error:', error);
    throw error;
  }
};
