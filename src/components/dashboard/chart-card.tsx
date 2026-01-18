"use client"

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, ReferenceLine, ReferenceDot } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartTooltipContent, ChartContainer, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import React, { useState, useEffect } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

const chartConfig = {
  price: {
    label: "Price ($)",
    color: "hsl(var(--muted-foreground))",
  },
  call: {
    label: "Call Entry",
    color: "hsl(var(--chart-1))",
    icon: TrendingUp,
  },
  put: {
    label: "Put Entry",
    color: "hsl(var(--chart-2))",
    icon: TrendingDown,
  },
} satisfies import("@/components/ui/chart").ChartConfig;

export default function ChartCard() {
    const [chartData, setChartData] = useState<any[]>([]);

    useEffect(() => {
        const data = [];
        let price = 450;
        const startTime = new Date();
        startTime.setHours(9, 30, 0, 0);

        for (let i = 0; i < 60; i++) {
            const newTime = new Date(startTime.getTime() + i * 60000);
            price += (Math.random() - 0.5) * 2;
            data.push({ time: newTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }), price: parseFloat(price.toFixed(2)) });
        }
        setChartData(data);
    }, []);

    const support = 449;
    const resistance = 452.5;

    if (chartData.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">S&P 500 ETF (SPY) Real-Time</CardTitle>
                    <CardDescription>Minute-by-minute price action with simulated entry points.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px] w-full space-y-4 p-2">
                        <Skeleton className="h-4/5 w-full" />
                        <div className="flex justify-between">
                            <Skeleton className="h-8 w-1/4" />
                            <Skeleton className="h-8 w-1/4" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        )
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">S&P 500 ETF (SPY) Real-Time</CardTitle>
        <CardDescription>Minute-by-minute price action with simulated entry points.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 20 }}>
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 2', 'dataMax + 2']} tickFormatter={(value) => `$${value}`} />
                <Tooltip
                  cursor={true}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Line type="monotone" dataKey="price" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="price" />
                <ReferenceLine y={resistance} label={{ value: "Resistance", position: "insideTopRight", fill: "hsl(var(--muted-foreground))", fontSize: 12 }} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                <ReferenceLine y={support} label={{ value: "Support", position: "insideBottomRight", fill: "hsl(var(--muted-foreground))", fontSize: 12 }} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                
                <ReferenceDot ifOverflow="extendDomain" x={chartData[15]?.time} y={chartData[15]?.price} r={6} fill="hsl(var(--chart-1))" stroke="hsl(var(--background))" strokeWidth={2} name="call" />
                <ReferenceDot ifOverflow="extendDomain" x={chartData[40]?.time} y={chartData[40]?.price} r={6} fill="hsl(var(--chart-2))" stroke="hsl(var(--background))" strokeWidth={2} name="put"/>
              </LineChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
