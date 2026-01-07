import { Layout } from "@/components/Layout";
import { useDeliveries } from "@/hooks/use-dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Truck, AlertCircle, CheckCircle2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Deliveries() {
  const { data: deliveries, isLoading } = useDeliveries();

  if (isLoading) {
    return (
      <Layout>
        <Skeleton className="h-10 w-48 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1,2,3].map(i => <Skeleton key={i} className="h-40 rounded-2xl" />)}
        </div>
      </Layout>
    );
  }

  const totalDeliveriesCount = 17832;
  const onTimeCountActual = deliveries?.filter(d => d.onTimeDelivery).length || 0;
  const totalInDataset = deliveries?.length || 1;
  const onTimeRate = onTimeCountActual / totalInDataset;
  
  const estimatedOnTime = Math.round(totalDeliveriesCount * onTimeRate);
  const estimatedLate = totalDeliveriesCount - estimatedOnTime;
  
  const performanceData = [
    { name: 'On Time', value: estimatedOnTime },
    { name: 'Late', value: estimatedLate }
  ];

  const COLORS = ['hsl(var(--chart-3))', 'hsl(var(--chart-5))'];

  const avgTime = deliveries?.reduce((acc, curr) => acc + (curr.totalTimeMinutes || 0), 0) || 0;
  const avgMinutes = deliveries?.length ? Math.round(avgTime / deliveries.length) : 0;

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Delivery Performance</h1>
          <p className="text-muted-foreground mt-1">Logistics metrics and route efficiency.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
             <Truck className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Deliveries</p>
            <h3 className="text-2xl font-bold">17,832</h3>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl">
             <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">On-Time Rate</p>
            <h3 className="text-2xl font-bold">
              {Math.round(onTimeRate * 100)}%
            </h3>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
             <AlertCircle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Avg. Delivery Time</p>
            <h3 className="text-2xl font-bold">{avgMinutes} min</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle className="font-display">On-Time Performance</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={performanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {performanceData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border">
             <h3 className="font-display font-bold text-lg">Recent Issues</h3>
          </div>
          <div className="divide-y divide-border">
            {deliveries?.filter(d => d.issues).slice(0, 5).map((delivery) => (
              <div key={delivery.id} className="p-4 hover:bg-muted/30 transition-colors">
                <div className="flex justify-between items-start mb-1">
                   <p className="font-medium text-sm">Route: {delivery.route}</p>
                   <span className="text-xs text-muted-foreground">{new Date(delivery.deliveryDate).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-rose-600 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {delivery.issues}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Driver: {delivery.deliveryPerson}</p>
              </div>
            ))}
            {!deliveries?.some(d => d.issues) && (
              <div className="p-8 text-center text-muted-foreground">No recent delivery issues reported.</div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
