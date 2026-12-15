import { formatCurrency } from "@/lib/format";

const SERIES_LABELS: Record<string, string> = {
  receita: "Receita",
  despesa: "Despesa",
  economia: "Economia",
  investimento: "Investimento",
};

const compactBRL = new Intl.NumberFormat("pt-BR", {
  notation: "compact",
  maximumFractionDigits: 1,
});

function seriesLabel(name: unknown): string {
  return SERIES_LABELS[String(name)] ?? String(name ?? "");
}

export const gridProps = {
  stroke: "rgb(var(--border))",
  strokeDasharray: "3 3",
};

export const xAxisProps = {
  dataKey: "label",
  stroke: "rgb(var(--muted-foreground))",
  fontSize: 12,
  tickLine: false,
  axisLine: false,
};

export const yAxisProps = {
  stroke: "rgb(var(--muted-foreground))",
  fontSize: 12,
  tickLine: false,
  axisLine: false,
  width: 70,
  tickFormatter: (value: number) => `R$ ${compactBRL.format(value)}`,
};

export const tooltipProps = {
  contentStyle: {
    backgroundColor: "rgb(var(--card))",
    borderColor: "rgb(var(--border))",
    borderRadius: 8,
    color: "rgb(var(--card-foreground))",
  },
  labelStyle: { color: "rgb(var(--muted-foreground))" },
  formatter: (value: unknown, name: unknown) => [
    formatCurrency(typeof value === "number" ? value : Number(value) || 0),
    seriesLabel(name),
  ],
};

export const barCursor = { fill: "rgb(var(--muted))", opacity: 0.4 };

export const legendProps = {
  wrapperStyle: { paddingTop: 8 },
  formatter: (value: unknown) => seriesLabel(value),
};
