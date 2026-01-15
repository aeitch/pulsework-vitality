import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from "recharts";
import { TrendingUp } from "lucide-react";

const weeklyData = [
  { day: "Mon", steps: 8500, calories: 320, exercise: 45 },
  { day: "Tue", steps: 12000, calories: 480, exercise: 62 },
  { day: "Wed", steps: 9200, calories: 390, exercise: 38 },
  { day: "Thu", steps: 11500, calories: 445, exercise: 55 },
  { day: "Fri", steps: 7800, calories: 290, exercise: 32 },
  { day: "Sat", steps: 14200, calories: 560, exercise: 75 },
  { day: "Sun", steps: 10500, calories: 410, exercise: 48 },
];

const chartConfig = {
  steps: {
    label: "Steps",
    color: "hsl(24 100% 60%)",
  },
  calories: {
    label: "Calories",
    color: "hsl(212 55% 50%)",
  },
  exercise: {
    label: "Exercise (min)",
    color: "hsl(28 100% 70%)",
  },
};

export const WeeklyTrendsChart = () => {
  const totalSteps = weeklyData.reduce((sum, day) => sum + day.steps, 0);
  const avgSteps = Math.round(totalSteps / 7);
  
  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold text-foreground">Weekly Activity Trends</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Avg. {avgSteps.toLocaleString()} steps/day
          </p>
        </div>
        <div className="flex items-center gap-2 text-success">
          <TrendingUp className="h-4 w-4" />
          <span className="text-sm font-medium">+12%</span>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="stepsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(24 100% 60%)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="hsl(24 100% 60%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="caloriesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(212 55% 50%)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="hsl(212 55% 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="steps"
                stroke="hsl(24 100% 60%)"
                strokeWidth={2}
                fill="url(#stepsGradient)"
              />
              <Area
                type="monotone"
                dataKey="calories"
                stroke="hsl(212 55% 50%)"
                strokeWidth={2}
                fill="url(#caloriesGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
