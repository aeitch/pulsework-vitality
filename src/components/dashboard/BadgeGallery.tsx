import { Sun, Users, Flame, Target, Zap, Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: typeof Sun;
  color: string;
  bgColor: string;
  earned: boolean;
  date?: string;
}

const badges: Badge[] = [
  {
    id: "early-riser",
    name: "Early Riser",
    description: "Complete morning workout 5 days in a row",
    icon: Sun,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    earned: true,
    date: "Jan 10",
  },
  {
    id: "team-player",
    name: "Team Player",
    description: "Participate in 3 team challenges",
    icon: Users,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    earned: true,
    date: "Jan 8",
  },
  {
    id: "streak-master",
    name: "Streak Master",
    description: "Maintain a 7-day activity streak",
    icon: Flame,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    earned: true,
    date: "Jan 5",
  },
  {
    id: "goal-crusher",
    name: "Goal Crusher",
    description: "Exceed daily goal by 150%",
    icon: Target,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    earned: false,
  },
  {
    id: "power-hour",
    name: "Power Hour",
    description: "Complete an intense workout session",
    icon: Zap,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    earned: false,
  },
  {
    id: "champion",
    name: "Champion",
    description: "Finish #1 on the leaderboard",
    icon: Award,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    earned: false,
  },
];

export const BadgeGallery = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Achievement Badges</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            {badges.filter((b) => b.earned).length} of {badges.length} earned
          </p>
        </div>
        <button className="text-sm font-medium text-accent hover:underline">
          View All
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide">
        {badges.map((badge, index) => (
          <div
            key={badge.id}
            className={cn(
              "flex-shrink-0 w-32 p-4 rounded-xl border text-center transition-all duration-300",
              badge.earned
                ? "bg-card border-border hover:shadow-lg hover:-translate-y-1"
                : "bg-muted/30 border-dashed border-border/50 opacity-60"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div
              className={cn(
                "mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full",
                badge.bgColor,
                !badge.earned && "grayscale"
              )}
            >
              <badge.icon className={cn("h-6 w-6", badge.color)} />
            </div>
            <p
              className={cn(
                "text-sm font-medium truncate",
                badge.earned ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {badge.name}
            </p>
            {badge.earned && badge.date && (
              <p className="text-xs text-muted-foreground mt-1">{badge.date}</p>
            )}
            {!badge.earned && (
              <p className="text-xs text-muted-foreground mt-1">Locked</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
