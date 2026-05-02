"use client"

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"

const chartData = [
  { month: "Jan", processed: 35 },
  { month: "Feb", processed: 55 },
  { month: "Mar", processed: 40 },
  { month: "Apr", processed: 70 },
  { month: "May", processed: 50 },
  { month: "Jun", processed: 85 },
  { month: "Jul", processed: 65 },
  { month: "Aug", processed: 90 },
  { month: "Sep", processed: 60 },
  { month: "Oct", processed: 75 },
  { month: "Nov", processed: 45 },
  { month: "Dec", processed: 95 },
]

const chartConfig = {
  processed: {
    label: "Documents",
    color: "#ffffff",
  },
} satisfies ChartConfig

export function ProcessingChart() {
  return (
    <Card className="relative overflow-hidden border-white/5 bg-gradient-to-br from-neutral-900 to-black">
      {/* Subtle ambient glow behind chart */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-white/[0.02] blur-[80px]" />

      <CardHeader className="relative z-10">
        <CardTitle className="text-sm font-medium text-neutral-300">
          Processing Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10 pb-2">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="fillProcessed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffffff" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="rgba(255,255,255,0.04)"
              strokeDasharray="4 4"
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              stroke="#525252"
              fontSize={11}
              fontWeight={500}
            />

            <ChartTooltip
              cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1 }}
              content={
                <ChartTooltipContent
                  indicator="line"
                  className="border-white/10 bg-neutral-950/95 text-white shadow-[0_0_20px_-5px_rgba(0,0,0,0.5)] backdrop-blur-xl"
                />
              }
            />

            <Area
              type="monotone"
              dataKey="processed"
              stroke="#ffffff"
              strokeWidth={2.5}
              fill="url(#fillProcessed)"
              fillOpacity={1}
              animationDuration={1500}
              animationEasing="ease-in-out"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
