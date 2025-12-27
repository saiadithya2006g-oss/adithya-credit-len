"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

type CreditScoreGaugeProps = {
  score: number;
  riskBand: string;
};

const getScoreColor = (score: number) => {
  if (score >= 750) return "text-green-500"; // Green
  if (score >= 650) return "text-yellow-500"; // Yellow/Amber
  if (score >= 550) return "text-orange-500"; // Orange
  return "text-red-500"; // Red
};

const getRiskBandLabel = (riskBand: string) => {
    const labels: { [key: string]: string } = {
        low_risk_high_need: "Low Risk - High Need",
        low_risk_low_need: "Low Risk - Low Need",
        high_risk_high_need: "High Risk - High Need",
        high_risk_low_need: "High Risk - Low Need",
    };
    return labels[riskBand] || "Unknown";
}

export function CreditScoreGauge({ score, riskBand }: CreditScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const MAX_SCORE = 850;
  const circumference = 2 * Math.PI * 90; // 2 * pi * radius
  
  useEffect(() => {
    const animation = requestAnimationFrame(() => {
      setAnimatedScore(score);
    });
    return () => cancelAnimationFrame(animation);
  }, [score]);

  const offset = circumference - (animatedScore / MAX_SCORE) * circumference;

  const scoreColorClass = getScoreColor(score);
  
  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-card rounded-xl shadow-lg animate-slide-in-from-bottom transition-all duration-500">
      <div className="relative w-48 h-48">
        <svg className="w-full h-full" viewBox="0 0 200 200">
          <circle
            className="text-gray-200 dark:text-gray-700"
            strokeWidth="10"
            stroke="currentColor"
            fill="transparent"
            r="90"
            cx="100"
            cy="100"
          />
          <circle
            className={cn(scoreColorClass, "transition-all duration-1000 ease-out")}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="90"
            cx="100"
            cy="100"
            style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <CountUp end={score} duration={1} />
            <p className="text-sm text-muted-foreground">Credit Score</p>
        </div>
      </div>
      <div className={cn("mt-4 px-3 py-1 text-sm font-medium rounded-full", getRiskBandBadgeColor(riskBand))}>
        {getRiskBandLabel(riskBand)}
      </div>
    </div>
  );
}


function CountUp({ end, duration }: { end: number; duration: number }) {
  const [count, setCount] = useState(0);
  const frameRate = 1000 / 60;
  const totalFrames = Math.round((duration * 1000) / frameRate);

  useEffect(() => {
    let frame = 0;
    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const currentCount = Math.round(end * progress);
      setCount(currentCount);

      if (frame === totalFrames) {
        clearInterval(counter);
        setCount(end); // Ensure it ends on the exact number
      }
    }, frameRate);

    return () => clearInterval(counter);
  }, [end, duration, frameRate, totalFrames]);

  return <span className="text-5xl font-bold text-foreground">{count}</span>;
}

const getRiskBandBadgeColor = (riskBand: string) => {
    switch (riskBand) {
        case "low_risk_high_need":
            return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
        case "low_risk_low_need":
            return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
        case "high_risk_high_need":
            return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200";
        case "high_risk_low_need":
            return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
        default:
            return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
}
