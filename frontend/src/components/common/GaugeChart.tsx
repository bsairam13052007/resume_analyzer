import React from 'react';

interface GaugeChartProps {
  score: number;
  matchStatus: string;
  size?: number;
}

export const GaugeChart: React.FC<GaugeChartProps> = ({ score, matchStatus, size = 200 }) => {
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(score, 0), 100);
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  let colorClass = 'stroke-emerald-500';
  let badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
  if (score < 55) {
    colorClass = 'stroke-rose-500';
    badgeColor = 'bg-rose-100 text-rose-800 border-rose-300';
  } else if (score < 70) {
    colorClass = 'stroke-amber-500';
    badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
  } else if (score < 85) {
    colorClass = 'stroke-blue-500';
    badgeColor = 'bg-blue-100 text-blue-800 border-blue-300';
  }

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-slate-100"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className={`${colorClass} transition-all duration-1000 ease-out`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-4xl font-extrabold tracking-tight text-slate-900">{score}%</span>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">Eligibility</span>
        </div>
      </div>
      <div className={`mt-3 px-3.5 py-1 rounded-full text-xs font-bold border ${badgeColor} shadow-sm`}>
        {matchStatus}
      </div>
    </div>
  );
};
