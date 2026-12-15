"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { MonthlyPoint } from "@/features/dashboard/chart-data";
import {
  barCursor,
  gridProps,
  legendProps,
  tooltipProps,
  xAxisProps,
  yAxisProps,
} from "@/features/dashboard/chart-style";
import { ChartShell } from "@/features/dashboard/components/chart-shell";

type MonthlyComparisonChartProps = {
  data: MonthlyPoint[];
  isLoading?: boolean;
};

export function MonthlyComparisonChart({ data, isLoading }: MonthlyComparisonChartProps) {
  const isEmpty =
    !isLoading && data.every((d) => d.receita === 0 && d.despesa === 0);

  return (
    <ChartShell
      title="Comparativo Mensal"
      description="Receita versus despesa por mês"
      isLoading={isLoading}
      isEmpty={isEmpty}
      height={300}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid {...gridProps} />
          <XAxis {...xAxisProps} />
          <YAxis {...yAxisProps} />
          <Tooltip cursor={barCursor} {...tooltipProps} />
          <Legend {...legendProps} />
          <Bar dataKey="receita" fill="rgb(var(--success))" radius={[6, 6, 0, 0]} />
          <Bar dataKey="despesa" fill="rgb(var(--danger))" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartShell>
  );
}
