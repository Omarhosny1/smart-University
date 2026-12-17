"use client";

import { useMemo, type ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart as RBarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart as RLineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/cn";

const palette = ["var(--secondary)", "var(--gold)", "var(--success)", "var(--info)", "var(--error)"];

export interface ChartSeries {
  name: string;
  values: number[];
  color?: string;
}

function formatTick(value: number) {
  if (Math.abs(value) >= 1000) return `${Math.round(value / 100) / 10}k`;
  if (Math.abs(value) >= 10) return `${Math.round(value)}`;
  return `${Math.round(value * 10) / 10}`;
}

export function LineChart({
  labels,
  series,
  height = 200,
  suffix = "",
  yMax,
  className,
}: {
  labels: string[];
  series: ChartSeries[];
  height?: number;
  suffix?: string;
  yMax?: number;
  className?: string;
}) {
  const data = useMemo(
    () =>
      labels.map((label, i) => {
        const row: Record<string, string | number> = { name: label };
        series.forEach((s) => {
          row[s.name] = s.values[i] ?? 0;
        });
        return row;
      }),
    [labels, series],
  );
  const single = series.length === 1;

  return (
    <figure className={cn("w-full", className)}>
      <div style={{ width: "100%", height }}>
        <ResponsiveContainer>
          {single ? (
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="lineFill0" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={series[0].color ?? palette[0]} stopOpacity={0.18} />
                  <stop offset="100%" stopColor={series[0].color ?? palette[0]} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 5" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} tickFormatter={formatTick} domain={[0, yMax ?? "auto"]} width={38} />
              <Tooltip
                cursor={{ stroke: "var(--chart-grid)" }}
                contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface)", fontSize: 12 }}
                formatter={(v) => [`${Number(v ?? 0)}${suffix}`, series[0].name]}
              />
              <Area type="monotone" dataKey={series[0].name} stroke={series[0].color ?? palette[0]} strokeWidth={2.25} fill="url(#lineFill0)" dot={{ r: 2.5, fill: "var(--surface)", strokeWidth: 1.75 }} activeDot={{ r: 4 }} isAnimationActive={true} animationDuration={700} />
            </AreaChart>
          ) : (
            <RLineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 5" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} tickFormatter={formatTick} domain={[0, yMax ?? "auto"]} width={38} />
              <Tooltip
                cursor={{ stroke: "var(--chart-grid)" }}
                contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface)", fontSize: 12 }}
                formatter={(v, name) => [`${Number(v ?? 0)}${suffix}`, String(name)]}
              />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "var(--text-muted)" }} />
              {series.map((s, i) => (
                <Line key={s.name} type="monotone" dataKey={s.name} stroke={s.color ?? palette[i % palette.length]} strokeWidth={2.25} dot={{ r: 2.5, fill: "var(--surface)", strokeWidth: 1.75 }} activeDot={{ r: 4 }} isAnimationActive={true} animationDuration={700} />
              ))}
            </RLineChart>
          )}
        </ResponsiveContainer>
      </div>
      <figcaption className="sr-only">
        {series.map((item) => `${item.name}: ${item.values.join(", ")}${suffix}`).join(". ")}
      </figcaption>
    </figure>
  );
}

export function BarChart({
  labels,
  values,
  height = 200,
  suffix = "",
  colors,
  className,
}: {
  labels: string[];
  values: number[];
  height?: number;
  suffix?: string;
  colors?: string[];
  className?: string;
}) {
  const data = labels.map((label, i) => ({ name: label, value: values[i] ?? 0 }));
  return (
    <figure className={cn("w-full", className)}>
      <div style={{ width: "100%", height }}>
        <ResponsiveContainer>
          <RBarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 5" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} tickFormatter={formatTick} width={38} />
            <Tooltip
              cursor={{ fill: "var(--surface-2)" }}
              contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface)", fontSize: 12 }}
              formatter={(v) => [`${Number(v ?? 0)}${suffix}`, ""]}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={40} isAnimationActive={true} animationDuration={700}>
              {data.map((_, i) => (
                <Cell key={i} fill={colors?.[i] ?? "var(--secondary)"} fillOpacity={0.92} />
              ))}
            </Bar>
          </RBarChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="sr-only">
        {values.map((value, index) => `${labels[index]}: ${value}${suffix}`).join(". ")}
      </figcaption>
    </figure>
  );
}

const barTones = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info",
  gold: "bg-gold",
};

export interface HBarItem {
  label: string;
  value: number;
  hint?: ReactNode;
  tone?: keyof typeof barTones;
}

export function HBarList({
  items,
  suffix = "",
  max,
  className,
}: {
  items: HBarItem[];
  suffix?: string;
  max?: number;
  className?: string;
}) {
  const top = max ?? Math.max(1, ...items.map((item) => item.value));
  return (
    <ul className={cn("space-y-3.5", className)}>
      {items.map((item) => {
        const percent = Math.max(2, Math.min(100, (item.value / top) * 100));
        return (
          <li key={item.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="truncate text-xs font-medium text-foreground">{item.label}</span>
              <span className="numeric shrink-0 text-xs text-muted-foreground">
                {item.hint ?? `${item.value}${suffix}`}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-strong">
              <div
                className={cn("h-full rounded-full", barTones[item.tone ?? "secondary"])}
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export interface DonutSegment {
  label: string;
  value: number;
  color?: string;
}

export function DonutChart({
  segments,
  size = 150,
  stroke = 18,
  centerLabel,
  centerValue,
  showLegend = true,
  className,
}: {
  segments: DonutSegment[];
  size?: number;
  stroke?: number;
  centerLabel?: string;
  centerValue?: string;
  showLegend?: boolean;
  className?: string;
}) {
  const total = segments.reduce((sum, item) => sum + item.value, 0);
  const data = segments.map((s, i) => ({ name: s.label, value: s.value, fill: s.color ?? palette[i % palette.length] }));
  const inner = Math.max(10, size / 2 - stroke);
  const outer = size / 2;

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <ResponsiveContainer width={size} height={size}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={inner}
              outerRadius={outer}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={true}
              animationDuration={700}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface)", fontSize: 12 }}
              formatter={(v, name) => {
                const n = Number(v ?? 0);
                return [total ? `${n} (${Math.round((n / total) * 100)}%)` : n, String(name)];
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          {centerValue ? (
            <span className="numeric text-xl font-semibold tracking-tight text-foreground">{centerValue}</span>
          ) : null}
          {centerLabel ? (
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{centerLabel}</span>
          ) : null}
        </div>
      </div>
      {showLegend ? (
        <ul className="grid w-full grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
          {segments.map((segment, index) => (
            <li key={segment.label} className="flex items-center justify-between gap-3 text-xs">
              <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: segment.color ?? palette[index % palette.length] }}
                />
                <span className="truncate">{segment.label}</span>
              </span>
              <span className="numeric font-medium text-foreground">
                {segment.value}
                {total ? (
                  <span className="ms-1 text-[10px] font-normal text-muted-foreground">
                    {Math.round((segment.value / total) * 100)}%
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

