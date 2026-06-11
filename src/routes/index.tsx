import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FolderKanban, FileText, TrendingUp, Activity, ArrowUpRight } from "lucide-react";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Lumen AI" },
      { name: "description", content: "Your AI-powered content creation dashboard." },
    ],
  }),
  component: DashboardPage,
});

const postsData = [
  { day: "Mon", posts: 4 },
  { day: "Tue", posts: 7 },
  { day: "Wed", posts: 5 },
  { day: "Thu", posts: 9 },
  { day: "Fri", posts: 12 },
  { day: "Sat", posts: 6 },
  { day: "Sun", posts: 8 },
];
const engagementData = [
  { day: "Mon", score: 62 },
  { day: "Tue", score: 71 },
  { day: "Wed", score: 68 },
  { day: "Thu", score: 80 },
  { day: "Fri", score: 88 },
  { day: "Sat", score: 76 },
  { day: "Sun", score: 92 },
];

function Stat({
  label,
  value,
  delta,
  Icon,
}: {
  label: string;
  value: string;
  delta: string;
  Icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{label}</p>
            <p className="text-2xl font-bold mt-2">{value}</p>
            <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3" /> {delta}
            </p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DashboardPage() {
  const { projects } = useStore();
  const totalContent = projects.reduce((n, p) => n + p.contents.length, 0);
  const recent = projects
    .flatMap((p) => p.contents.map((c) => ({ ...c, project: p.name })))
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 5);

  return (
    <AppShell title="Dashboard">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Welcome back 👋</h2>
          <p className="text-muted-foreground text-sm">Here's a snapshot of your content performance.</p>
        </div>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          <Stat label="Projects" value={String(projects.length)} delta="+2 this week" Icon={FolderKanban} />
          <Stat label="Content Pieces" value={String(totalContent)} delta="+12 this week" Icon={FileText} />
          <Stat label="Engagement Score" value="87" delta="+4.2%" Icon={TrendingUp} />
          <Stat label="Activity" value="124" delta="+18 today" Icon={Activity} />
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Posts per day</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={postsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                    <XAxis dataKey="day" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="posts" fill="oklch(0.58 0.22 265)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Engagement trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={engagementData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="day" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="oklch(0.58 0.22 265)" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent activity</CardTitle>
          </CardHeader>
          <CardContent>
            {recent.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No activity yet.</p>
            ) : (
              <ul className="divide-y">
                {recent.map((c) => (
                  <li key={c.id} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{c.title}</p>
                      <p className="text-xs text-muted-foreground">{c.project}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(c.updatedAt).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
