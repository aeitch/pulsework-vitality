import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from "recharts";
import { Calendar } from "lucide-react";

const monthlyData = [
  { week: "Week 1", steps: 58000, goal: 70000 },
  { week: "Week 2", steps: 72000, goal: 70000 },
  { week: "Week 3", steps: 65000, goal: 70000 },
  { week: "Week 4", steps: 78000, goal: 70000 },
];

const chartConfig = {
  steps: {
    label: "Steps",
    color: "hsl(24 100% 60%)",
  },
  goal: {
    label: "Goal",
    color: "hsl(212 55% 50%)",
  },
};

export const MonthlyTrendsChart = () => {
  const totalSteps = monthlyData.reduce((sum, week) => sum + week.steps, 0);
  const totalGoal = monthlyData.reduce((sum, week) => sum + week.goal, 0);
  const completion = Math.round((totalSteps / totalGoal) * 100);
  
  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold text-foreground">Monthly Progress</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            {totalSteps.toLocaleString()} / {totalGoal.toLocaleString()} steps
          </p>
        </div>
        <div className="flex items-center gap-2 text-accent">
          <Calendar className="h-4 w-4" />
          <span className="text-sm font-medium">{completion}% Complete</span>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="week" 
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
              <Bar 
                dataKey="goal" 
                fill="hsl(212 55% 50%)" 
                radius={[4, 4, 0, 0]}
                opacity={0.3}
              />
              <Bar 
                dataKey="steps" 
                fill="hsl(24 100% 60%)" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
