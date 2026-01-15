import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Construction } from "lucide-react";

const Activity = () => {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 mb-6">
          <Construction className="h-8 w-8 text-accent" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Activity History</h1>
        <p className="text-muted-foreground mt-2 max-w-md">
          Detailed activity tracking and history will be available here. Track your workouts, steps, and health metrics over time.
        </p>
      </div>
    </DashboardLayout>
  );
};

export default Activity;
