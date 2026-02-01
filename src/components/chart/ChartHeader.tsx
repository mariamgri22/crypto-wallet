import NumberFlow from '@number-flow/react';
import { DataPoint } from '@/types';

interface Props {
  profitLoss: number;
  isPositive: boolean;
  point?: DataPoint;
}

export function ChartHeader({ profitLoss, isPositive, point }: Props) {
  return (
    <div>
      <p className={`text-sm font-semibold mb-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? '▲' : '▼'} Profit / Loss
      </p>

      <NumberFlow
        value={profitLoss}
        format={{
          style: 'currency',
          currency: 'USD',
          signDisplay: 'always',
        }}
        className={`text-[40px] ${isPositive ? 'text-black' : 'text-red-600'}`}
      />

      <p className="text-sm text-gray-500 mt-2">{point?.date ?? ''}</p>
    </div>
  );
}
