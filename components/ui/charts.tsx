import type { ReactNode } from "react";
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
  const width = 640;
  const pad = { top: 14, right: 14, bottom: 28, left: 38 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const allValues = series.flatMap((item) => item.values);
  const max = yMax ?? Math.max(1, ...allValues) * 1.12;
  const count = Math.max(labels.length, 1);
  const xFor = (index: number) =>
    pad.left + (count === 1 ? plotW / 2 : (index / (count - 1)) * plotW);
  const yFor = (value: number) => pad.top + plotH - (Math.min(value, max) / max) * plotH;
  const labelStep = Math.max(1, Math.ceil(count / 8));

  return (
    <figure className={cn("w-full", className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
          const y = pad.top + plotH - tick * plotH;
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke="var(--chart-grid)"
                strokeWidth={1}
                strokeDasharray={tick === 0 ? undefined : "3 5"}
              />
              <text
                x={pad.left - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize={10}
                fill="var(--text-muted)"
              >
                {formatTick(tick * max)}
              </text>
            </g>
          );
        })}

        {series.map((item, seriesIndex) => {
          const color = item.color ?? palette[seriesIndex % palette.length];
          const points = item.values.map((value, index) => `${xFor(index)},${yFor(value)}`);
          const line = points.map((point, index) => `${index === 0 ? "M" : "L"}${point}`).join(" ");
          const area =
            series.length === 1 && points.length > 1
              ? `M${xFor(0)},${pad.top + plotH} L${points.join(" L")} L${xFor(item.values.length - 1)},${pad.top + plotH} Z`
              : null;
          return (
            <g key={item.name}>
              {area ? <path d={area} fill={color} opacity={0.08} /> : null}
              <path
                d={line}
                fill="none"
                stroke={color}
                strokeWidth={2.25}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {item.values.map((value, index) => (
                <circle
                  key={index}
                  cx={xFor(index)}
                  cy={yFor(value)}
                  r={2.6}
                  fill="var(--surface)"
                  stroke={color}
                  strokeWidth={1.75}
                >
                  <title>{`${labels[index] ?? ""}: ${value}${suffix}`}</title>
                </circle>
              ))}
            </g>
          );
        })}

        {labels.map((label, index) =>
          index % labelStep === 0 || index === count - 1 ? (
            <text
              key={label + index}
              x={xFor(index)}
              y={height - 8}
              textAnchor={
                index === 0 ? "start" : index === count - 1 ? "end" : "middle"
              }
              fontSize={10}
              fill="var(--text-muted)"
            >
              {label}
            </text>
          ) : null,
        )}
      </svg>
      <figcaption className="sr-only">
        {series
          .map((item) => `${item.name}: ${item.values.join(", ")}${suffix}`)
          .join(". ")}
      </figcaption>
      {series.length > 1 ? (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {series.map((item, index) => (
            <span key={item.name} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color ?? palette[index % palette.length] }}
              />
              {item.name}
            </span>
          ))}
        </div>
      ) : null}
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
  const width = 640;
  const pad = { top: 18, right: 12, bottom: 30, left: 38 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = Math.max(1, ...values) * 1.12;
  const slot = plotW / Math.max(values.length, 1);
  const barW = Math.min(34, slot * 0.54);
  const yFor = (value: number) => pad.top + plotH - (value / max) * plotH;
  const labelStep = Math.max(1, Math.ceil(values.length / 12));

  return (
    <figure className={cn("w-full", className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        {[0, 0.5, 1].map((tick) => {
          const y = pad.top + plotH - tick * plotH;
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke="var(--chart-grid)"
                strokeDasharray={tick === 0 ? undefined : "3 5"}
              />
              <text x={pad.left - 8} y={y + 3.5} textAnchor="end" fontSize={10} fill="var(--text-muted)">
                {formatTick(tick * max)}
              </text>
            </g>
          );
        })}
        {values.map((value, index) => {
          const x = pad.left + slot * index + slot / 2;
          const top = yFor(value);
          const barHeight = Math.max(2, pad.top + plotH - top);
          return (
            <g key={index}>
              <rect
                x={x - barW / 2}
                y={top}
                width={barW}
                height={barHeight}
                rx={3}
                fill={colors?.[index] ?? "var(--secondary)"}
                opacity={0.92}
              >
                <title>{`${labels[index] ?? ""}: ${value}${suffix}`}</title>
              </rect>
              {values.length <= 10 ? (
                <text
                  x={x}
                  y={top - 6}
                  textAnchor="middle"
                  fontSize={10}
                  fontWeight={600}
                  fill="var(--text)"
                >
                  {value}
                </text>
              ) : null}
              {index % labelStep === 0 || index === values.length - 1 ? (
                <text
                  x={x}
                  y={height - 9}
                  textAnchor="middle"
                  fontSize={10}
                  fill="var(--text-muted)"
                >
                  {labels[index]}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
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
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={segments
            .map((item) => `${item.label}: ${item.value}${total ? ` (${Math.round((item.value / total) * 100)}%)` : ""}`)
            .join(", ")}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--surface-3)"
            strokeWidth={stroke}
          />
          {total > 0
            ? segments.map((segment, index) => {
                const length = (segment.value / total) * circumference;
                const dash = `${length} ${circumference - length}`;
                const circle = (
                  <circle
                    key={segment.label}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={segment.color ?? palette[index % palette.length]}
                    strokeWidth={stroke}
                    strokeDasharray={dash}
                    strokeDashoffset={-offset}
                  />
                );
                offset += length;
                return circle;
              })
            : null}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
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
