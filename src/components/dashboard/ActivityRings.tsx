import { useEffect, useState } from "react";

interface RingData {
  name: string;
  current: number;
  goal: number;
  color: string;
  unit: string;
}

const rings: RingData[] = [
  { name: "Move", current: 366, goal: 750, color: "hsl(24, 100%, 60%)", unit: "cal" },
  { name: "Exercise", current: 23, goal: 30, color: "hsl(28, 100%, 70%)", unit: "min" },
  { name: "Stand", current: 8, goal: 12, color: "hsl(212, 55%, 50%)", unit: "hrs" },
];

export const ActivityRings = () => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const size = 200;
  const strokeWidth = 18;
  const center = size / 2;

  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Activity Rings</h3>
      
      <div className="flex items-center justify-center">
        <div className="relative" style={{ width: size, height: size }}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="transform -rotate-90"
          >
            {rings.map((ring, index) => {
              const radius = center - strokeWidth * (index + 1) - 5 * index;
              const circumference = 2 * Math.PI * radius;
              const progress = ring.current / ring.goal;
              const strokeDashoffset = circumference * (1 - (animated ? Math.min(progress, 1) : 0));

              return (
                <g key={ring.name}>
                  {/* Background ring */}
                  <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={ring.color}
                    strokeWidth={strokeWidth}
                    opacity={0.2}
                  />
                  {/* Progress ring */}
                  <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={ring.color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    style={{
                      transition: "stroke-dashoffset 1.5s ease-out",
                      filter: `drop-shadow(0 0 6px ${ring.color})`,
                    }}
                  />
                </g>
              );
            })}
          </svg>
          
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-foreground">
              {Math.round((rings.reduce((acc, r) => acc + (r.current / r.goal), 0) / 3) * 100)}%
            </span>
            <span className="text-xs text-muted-foreground">Complete</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 space-y-3">
        {rings.map((ring) => (
          <div key={ring.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: ring.color }}
              />
              <span className="text-sm font-medium text-foreground">{ring.name}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {ring.current}/{ring.goal} {ring.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
