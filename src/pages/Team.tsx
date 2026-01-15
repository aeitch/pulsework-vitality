import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, Trophy, TrendingUp } from "lucide-react";

const teamMembers = [
  { name: "Sarah Chen", role: "Product Lead", avatar: "Sarah", points: 2840, status: "online" },
  { name: "Mike Johnson", role: "Engineer", avatar: "Mike", points: 2650, status: "online" },
  { name: "Alex Johnson", role: "Team Lead", avatar: "Alex", points: 2420, status: "online" },
  { name: "Emma Wilson", role: "Designer", avatar: "Emma", points: 2180, status: "away" },
  { name: "James Park", role: "Marketing", avatar: "James", points: 1950, status: "offline" },
];

const Team = () => {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Team</h1>
        <p className="text-muted-foreground mt-1">
          Collaborate and compete with your teammates
        </p>
      </div>

      {/* Team Stats */}
      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Team Members</p>
              <p className="text-2xl font-bold text-foreground">12</p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <Trophy className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Team Rank</p>
              <p className="text-2xl font-bold text-foreground">#3</p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Points</p>
              <p className="text-2xl font-bold text-foreground">28,450</p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Team Members</h3>
        <div className="space-y-4">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors"
            >
              <div className="relative">
                <Avatar className="h-12 w-12 border-2 border-border">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.avatar}`}
                  />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span
                  className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card ${
                    member.status === "online"
                      ? "bg-success"
                      : member.status === "away"
                      ? "bg-warning"
                      : "bg-muted-foreground"
                  }`}
                />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{member.name}</p>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">{member.points.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Team;
