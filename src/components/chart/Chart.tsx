'use client';

import { motion } from 'framer-motion';
import { DataPoint, TimeRange } from '@/types';
import { ChartHeader } from './ChartHeader';
import { RangeSelector } from './RangeSelector';
import { ProfitAreaChart } from './ProfitAreaChart';
import { useProfitChart } from './hooks/useProfitChart';

interface Props {
  data: DataPoint[];
  range: TimeRange;
  onRangeChange: (range: TimeRange) => void;
}

export default function Chart({ data, range, onRangeChange }: Props) {
  const chart = useProfitChart(data, range, onRangeChange);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white/95 min-w-xl backdrop-blur-sm rounded-lg p-5 shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <ChartHeader
          profitLoss={chart.profitLoss}
          isPositive={chart.isPositive}
          point={chart.currentPoint}
        />

        <RangeSelector activeRange={chart.activeRange} onChange={chart.changeRange} />
      </div>

      <ProfitAreaChart data={data} isPositive={chart.isPositive} onHover={chart.setHoveredPoint} />
    </motion.div>
  );
}
