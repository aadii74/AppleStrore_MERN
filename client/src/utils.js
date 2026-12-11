export const formatINR = (value) =>
  `₹${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

export const formatMoney = (value) => `₹${Number(value || 0).toFixed(2)}`;
