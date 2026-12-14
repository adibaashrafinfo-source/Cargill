export const formatNumber = (value: number, unit: string = ''): string => {
  if (value === null || value === undefined || isNaN(value)) return '0';

  const absValue = Math.abs(value);

  if (absValue >= 10000000) {
    return `${(value / 10000000).toFixed(2)} Cr${unit ? ` ${unit}` : ''}`;
  }
  if (absValue >= 100000) {
    return `${(value / 100000).toFixed(2)} L${unit ? ` ${unit}` : ''}`;
  }
  if (absValue >= 1000) {
    return `${(value / 1000).toFixed(2)} K${unit ? ` ${unit}` : ''}`;
  }

  return `${value.toLocaleString('en-IN')}${unit ? ` ${unit}` : ''}`;
};

export const formatCurrency = (value: number, currency: string = 'BDT'): string => {
  if (value === null || value === undefined || isNaN(value)) return `৳0`;

  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (absValue >= 10000000) {
    return `${sign}৳${(absValue / 10000000).toFixed(2)} Cr`;
  }
  if (absValue >= 100000) {
    return `${sign}৳${(absValue / 100000).toFixed(2)} L`;
  }
  if (absValue >= 1000) {
    return `${sign}৳${(absValue / 1000).toFixed(2)} K`;
  }

  return `${sign}৳${absValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatDate = (date: string | Date, locale: string = 'en'): string => {
  const d = new Date(date);
  if (locale === 'bn') {
    return d.toLocaleDateString('bn-BD', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date: string | Date, locale: string = 'en'): string => {
  const d = new Date(date);
  if (locale === 'bn') {
    return d.toLocaleString('bn-BD', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatPercentage = (value: number): string => {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
};

export const formatWeight = (kg: number): string => {
  if (kg >= 1000) {
    return `${(kg / 1000).toFixed(2)} MT`;
  }
  return `${kg.toLocaleString('en-IN')} kg`;
};