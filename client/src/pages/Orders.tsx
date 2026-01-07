import { Layout } from "@/components/Layout";
import { useOrders } from "@/hooks/use-dashboard-data";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export default function Orders() {
  const { data: orders, isLoading } = useOrders();

  if (isLoading) {
    return (
      <Layout>
        <div className="space-y-6">
          <Skeleton className="h-10 w-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Skeleton className="h-[300px] w-full rounded-2xl" />
             <Skeleton className="h-[300px] w-full rounded-2xl" />
          </div>
          <Skeleton className="h-[400px] w-full rounded-2xl" />
        </div>
      </Layout>
    );
  }

  // Calculate status distribution
  const statusData = orders?.reduce((acc: any[], order) => {
    const existing = acc.find(item => item.name === order.status);
    if (existing) {
      existing.value++;
    } else {
      acc.push({ name: order.status, value: 1 });
    }
    return acc;
  }, []) || [];

  // Calculate payment method distribution
  const paymentData = orders?.reduce((acc: any[], order) => {
    const existing = acc.find(item => item.name === order.paymentMethod);
    if (existing) {
      existing.value++;
    } else {
      acc.push({ name: order.paymentMethod, value: 1 });
    }
    return acc;
  }, []) || [];

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

  // Calculate pending payments
  const pendingOrders = orders?.filter(o => o.paymentStatus !== 'Paid') || [];
  const paidOrders = orders?.filter(o => o.paymentStatus === 'Paid') || [];
  const totalPendingAmount = pendingOrders.reduce((sum, o) => sum + Number(o.finalAmount), 0);
  const totalPaidAmount = paidOrders.reduce((sum, o) => sum + Number(o.finalAmount), 0);

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Sales & Orders</h1>
          <p className="text-muted-foreground mt-1">Track orders and sales performance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <Card className="hover-elevate">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider truncate">Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold truncate">{orders?.length || 0}</div>
          </CardContent>
        </Card>
        <Card className="hover-elevate border-blue-100 dark:border-blue-900 bg-blue-50/30 dark:bg-blue-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-blue-700 dark:text-blue-300 uppercase tracking-wider truncate">Payments Done</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-blue-700 dark:text-blue-400 truncate">{paidOrders.length}</div>
          </CardContent>
        </Card>
        <Card className="hover-elevate border-blue-100 dark:border-blue-900 bg-blue-50/30 dark:bg-blue-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-blue-700 dark:text-blue-300 uppercase tracking-wider truncate">Paid Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-blue-700 dark:text-blue-400 truncate">Rs. {totalPaidAmount.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="hover-elevate border-rose-100 dark:border-rose-900 bg-rose-50/30 dark:bg-rose-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-rose-700 dark:text-rose-300 uppercase tracking-wider truncate">Pending Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-rose-700 dark:text-rose-400">{pendingOrders.length}</div>
          </CardContent>
        </Card>
        <Card className="hover-elevate border-rose-100 dark:border-rose-900 bg-rose-50/30 dark:bg-rose-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-rose-700 dark:text-rose-300 uppercase tracking-wider truncate">Unpaid Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-rose-700 dark:text-rose-400 truncate">Rs. {totalPendingAmount.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="shadow-sm border-border">
          <CardHeader>
            <CardTitle className="text-lg font-display">Order Status Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border">
          <CardHeader>
            <CardTitle className="text-lg font-display">Payment Methods</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {paymentData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden mb-8">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-bold font-display">Orders Awaiting Payment</h3>
          <Badge variant="outline" className="bg-rose-50 text-rose-700 border-rose-200">
            {pendingOrders.length} Pending
          </Badge>
        </div>
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Retailer ID</TableHead>
              <TableHead className="text-right">Amount (NPR)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingOrders.slice(0, 5).map((order) => (
              <TableRow key={order.id} className="hover:bg-muted/30 transition-colors">
                <TableCell className="font-medium">#{order.id}</TableCell>
                <TableCell>{format(new Date(order.orderDate), "MMM d, yyyy")}</TableCell>
                <TableCell>
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium border bg-amber-50 text-amber-700 border-amber-200">
                    {order.status}
                  </span>
                </TableCell>
                <TableCell>Retailer #{order.retailerId}</TableCell>
                <TableCell className="text-right font-medium text-rose-600">
                  {Number(order.finalAmount).toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
            {pendingOrders.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No pending payments found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-bold font-display">Recent Orders</h3>
        </div>
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Items</TableHead>
              <TableHead className="text-right">Amount (NPR)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders?.slice(0, 10).map((order) => (
              <TableRow key={order.id} className="hover:bg-muted/30 transition-colors">
                <TableCell className="font-medium">#{order.id}</TableCell>
                <TableCell>{format(new Date(order.orderDate), "MMM d, yyyy")}</TableCell>
                <TableCell>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                    order.status === 'Completed' 
                      ? 'bg-green-50 text-green-700 border-green-200' 
                      : order.status === 'Pending'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-gray-50 text-gray-700 border-gray-200'
                  }`}>
                    {order.status}
                  </span>
                </TableCell>
                <TableCell>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                    order.paymentStatus === 'Paid'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}>
                    {order.paymentStatus}
                  </span>
                </TableCell>
                <TableCell>{order.numItems}</TableCell>
                <TableCell className="text-right font-medium">
                  {Number(order.finalAmount).toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Layout>
  );
}
