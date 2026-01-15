import { Users, ArrowRight, Calendar, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Challenge {
  id: string;
  title: string;
  description: string;
  participants: number;
  daysLeft: number;
  progress: number;
  joined: boolean;
  type: "team" | "individual";
}

const challenges: Challenge[] = [
  {
    id: "marathon-month",
    title: "Marathon Month",
    description: "Collectively run 1000km as a team",
    participants: 48,
    daysLeft: 18,
    progress: 64,
    joined: true,
    type: "team",
  },
  {
    id: "mindfulness-week",
    title: "Mindfulness Week",
    description: "Complete 7 days of meditation",
    participants: 156,
    daysLeft: 5,
    progress: 42,
    joined: false,
    type: "individual",
  },
  {
    id: "hydration-challenge",
    title: "Hydration Challenge",
    description: "Log 8 glasses of water daily",
    participants: 89,
    daysLeft: 12,
    progress: 78,
    joined: true,
    type: "individual",
  },
];

export const TeamChallenges = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Team Challenges</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Achieve, Grow, and Achieve Together
          </p>
        </div>
        <Button variant="ghost" size="sm" className="text-accent gap-1">
          Browse All
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className={cn(
              "p-4 rounded-xl border transition-all duration-200 hover:shadow-md",
              challenge.joined
                ? "bg-gradient-to-r from-accent/5 to-primary/5 border-accent/20"
                : "bg-muted/20 border-border hover:border-accent/30"
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    challenge.type === "team" ? "bg-primary/10" : "bg-accent/10"
                  )}
                >
                  {challenge.type === "team" ? (
                    <Users className="h-5 w-5 text-primary" />
                  ) : (
                    <Trophy className="h-5 w-5 text-accent" />
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">
                    {challenge.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {challenge.description}
                  </p>
                </div>
              </div>
              {challenge.joined ? (
                <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full">
                  Joined
                </span>
              ) : (
                <Button size="sm" variant="outline" className="h-7 text-xs">
                  Join
                </Button>
              )}
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {challenge.participants} participants
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {challenge.daysLeft} days left
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent/70 transition-all duration-1000"
                style={{ width: `${challenge.progress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">
              {challenge.progress}% complete
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
