import { Layout } from "@/components/Layout";
import { StatsCard } from "@/components/StatsCard";
import { useStatsSummary, useOrders, useProducts } from "@/hooks/use-dashboard-data";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar 
} from "recharts";
import { DollarSign, ShoppingBag, Users, Clock, ArrowUpRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format, subDays } from "date-fns";

export default function Home() {
  const { data: stats, isLoading: statsLoading } = useStatsSummary();
  const { data: orders, isLoading: ordersLoading } = useOrders();
  const { data: products, isLoading: productsLoading } = useProducts();

  // Prepare chart data
  const revenueData = orders?.reduce((acc: any[], order) => {
    const date = new Date(order.orderDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const existing = acc.find(item => item.date === date);
    if (existing) {
      existing.amount += Number(order.finalAmount);
    } else {
      acc.push({ date, amount: Number(order.finalAmount) });
    }
    return acc;
  }, []).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).slice(-7) || [];

  const topProducts = products?.sort((a, b) => Number(b.popularityScore) - Number(a.popularityScore))
    .slice(0, 5)
    .map(p => ({
      name: p.productName.length > 15 ? p.productName.substring(0, 15) + '...' : p.productName,
      score: Number(p.popularityScore)
    })) || [];

  if (statsLoading || ordersLoading || productsLoading) {
    return (
      <Layout>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-40 w-full rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-[400px] w-full rounded-2xl mt-8" />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your business performance.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white px-3 py-1.5 rounded-full border border-border shadow-sm">
          <span>Last updated: {format(new Date(), "MMM d, yyyy HH:mm")}</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Revenue"
          value={`NPR ${(stats?.totalRevenue || 0).toLocaleString()}`}
          icon={DollarSign}
          trend={{ value: 12.5, isPositive: true }}
          color="blue"
          description="vs. last month"
        />
        <StatsCard
          title="Total Orders"
          value={(stats?.totalOrders || 0).toLocaleString()}
          icon={ShoppingBag}
          trend={{ value: 8.2, isPositive: true }}
          color="purple"
          description="Processing efficiently"
        />
        <StatsCard
          title="Active Retailers"
          value={stats?.activeRetailers || 0}
          icon={Users}
          trend={{ value: 2.1, isPositive: false }}
          color="orange"
          description="Needs attention"
        />
        <StatsCard
          title="On-Time Delivery"
          value={`${(stats?.onTimeDeliveryRate || 0).toFixed(1)}%`}
          icon={Clock}
          color="green"
          description="Excellent performance"
        />
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold font-display">Revenue Overview</h3>
              <p className="text-sm text-muted-foreground">Daily revenue for the past week</p>
            </div>
            <button className="p-2 hover:bg-muted rounded-full transition-colors">
              <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                  tickFormatter={(value) => `NPR ${value/1000}k`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value: number) => [`NPR ${value.toLocaleString()}`, "Revenue"]}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
          <h3 className="text-lg font-bold font-display mb-2">Top Products</h3>
          <p className="text-sm text-muted-foreground mb-6">By popularity score</p>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProducts} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  width={100}
                  axisLine={false} 
                  tickLine={false}
                  tick={{fill: 'hsl(var(--foreground))', fontSize: 12, fontWeight: 500}}
                />
                <Tooltip 
                   cursor={{fill: 'transparent'}}
                   contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Bar 
                  dataKey="score" 
                  fill="hsl(var(--accent))" 
                  radius={[0, 4, 4, 0]} 
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </Layout>
  );
}
