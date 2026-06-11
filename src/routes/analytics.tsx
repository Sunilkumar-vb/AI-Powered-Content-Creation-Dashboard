import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — Lumen AI" }] }),
  component: AnalyticsPage,
});

const gen = (n: number) =>
  Array.from({ length: n }, (_, i) => ({
    day: `D${i + 1}`,
    views: Math.round(200 + Math.random() * 800),
    engagement: Math.round(40 + Math.random() * 60),
  }));

const channels = [
  { name: "Blog", value: 42 },
  { name: "Twitter", value: 28 },
  { name: "LinkedIn", value: 18 },
  { name: "Newsletter", value: 12 },
];
const COLORS = ["oklch(0.58 0.22 265)", "oklch(0.7 0.18 200)", "oklch(0.75 0.16 145)", "oklch(0.72 0.2 50)"];

function AnalyticsPage() {
  const [range, setRange] = useState<7 | 30>(7);
  const data = gen(range);

  return (
    <AppShell title="Analytics">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Analytics</h2>
          <p className="text-sm text-muted-foreground">Track how your content is performing.</p>
        </div>
        <div className="flex gap-2">
          <Button variant={range === 7 ? "default" : "outline"} size="sm" onClick={() => setRange(7)}>Last 7 days</Button>
          <Button variant={range === 30 ? "default" : "outline"} size="sm" onClick={() => setRange(30)}>Last 30 days</Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Content performance</CardTitle></CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.58 0.22 265)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="oklch(0.58 0.22 265)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="day" fontSize={11} />
                  <YAxis fontSize={11} />
                  <Tooltip />
                  <Area type="monotone" dataKey="views" stroke="oklch(0.58 0.22 265)" fill="url(#g)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Channels</CardTitle></CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={channels} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                    {channels.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      <Card className="mt-4">
        <CardHeader><CardTitle className="text-base">Engagement rate</CardTitle></CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="day" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Bar dataKey="engagement" fill="oklch(0.7 0.18 200)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </AppShell>
  );
}