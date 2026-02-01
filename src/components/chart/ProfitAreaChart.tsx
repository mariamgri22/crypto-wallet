import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { DataPoint } from '@/types';

interface Props {
  data: DataPoint[];
  isPositive: boolean;
  onHover: (point: DataPoint | null) => void;
}

export function ProfitAreaChart({ data, isPositive, onHover }: Props) {
  const color = isPositive ? '#f97316' : '#ef4444';

  return (
    <div className="relative h-[88px] rounded-2xl">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          onMouseMove={(state) => {
            const index = state?.activeTooltipIndex;

            if (typeof index === 'string' && data[Number(index)]) {
              onHover(data[Number(index)]);
            }
          }}
          onMouseLeave={() => onHover(null)}
        >
          <defs>
            <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0.05} />
            </linearGradient>
          </defs>

          <XAxis hide />
          <YAxis hide domain={['auto', 'auto']} />

          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill="url(#chart-gradient)"
            dot={false}
            activeDot={{ r: 4 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
