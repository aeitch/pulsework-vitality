import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Construction } from "lucide-react";

const Analytics = () => {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 mb-6">
          <Construction className="h-8 w-8 text-accent" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-2 max-w-md">
          Advanced analytics and insights will be available here. View trends, compare performance, and get personalized recommendations.
        </p>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
