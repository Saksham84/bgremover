"use client";

import * as React from "react";
import * as RechartsPrimitive from "recharts";
import { cn } from "./utils";

/* ============================
   THEME CONFIG
   ============================ */

const THEMES = { light: "", dark: ".dark" } as const;

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  );
};

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }
  return context;
}

/* ============================
   CHART CONTAINER
   ============================ */

function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig;
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"];
}) {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        className={cn("flex aspect-video justify-center text-xs", className)}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

/* ============================
   CHART STYLE
   ============================ */

function ChartStyle({ id, config }: { id: string; config: ChartConfig }) {
  const colorConfig = Object.entries(config).filter(
    ([, v]) => v.color || v.theme
  );

  if (!colorConfig.length) return null;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart="${id}"] {
${colorConfig
  .map(([key, cfg]) => {
    const color =
      cfg.theme?.[theme as keyof typeof cfg.theme] || cfg.color;
    return color ? `  --color-${key}: ${color};` : null;
  })
  .join("\n")}
}
`
          )
          .join("\n"),
      }}
    />
  );
}

/* ============================
   TOOLTIP (STABLE)
   ============================ */

const ChartTooltip = RechartsPrimitive.Tooltip;

type TooltipItem = {
  name?: string;
  value?: number | string;
  dataKey?: string;
  color?: string;
  payload?: Record<string, any>;
};

type ChartTooltipContentProps = {
  active?: boolean;
  payload?: TooltipItem[];
  label?: React.ReactNode;
  className?: string;
  indicator?: "dot" | "line" | "dashed";
  hideLabel?: boolean;
  hideIndicator?: boolean;
  color?: string;
  nameKey?: string;
  labelKey?: string;
};

function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  color,
  nameKey,
  labelKey,
}: ChartTooltipContentProps) {
  const { config } = useChart();

  if (!active || !payload?.length) return null;

  const [first] = payload;
  const key = `${labelKey || first.dataKey || first.name || "value"}`;
  const labelConfig = getPayloadConfigFromPayload(config, first, key);

  return (
    <div
      className={cn(
        "border-border/50 bg-background grid min-w-[8rem] gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl",
        className
      )}
    >
      {!hideLabel && (
        <div className="font-medium">
          {labelConfig?.label || label}
        </div>
      )}

      <div className="grid gap-1.5">
        {payload.map((item, index) => {
          const itemKey = `${nameKey || item.dataKey || item.name || "value"}`;
          const itemConfig = getPayloadConfigFromPayload(
            config,
            item,
            itemKey
          );

          return (
            <div key={index} className="flex items-center gap-2">
              {!hideIndicator && (
                <div
                  className={cn(
                    "shrink-0 rounded-sm",
                    indicator === "dot" && "h-2.5 w-2.5",
                    indicator === "line" && "h-2.5 w-1",
                    indicator === "dashed" &&
                      "h-2.5 w-0 border border-dashed bg-transparent"
                  )}
                  style={{
                    backgroundColor:
                      indicator !== "dashed"
                        ? color || item.color
                        : undefined,
                    borderColor: color || item.color,
                  }}
                />
              )}

              <div className="flex flex-1 justify-between">
                <span className="text-muted-foreground">
                  {itemConfig?.label || item.name}
                </span>
                {item.value !== undefined && (
                  <span className="font-mono font-medium tabular-nums">
                    {item.value.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================
   LEGEND (FIXED)
   ============================ */

const ChartLegend = RechartsPrimitive.Legend;

type LegendItem = {
  value?: string;
  dataKey?: string;
  color?: string;
};

function ChartLegendContent({
  className,
  payload,
}: React.ComponentProps<"div"> & {
  payload?: LegendItem[];
}) {
  const { config } = useChart();

  if (!payload?.length) return null;

  return (
    <div className={cn("flex justify-center gap-4", className)}>
      {payload.map((item, index) => {
        const key = `${item.dataKey || "value"}`;
        const itemConfig = config[key];

        return (
          <div key={index} className="flex items-center gap-1.5">
            <div
              className="h-2 w-2 rounded-sm"
              style={{ backgroundColor: item.color }}
            />
            {itemConfig?.label || item.value}
          </div>
        );
      })}
    </div>
  );
}

/* ============================
   HELPER
   ============================ */

function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: any,
  key: string
) {
  const innerPayload =
    payload?.payload && typeof payload.payload === "object"
      ? payload.payload
      : undefined;

  let configKey = key;

  if (payload && typeof payload[key] === "string") {
    configKey = payload[key];
  } else if (innerPayload && typeof innerPayload[key] === "string") {
    configKey = innerPayload[key];
  }

  return config[configKey] || config[key];
}

/* ============================
   EXPORTS
   ============================ */

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
};
