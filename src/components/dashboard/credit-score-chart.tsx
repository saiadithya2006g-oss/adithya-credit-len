
"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import type { ScoreHistory } from "@/lib/definitions";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

type CreditScoreChartProps = {
  scoreHistory: ScoreHistory[];
};

export function CreditScoreChart({ scoreHistory }: CreditScoreChartProps) {

  const getChangeIndicator = () => {
    if (scoreHistory.length < 2) {
      return null;
    }

    const currentScore = scoreHistory[scoreHistory.length - 1].score;
    const previousScore = scoreHistory[scoreHistory.length - 2].score;
    const difference = currentScore - previousScore;

    if (difference > 0) {
      return (
        <div className="flex items-center gap-2 text-green-600">
          <ArrowUp className="h-5 w-5" />
          <span className="font-semibold">+{difference} points since last month</span>
        </div>
      );
    } else if (difference < 0) {
      return (
        <div className="flex items-center gap-2 text-red-600">
          <ArrowDown className="h-5 w-5" />
          <span className="font-semibold">{difference} points since last month</span>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Minus className="h-5 w-5" />
          <span className="font-semibold">No change since last month</span>
        </div>
      );
    }
  };


  return (
    <Card className="h-full animate-slide-in-from-bottom [animation-delay:200ms] transition-all duration-500 flex flex-col">
      <CardHeader>
        <CardTitle>Credit Score Trend</CardTitle>
        <CardDescription>Your credit score over the last few months.</CardDescription>
      </CardHeader>
      <CardContent className="pb-4 flex-grow">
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
      <CardFooter className="border-t pt-4">
        {getChangeIndicator()}
      </CardFooter>
    </Card>
  );
}
