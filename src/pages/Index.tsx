import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ActivityRings } from "@/components/dashboard/ActivityRings";
import { HeartRateWidget } from "@/components/dashboard/HeartRateWidget";
import { WeeklyChallenge } from "@/components/dashboard/WeeklyChallenge";
import { TeamLeaderboard } from "@/components/dashboard/TeamLeaderboard";
import { BadgeGallery } from "@/components/dashboard/BadgeGallery";
import { DailyActivity } from "@/components/dashboard/DailyActivity";
import { TeamChallenges } from "@/components/dashboard/TeamChallenges";
import { CalendarDays } from "lucide-react";

const Index = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center gap-2 text-muted-foreground mb-2">
          <CalendarDays className="h-4 w-4" />
          <span className="text-sm">{today}</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground">
          Good morning, Alex! 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          You're 78% towards your weekly goal. Keep pushing!
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column - Activity */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
            <ActivityRings />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
            <HeartRateWidget />
          </div>
        </div>

        {/* Center Column - Challenges & Activity */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="animate-fade-in" style={{ animationDelay: "150ms" }}>
            <WeeklyChallenge />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: "250ms" }}>
            <DailyActivity />
          </div>
        </div>

        {/* Right Column - Social */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
            <TeamLeaderboard />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
            <TeamChallenges />
          </div>
        </div>

        {/* Full Width - Badges */}
        <div className="col-span-12 animate-fade-in" style={{ animationDelay: "350ms" }}>
          <BadgeGallery />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
