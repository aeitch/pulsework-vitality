import { TrendingUp, TrendingDown, Minus, Trophy, Medal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface TeamMember {
  id: number;
  name: string;
  avatar: string;
  points: number;
  trend: "up" | "down" | "same";
  rank: number;
  previousRank: number;
}

const teamMembers: TeamMember[] = [
  { id: 1, name: "Sarah Chen", avatar: "Sarah", points: 2840, trend: "up", rank: 1, previousRank: 2 },
  { id: 2, name: "Mike Johnson", avatar: "Mike", points: 2650, trend: "down", rank: 2, previousRank: 1 },
  { id: 3, name: "Alex Johnson", avatar: "Alex", points: 2420, trend: "up", rank: 3, previousRank: 5 },
  { id: 4, name: "Emma Wilson", avatar: "Emma", points: 2180, trend: "same", rank: 4, previousRank: 4 },
  { id: 5, name: "James Park", avatar: "James", points: 1950, trend: "down", rank: 5, previousRank: 3 },
];

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Trophy className="h-5 w-5 text-yellow-500" />;
    case 2:
      return <Medal className="h-5 w-5 text-gray-400" />;
    case 3:
      return <Medal className="h-5 w-5 text-amber-600" />;
    default:
      return (
        <span className="flex h-5 w-5 items-center justify-center text-sm font-semibold text-muted-foreground">
          {rank}
        </span>
      );
  }
};

const getTrendIcon = (trend: "up" | "down" | "same") => {
  switch (trend) {
    case "up":
      return <TrendingUp className="h-4 w-4 text-success" />;
    case "down":
      return <TrendingDown className="h-4 w-4 text-destructive" />;
    default:
      return <Minus className="h-4 w-4 text-muted-foreground" />;
  }
};

export const TeamLeaderboard = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Team Leaderboard</h3>
        <button className="text-sm font-medium text-accent hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {teamMembers.map((member, index) => (
          <div
            key={member.id}
            className={cn(
              "flex items-center gap-4 p-3 rounded-xl transition-all duration-200 hover:bg-muted/50",
              index === 0 && "bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20",
              member.name === "Alex Johnson" && "ring-2 ring-accent/30"
            )}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Rank */}
            <div className="flex h-8 w-8 items-center justify-center">
              {getRankIcon(member.rank)}
            </div>

            {/* Avatar */}
            <Avatar className="h-10 w-10 border-2 border-border">
              <AvatarImage
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.avatar}`}
              />
              <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
            </Avatar>

            {/* Name */}
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "text-sm font-medium text-foreground truncate",
                  member.name === "Alex Johnson" && "text-accent font-semibold"
                )}
              >
                {member.name}
                {member.name === "Alex Johnson" && (
                  <span className="ml-2 text-xs text-accent/70">(You)</span>
                )}
              </p>
            </div>

            {/* Points */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">
                {member.points.toLocaleString()}
              </span>
              <span className="text-xs text-muted-foreground">pts</span>
            </div>

            {/* Trend */}
            <div className="flex items-center gap-1">
              {getTrendIcon(member.trend)}
              {member.trend !== "same" && (
                <span
                  className={cn(
                    "text-xs font-medium",
                    member.trend === "up" ? "text-success" : "text-destructive"
                  )}
                >
                  {Math.abs(member.rank - member.previousRank)}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
