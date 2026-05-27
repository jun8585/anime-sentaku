"use client";

interface MatchMeterProps {
  percentage: number;
}

export function MatchMeter({ percentage }: MatchMeterProps) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-20 h-20 flex-shrink-0">
      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          strokeWidth="6"
          fill="none"
          className="stroke-surface-800"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          className="stroke-primary-400"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset,
            transition: "stroke-dashoffset 1s ease-out",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-primary-300">
          {percentage}%
        </span>
      </div>
    </div>
  );
}
