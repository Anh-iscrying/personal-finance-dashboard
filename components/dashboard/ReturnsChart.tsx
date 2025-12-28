"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectionPoint } from "@/lib/calculations";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

interface ReturnsChartProps {
    data: ProjectionPoint[];
}

export function ReturnsChart({ data }: ReturnsChartProps) {
    // Format currency for axis and tooltip
    const formatDollar = (value: number) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            notation: "compact",
            maximumFractionDigits: 1
        }).format(value);

    const formatTooltip = (value: number) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(value);

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Projected Growth Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-muted" />
                        <XAxis
                            dataKey="year"
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `Y${value}`}
                        />
                        <YAxis
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={formatDollar}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            formatter={(value: any) => [formatTooltip(Number(value)), ""]}
                            labelFormatter={(label) => `Year ${label}`}
                        />
                        <Area
                            type="monotone"
                            dataKey="invested"
                            stackId="1"
                            stroke="#64748b"
                            fill="#94a3b8"
                            strokeWidth={2}
                            name="Principal"
                            fillOpacity={0.3}
                        />
                        <Area
                            type="monotone"
                            dataKey="interest"
                            stackId="1"
                            stroke="#10b981"
                            fill="url(#colorInterest)"
                            strokeWidth={2}
                            name="Interest Earned"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
