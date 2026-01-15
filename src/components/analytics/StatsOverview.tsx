import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Activity, Flame, Clock, Heart } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  iconBg: string;
}

const StatCard = ({ title, value, change, icon, iconBg }: StatCardProps) => {
  const isPositive = change >= 0;
  
  return (
    <Card className="glass-card">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
            {icon}
          </div>
          <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-success' : 'text-destructive'}`}>
            {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            <span className="font-medium">{Math.abs(change)}%</span>
          </div>
        </div>
        <div className="mt-3">
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export const StatsOverview = () => {
  const stats = [
    {
      title: "Avg. Daily Steps",
      value: "10,547",
      change: 12,
      icon: <Activity className="h-5 w-5 text-accent" />,
      iconBg: "bg-accent/10",
    },
    {
      title: "Calories Burned",
      value: "2,845",
      change: 8,
      icon: <Flame className="h-5 w-5 text-orange-500" />,
      iconBg: "bg-orange-500/10",
    },
    {
      title: "Active Minutes",
      value: "312",
      change: -3,
      icon: <Clock className="h-5 w-5 text-primary" />,
      iconBg: "bg-primary/10",
    },
    {
      title: "Avg. Heart Rate",
      value: "72 bpm",
      change: 2,
      icon: <Heart className="h-5 w-5 text-red-500" />,
      iconBg: "bg-red-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};
