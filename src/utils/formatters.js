/**
 * Format a number with specified decimal places
 * @param {number} n - The number to format
 * @param {number} d - Number of decimal places
 * @returns {string} Formatted number string
 */
export const fmt = (n, d = 2) => {
  if (n === null || n === undefined || !isFinite(n)) return "0";
  return Number(n).toLocaleString(undefined, {
    maximumFractionDigits: d,
    minimumFractionDigits: 0
  });
};

/**
 * Format a number with fixed decimal places
 * @param {number} n - The number to format
 * @param {number} d - Number of decimal places
 * @returns {string} Formatted number string
 */
export const fmtFixed = (n, d) => {
  if (n === null || n === undefined || !isFinite(n)) return (0).toFixed(d);
  return Number(n).toFixed(d);
};

/**
 * Format a number as currency (USD)
 * @param {number} n - The number to format
 * @returns {string} Formatted currency string
 */
export const fmtCurrency = (n) => {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(n);
  } catch (e) {
    return `${Number(n).toLocaleString()}`;
  }
};
