import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import { Target } from "lucide-react";

const goalData = [
  { name: "Steps Goals", completed: 18, total: 21, fill: "hsl(24 100% 60%)" },
  { name: "Exercise Goals", completed: 15, total: 21, fill: "hsl(212 55% 50%)" },
  { name: "Stand Goals", completed: 20, total: 21, fill: "hsl(28 100% 70%)" },
  { name: "Challenge Goals", completed: 12, total: 15, fill: "hsl(142 70% 45%)" },
];

const pieData = goalData.map((item) => ({
  name: item.name,
  value: Math.round((item.completed / item.total) * 100),
  fill: item.fill,
}));

const chartConfig = {
  steps: {
    label: "Steps",
    color: "hsl(24 100% 60%)",
  },
  exercise: {
    label: "Exercise",
    color: "hsl(212 55% 50%)",
  },
  stand: {
    label: "Stand",
    color: "hsl(28 100% 70%)",
  },
  challenge: {
    label: "Challenge",
    color: "hsl(142 70% 45%)",
  },
};

export const GoalCompletionChart = () => {
  const totalCompleted = goalData.reduce((sum, g) => sum + g.completed, 0);
  const totalGoals = goalData.reduce((sum, g) => sum + g.total, 0);
  const overallRate = Math.round((totalCompleted / totalGoals) * 100);

  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold text-foreground">Goal Completion Rates</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            {totalCompleted} of {totalGoals} goals completed
          </p>
        </div>
        <div className="flex items-center gap-2 text-success">
          <Target className="h-4 w-4" />
          <span className="text-sm font-medium">{overallRate}%</span>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartTooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                        <p className="text-sm font-medium text-foreground">{payload[0].name}</p>
                        <p className="text-sm text-muted-foreground">{payload[0].value}% Complete</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
        
        <div className="grid grid-cols-2 gap-3 mt-4">
          {goalData.map((goal, index) => (
            <div key={index} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: goal.fill }}
              />
              <span className="text-xs text-muted-foreground">
                {goal.name}: {Math.round((goal.completed / goal.total) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
