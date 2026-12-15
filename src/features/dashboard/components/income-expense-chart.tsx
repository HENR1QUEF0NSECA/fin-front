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

import type { MonthlyPoint } from "../chart-data";
import { barCursor, gridProps, legendProps, tooltipProps, xAxisProps, yAxisProps } from "../chart-style";
import { ChartShell } from "./chart-shell";

type IncomeExpenseChartProps = {
  data: MonthlyPoint[];
  isLoading?: boolean;
};

export function IncomeExpenseChart({ data, isLoading }: IncomeExpenseChartProps) {
  const isEmpty =
    !isLoading &&
    data.every((d) => d.receita === 0 && d.despesa === 0 && d.investimento === 0);

  return (
    <ChartShell
      title="Receitas, Despesas e Investimentos"
      description="Comparativo de cada mês do ano atual"
      isLoading={isLoading}
      isEmpty={isEmpty}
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
          <Bar dataKey="investimento" fill="rgb(var(--info))" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartShell>
  );
}
