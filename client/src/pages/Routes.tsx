import { Layout } from "@/components/Layout";
import { useStatsSummary } from "@/hooks/use-dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from "recharts";
import { TrendingUp, TrendingDown, MapPin, Clock, Star } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Routes() {
  const { data: stats, isLoading } = useStatsSummary();

  if (isLoading) {
    return (
      <Layout>
        <Skeleton className="h-10 w-48 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-64 rounded-2xl" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      </Layout>
    );
  }

  const routeMetrics = (stats as any)?.routeMetrics || [];
  
  if (routeMetrics.length === 0) {
    return (
      <Layout>
        <div className="p-8 text-center text-muted-foreground bg-card rounded-2xl border border-dashed border-border">
          No route performance data available yet. Please ensure delivery data is seeded.
        </div>
      </Layout>
    );
  }

  // Best route: Highest on-time rate and rating
  const sortedByPerformance = [...routeMetrics].sort((a, b) => {
    const scoreA = (Number(a.onTimeRate) * 0.7) + (Number(a.avgRating) * 2 * 0.3);
    const scoreB = (Number(b.onTimeRate) * 0.7) + (Number(b.avgRating) * 2 * 0.3);
    return scoreB - scoreA;
  });

  const bestRoute = sortedByPerformance[0];
  const worstRoute = sortedByPerformance[sortedByPerformance.length - 1];

  const chartData = routeMetrics.map((r: any) => ({
    name: r.route,
    onTimeRate: r.onTimeRate,
    rating: r.avgRating,
    travelTime: r.avgTravelTime
  }));

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-display font-bold text-foreground">Route Analysis</h1>
        <p className="text-muted-foreground mt-1">Differentiating performance across distribution routes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Best Route Card */}
        <Card className="border-green-100 bg-green-50/30 overflow-hidden relative">
          <div className="absolute top-4 right-4 p-2 bg-green-100 text-green-700 rounded-full">
            <TrendingUp className="w-5 h-5" />
          </div>
          <CardHeader>
            <CardTitle className="text-green-800 flex items-center gap-2">
              <Star className="w-5 h-5 fill-green-500 text-green-500" />
              Best Performing Route
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-2xl font-bold text-green-900">{bestRoute?.route}</h3>
                <p className="text-sm text-green-700">Highest reliability and customer satisfaction</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/60 p-3 rounded-xl border border-green-100">
                  <p className="text-xs text-green-600 uppercase font-semibold">On-Time Rate</p>
                  <p className="text-xl font-bold text-green-900">{bestRoute?.onTimeRate}%</p>
                </div>
                <div className="bg-white/60 p-3 rounded-xl border border-green-100">
                  <p className="text-xs text-green-600 uppercase font-semibold">Avg. Rating</p>
                  <p className="text-xl font-bold text-green-900">{bestRoute?.avgRating}/5</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Worst Route Card */}
        <Card className="border-rose-100 bg-rose-50/30 overflow-hidden relative">
          <div className="absolute top-4 right-4 p-2 bg-rose-100 text-rose-700 rounded-full">
            <TrendingDown className="w-5 h-5" />
          </div>
          <CardHeader>
            <CardTitle className="text-rose-800 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-rose-500" />
              Route Needing Optimization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-2xl font-bold text-rose-900">{worstRoute?.route}</h3>
                <p className="text-sm text-rose-700">Requires logistics review and staff training</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/60 p-3 rounded-xl border border-rose-100">
                  <p className="text-xs text-rose-600 uppercase font-semibold">On-Time Rate</p>
                  <p className="text-xl font-bold text-rose-900">{worstRoute?.onTimeRate}%</p>
                </div>
                <div className="bg-white/60 p-3 rounded-xl border border-rose-100">
                  <p className="text-xs text-rose-600 uppercase font-semibold">Avg. Rating</p>
                  <p className="text-xl font-bold text-rose-900">{worstRoute?.avgRating}/5</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle className="font-display">Route Performance Comparison</CardTitle>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  angle={-45} 
                  textAnchor="end" 
                  interval={0}
                  height={80}
                  tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                />
                <YAxis 
                  yAxisId="left"
                  orientation="left" 
                  stroke="hsl(var(--primary))"
                  tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                  tickFormatter={(val) => `${val}%`}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right" 
                  stroke="hsl(var(--accent))"
                  tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                  domain={[0, 5]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend verticalAlign="top" align="right" />
                <Bar yAxisId="left" dataKey="onTimeRate" name="On-Time Rate (%)" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="rating" name="Customer Rating (0-5)" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <Clock className="w-5 h-5 text-muted-foreground" />
              Travel Time Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                />
                <YAxis 
                  tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                  tickFormatter={(val) => `${val}m`}
                />
                <Tooltip />
                <Bar dataKey="travelTime" name="Avg Travel Time (min)" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
