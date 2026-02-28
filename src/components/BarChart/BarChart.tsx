'use client';

import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import styles from './BarChart.module.css';

const COLORS = ['#166534', '#16a34a', '#22c55e', '#0ea5e9', '#d97706', '#8b5cf6', '#ef4444'];

export interface BarChartSeries {
  key: string;
  /** Label shown in tooltip and legend */
  label?: string;
  color?: string;
}

export interface BarChartProps {
  data: Record<string, string | number>[];
  series: BarChartSeries[];
  /** Key in data used for the X axis categories */
  xKey?: string;
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  className?: string;
}

export function BarChart({
  data,
  series,
  xKey = 'name',
  height = 300,
  showGrid = true,
  showLegend = false,
  showTooltip = true,
  className = '',
}: BarChartProps) {
  return (
    <div className={`${styles.root} ${className}`} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ReBarChart data={data} barCategoryGap="32%" barGap={4}>
          {showGrid && (
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
          )}
          <XAxis
            dataKey={xKey}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                fontSize: '13px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.08)',
              }}
              cursor={{ fill: '#f3f4f6' }}
            />
          )}
          {showLegend && (
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '13px' }} />
          )}
          {series.map((s, i) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.label ?? s.key}
              fill={s.color ?? COLORS[i % COLORS.length]}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  );
}
