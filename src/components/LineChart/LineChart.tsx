'use client';

import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import styles from './LineChart.module.css';

const COLORS = ['#166534', '#16a34a', '#22c55e', '#0ea5e9', '#d97706', '#8b5cf6', '#ef4444'];

export interface LineChartSeries {
  key: string;
  /** Label shown in tooltip and legend */
  label?: string;
  color?: string;
}

export interface LineChartProps {
  data: Record<string, string | number>[];
  series: LineChartSeries[];
  /** Key in data used for the X axis */
  xKey?: string;
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  /** Use monotone curve interpolation instead of linear */
  curved?: boolean;
  className?: string;
}

export function LineChart({
  data,
  series,
  xKey = 'name',
  height = 300,
  showGrid = true,
  showLegend = false,
  showTooltip = true,
  curved = true,
  className = '',
}: LineChartProps) {
  return (
    <div className={`${styles.root} ${className}`} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ReLineChart data={data}>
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
            />
          )}
          {showLegend && (
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '13px' }} />
          )}
          {series.map((s, i) => {
            const color = s.color ?? COLORS[i % COLORS.length];
            return (
              <Line
                key={s.key}
                type={curved ? 'monotone' : 'linear'}
                dataKey={s.key}
                name={s.label ?? s.key}
                stroke={color}
                strokeWidth={2}
                dot={{ r: 3, fill: color, strokeWidth: 0 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
            );
          })}
        </ReLineChart>
      </ResponsiveContainer>
    </div>
  );
}
