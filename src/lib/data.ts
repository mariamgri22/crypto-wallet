import { WalletData, DataPoint, TimeRange } from '@/types';
import { format } from 'date-fns';

export const generateChartData = (
  balance: number,
  profitLoss: number,
  range: TimeRange
): DataPoint[] => {
  const configs = {
    '1H': { points: 12, hours: 1 / 12 },
    '6H': { points: 24, hours: 0.25 },
    '1D': { points: 24, hours: 1 },
    '1W': { points: 28, hours: 6 },
    '1M': { points: 30, hours: 24 },
    All: { points: 90, hours: 24 },
  };

  const { points, hours } = configs[range];

  const actualBalance = balance || 984.42;
  const actualProfitLoss = profitLoss || 223.43;

  const baseValue = actualBalance - actualProfitLoss;
  const data: DataPoint[] = [];

  for (let i = points - 1; i >= 0; i--) {
    const timestamp = Date.now() - i * hours * 3600000;
    const progress = 1 - i / points;
    const trend = actualProfitLoss * progress;
    const noise = (Math.random() - 0.5) * actualBalance * 0.02;
    const value = Math.max(0, baseValue + trend + noise);

    data.push({
      timestamp,
      date: format(timestamp, 'MMM d, HH:mm'),
      value: parseFloat(value.toFixed(2)),
    });
  }

  return data;
};
