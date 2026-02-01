import { useMemo, useState, useTransition } from 'react';
import { DataPoint, TimeRange } from '@/types';

export function useProfitChart(
  data: DataPoint[],
  range: TimeRange,
  onRangeChange: (range: TimeRange) => void
) {
  const [hoveredPoint, setHoveredPoint] = useState<DataPoint | null>(null);
  const [activeRange, setActiveRange] = useState<TimeRange>(range);
  const [, startTransition] = useTransition();

  if (activeRange !== range) {
    setActiveRange(range);
  }

  const currentPoint = hoveredPoint ?? data[data.length - 1];

  const baseValue = data[0]?.value ?? 0;

  const profitLoss = useMemo(
    () => (currentPoint?.value ?? 0) - baseValue,
    [currentPoint?.value, baseValue]
  );

  const isPositive = profitLoss >= 0;

  const changeRange = (next: TimeRange) => {
    startTransition(() => {
      setActiveRange(next);
      onRangeChange(next);
    });
  };

  return {
    activeRange,
    hoveredPoint,
    setHoveredPoint,
    currentPoint,
    profitLoss,
    isPositive,
    changeRange,
  };
}
