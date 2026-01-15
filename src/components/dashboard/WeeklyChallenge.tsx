import { useEffect, useState } from "react";
import { Target, TrendingUp, Clock, Users } from "lucide-react";

export const WeeklyChallenge = () => {
  const [progress, setProgress] = useState(0);
  const targetProgress = 78;

  useEffect(() => {
    const timer = setTimeout(() => setProgress(targetProgress), 100);
    return () => clearTimeout(timer);
  }, []);

  const size = 140;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress / 100);

  return (
    <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-5 w-5 text-accent" />
            <span className="text-xs font-medium text-accent uppercase tracking-wider">
              Weekly Challenge
            </span>
          </div>
          <h3 className="text-xl font-bold text-foreground">10,000 Steps Goal</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Achieve 10k steps daily for 7 days
          </p>
        </div>
      </div>

      <div className="flex items-center gap-8">
        {/* Progress Circle */}
        <div className="relative" style={{ width: size, height: size }}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="transform -rotate-90"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                transition: "stroke-dashoffset 1.5s ease-out",
                filter: "drop-shadow(0 0 8px hsl(24, 100%, 60%))",
              }}
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(24, 100%, 60%)" />
                <stop offset="100%" stopColor="hsl(28, 100%, 70%)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-foreground">{progress}%</span>
            <span className="text-xs text-muted-foreground">Complete</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <TrendingUp className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Days Completed</p>
              <p className="text-lg font-semibold text-foreground">5 of 7</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Time Remaining</p>
              <p className="text-lg font-semibold text-foreground">2 days</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
              <Users className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Participants</p>
              <p className="text-lg font-semibold text-foreground">1,247</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
