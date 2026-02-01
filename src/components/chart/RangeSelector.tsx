import { motion } from 'framer-motion';
import { TimeRange } from '@/types';

const RANGES: TimeRange[] = ['1H', '6H', '1D', '1W', '1M', 'All'];

interface Props {
  activeRange: TimeRange;
  onChange: (range: TimeRange) => void;
}

export function RangeSelector({ activeRange, onChange }: Props) {
  return (
    <div className="flex gap-2 text-xs">
      {RANGES.map((r) => (
        <motion.button
          key={r}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChange(r)}
          className={`px-3 py-1 rounded-lg transition-colors ${
            r === activeRange ? 'bg-orange-100 text-orange-600' : 'text-gray-400 hover:bg-gray-100'
          }`}
        >
          {r}
        </motion.button>
      ))}
    </div>
  );
}
