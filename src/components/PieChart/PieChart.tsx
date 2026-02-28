'use client';

import {
  PieChart as RePieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import styles from './PieChart.module.css';

const COLORS = ['#166534', '#16a34a', '#22c55e', '#0ea5e9', '#d97706', '#8b5cf6', '#ef4444'];

export interface PieChartItem {
  name: string;
  value: number;
  color?: string;
}

export interface PieChartProps {
  data: PieChartItem[];
  /** Render as donut chart with a hollow center */
  donut?: boolean;
  height?: number;
  showLegend?: boolean;
  showTooltip?: boolean;
  className?: string;
}

export function PieChart({
  data,
  donut = false,
  height = 300,
  showLegend = true,
  showTooltip = true,
  className = '',
}: PieChartProps) {
  return (
    <div className={`${styles.root} ${className}`} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RePieChart>
          {showTooltip && (
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                fontSize: '13px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.08)',
              }}
            />
          )}
          {showLegend && (
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '13px' }} />
          )}
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={donut ? '52%' : 0}
            outerRadius="72%"
            paddingAngle={donut ? 3 : 1}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry, i) => (
              <Cell key={`cell-${i}`} fill={entry.color ?? COLORS[i % COLORS.length]} />
            ))}
          </Pie>
        </RePieChart>
      </ResponsiveContainer>
    </div>
  );
}
