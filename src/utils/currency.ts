// Currency formatting utilities for Indian Rupees
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount / 100); // Convert paise to rupees
};

export const formatCurrencyCompact = (amount: number): string => {
  const rupees = amount / 100;
  
  if (rupees >= 10000000) { // 1 crore
    return `₹${(rupees / 10000000).toFixed(1)}Cr`;
  } else if (rupees >= 100000) { // 1 lakh
    return `₹${(rupees / 100000).toFixed(1)}L`;
  } else if (rupees >= 1000) { // 1 thousand
    return `₹${(rupees / 1000).toFixed(1)}K`;
  }
  
  return formatCurrency(amount);
};

export const parseCurrency = (value: string): number => {
  // Remove currency symbols and convert to paise
  const cleanValue = value.replace(/[₹,\s]/g, '');
  return Math.round(parseFloat(cleanValue) * 100);
};