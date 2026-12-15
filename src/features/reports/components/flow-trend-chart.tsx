"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { FlowPoint } from "@/features/dashboard/chart-data";
import {
  gridProps,
  legendProps,
  tooltipProps,
  xAxisProps,
  yAxisProps,
} from "@/features/dashboard/chart-style";
import { ChartShell } from "@/features/dashboard/components/chart-shell";

type FlowTrendChartProps = {
  data: FlowPoint[];
  isLoading?: boolean;
};

const lineProps = {
  type: "monotone",
  strokeWidth: 2,
  dot: { r: 3 },
  activeDot: { r: 5 },
} as const;

export function FlowTrendChart({ data, isLoading }: FlowTrendChartProps) {
  const isEmpty =
    !isLoading &&
    data.every((d) => d.receita === 0 && d.despesa === 0 && d.economia === 0);

  return (
    <ChartShell
      title="Tendências de Fluxo"
      description="Receitas, despesas e economias ao longo do tempo"
      isLoading={isLoading}
      isEmpty={isEmpty}
      height={300}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid {...gridProps} />
          <XAxis {...xAxisProps} />
          <YAxis {...yAxisProps} />
          <Tooltip {...tooltipProps} />
          <Legend {...legendProps} />
          <Line dataKey="receita" stroke="rgb(var(--success))" {...lineProps} />
          <Line dataKey="despesa" stroke="rgb(var(--danger))" {...lineProps} />
          <Line dataKey="economia" stroke="rgb(var(--info))" {...lineProps} />
        </LineChart>
      </ResponsiveContainer>
    </ChartShell>
  );
}
