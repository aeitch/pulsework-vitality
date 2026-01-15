import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { WeeklyTrendsChart } from "@/components/analytics/WeeklyTrendsChart";
import { MonthlyTrendsChart } from "@/components/analytics/MonthlyTrendsChart";
import { GoalCompletionChart } from "@/components/analytics/GoalCompletionChart";
import { TeamPerformanceChart } from "@/components/analytics/TeamPerformanceChart";
import { StatsOverview } from "@/components/analytics/StatsOverview";
import { TimeRangeSelector } from "@/components/analytics/TimeRangeSelector";
import { BarChart3 } from "lucide-react";

const Analytics = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-orange-light">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Analytics Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Track your progress and performance insights
              </p>
            </div>
          </div>
          <TimeRangeSelector />
        </div>

        {/* Stats Overview */}
        <StatsOverview />

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WeeklyTrendsChart />
          <MonthlyTrendsChart />
          <GoalCompletionChart />
          <TeamPerformanceChart />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
