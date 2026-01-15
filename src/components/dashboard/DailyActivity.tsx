import { Footprints, Flame, Timer, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityMetric {
  id: string;
  label: string;
  current: number;
  goal: number;
  unit: string;
  icon: typeof Footprints;
  color: string;
  bgColor: string;
}

const metrics: ActivityMetric[] = [
  {
    id: "move",
    label: "Move",
    current: 366,
    goal: 750,
    unit: "cal",
    icon: Flame,
    color: "text-orange",
    bgColor: "bg-orange/10",
  },
  {
    id: "steps",
    label: "Steps",
    current: 7892,
    goal: 10000,
    unit: "steps",
    icon: Footprints,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    id: "exercise",
    label: "Exercise",
    current: 23,
    goal: 30,
    unit: "min",
    icon: Timer,
    color: "text-orange-light",
    bgColor: "bg-orange-light/10",
  },
  {
    id: "distance",
    label: "Distance",
    current: 5.2,
    goal: 8,
    unit: "km",
    icon: TrendingUp,
    color: "text-stand",
    bgColor: "bg-stand/10",
  },
];

export const DailyActivity = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Daily Activity</h3>

      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric) => {
          const progress = Math.min((metric.current / metric.goal) * 100, 100);
          
          return (
            <div
              key={metric.id}
              className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    metric.bgColor
                  )}
                >
                  <metric.icon className={cn("h-5 w-5", metric.color)} />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {metric.label}
                </span>
              </div>

              <div className="mb-2">
                <span className="text-2xl font-bold text-foreground">
                  {metric.current.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground ml-1">
                  / {metric.goal.toLocaleString()} {metric.unit}
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-1000 ease-out",
                    metric.id === "move" && "bg-gradient-to-r from-orange to-orange-light",
                    metric.id === "steps" && "bg-primary",
                    metric.id === "exercise" && "bg-orange-light",
                    metric.id === "distance" && "bg-stand"
                  )}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
