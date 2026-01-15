import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, LabelList, Cell } from "recharts";
import { Trophy } from "lucide-react";

const teamData = [
  { name: "Marketing", points: 12450, members: 8, color: "hsl(24 100% 60%)" },
  { name: "Engineering", points: 11200, members: 12, color: "hsl(212 55% 50%)" },
  { name: "Sales", points: 10800, members: 10, color: "hsl(28 100% 70%)" },
  { name: "Design", points: 9500, members: 6, color: "hsl(142 70% 45%)" },
  { name: "HR", points: 8200, members: 4, color: "hsl(38 92% 50%)" },
];

const chartConfig = {
  points: {
    label: "Points",
    color: "hsl(24 100% 60%)",
  },
};

export const TeamPerformanceChart = () => {
  const topTeam = teamData[0];
  
  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold text-foreground">Team Performance</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Weekly leaderboard standings
          </p>
        </div>
        <div className="flex items-center gap-2 text-accent">
          <Trophy className="h-4 w-4" />
          <span className="text-sm font-medium">{topTeam.name} Leading</span>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={teamData} 
              layout="vertical"
              margin={{ top: 10, right: 60, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis 
                type="number"
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              />
              <YAxis 
                type="category"
                dataKey="name"
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                width={80}
              />
              <ChartTooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                        <p className="text-sm font-medium text-foreground">{data.name}</p>
                        <p className="text-sm text-accent">{data.points.toLocaleString()} points</p>
                        <p className="text-xs text-muted-foreground">{data.members} members</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar 
                dataKey="points" 
                radius={[0, 4, 4, 0]}
              >
                {teamData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
                <LabelList 
                  dataKey="points" 
                  position="right"
                  formatter={(value: number) => value.toLocaleString()}
                  style={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
