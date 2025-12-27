"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { ScoreHistory } from "@/lib/definitions";

type CreditScoreChartProps = {
  scoreHistory: ScoreHistory[];
};

export function CreditScoreChart({ scoreHistory }: CreditScoreChartProps) {
  return (
    <Card className="h-full animate-slide-in-from-bottom [animation-delay:200ms] transition-all duration-500">
      <CardHeader>
        <CardTitle>Credit Score Trend</CardTitle>
        <CardDescription>Your credit score over the last few months.</CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={scoreHistory}
              margin={{
                top: 5,
                right: 10,
                left: -20,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="month"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={[
                  Math.min(...scoreHistory.map(h => h.score)) - 20,
                  Math.max(...scoreHistory.map(h => h.score)) + 20,
                ]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  borderColor: "hsl(var(--border))",
                  borderRadius: 'var(--radius)',
                }}
                labelStyle={{
                    color: "hsl(var(--foreground))"
                }}
              />
              <Area
                type="monotone"
                dataKey="score"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorScore)"
                dot={{
                    r: 6,
                    fill: 'hsl(var(--primary))',
                    stroke: 'hsl(var(--card))',
                    strokeWidth: 2
                }}
                activeDot={{
                    r: 8,
                    fill: 'hsl(var(--primary))',
                    stroke: 'hsl(var(--card))',
                    strokeWidth: 2,
                }}
                animationDuration={1000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
