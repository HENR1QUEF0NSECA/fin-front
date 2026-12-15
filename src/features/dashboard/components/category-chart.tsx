"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import type { CategorySlice } from "../chart-data";
import { tooltipProps } from "../chart-style";
import { ChartShell } from "./chart-shell";

const PALETTE = [
  "#10b981",
  "#3b82f6",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
];

type CategoryChartProps = {
  data: CategorySlice[];
  isLoading?: boolean;
};

export function CategoryChart({ data, isLoading }: CategoryChartProps) {
  const isEmpty = !isLoading && data.length === 0;

  return (
    <ChartShell
      title="Divisão por Categoria"
      description="Despesas agrupadas"
      isLoading={isLoading}
      isEmpty={isEmpty}
      emptyMessage="Sem despesas registradas"
    >
      <div className="flex h-full flex-col gap-3 sm:flex-row sm:items-center">
        <div className="h-48 flex-1 sm:h-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="total"
                nameKey="categoria"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={data.length > 1 ? 2 : 0}
                stroke="none"
              >
                {data.map((entry, i) => (
                  <Cell key={entry.categoria} fill={PALETTE[i % PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip {...tooltipProps} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul
          className="flex flex-1 flex-col gap-2 overflow-y-auto pr-1 text-sm"
          aria-label="Legenda de categorias"
        >
          {data.map((entry, i) => (
            <li key={entry.categoria} className="flex items-center gap-3">
              <span
                className="h-3 w-3 shrink-0 rounded-sm"
                style={{ backgroundColor: PALETTE[i % PALETTE.length] }}
                aria-hidden
              />
              <span className="truncate flex-1">{entry.categoria}</span>
              <span className="tabular-nums text-muted-foreground">
                {(entry.share * 100).toFixed(0)}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </ChartShell>
  );
}
