import { Layout } from "@/components/Layout";
import { useRetailers } from "@/hooks/use-dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { MapPin, Phone, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Retailers() {
  const { data: retailers, isLoading } = useRetailers();

  if (isLoading) {
    return (
      <Layout>
        <div className="space-y-6">
          <Skeleton className="h-10 w-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-40 rounded-2xl" />)}
          </div>
        </div>
      </Layout>
    );
  }

  const zoneData = retailers?.reduce((acc: any[], retailer) => {
    const existing = acc.find(item => item.name === retailer.zone);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ name: retailer.zone, count: 1 });
    }
    return acc;
  }, []) || [];

  return (
    <Layout>
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Retailer Network</h1>
          <p className="text-muted-foreground mt-1">Manage partner relationships and territories.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2 border-border shadow-sm">
          <CardHeader>
            <CardTitle className="font-display">Retailers by Zone</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={zoneData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                <Tooltip 
                  cursor={{fill: 'hsl(var(--muted)/0.3)'}}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-6 text-white shadow-lg">
            <p className="text-white/80 font-medium mb-1">Total Retailers</p>
            <h2 className="text-4xl font-bold mb-4">{retailers?.length}</h2>
            <div className="flex items-center gap-2 text-sm bg-white/20 w-fit px-3 py-1 rounded-full">
              <span>Active Partners</span>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg mb-2">Top Performer</h3>
            {retailers?.[0] && (
               <div className="mt-4">
                 <p className="font-display font-bold text-xl text-primary">{retailers[0].name}</p>
                 <p className="text-sm text-muted-foreground">{retailers[0].locality}, {retailers[0].zone}</p>
                 <div className="mt-4 flex items-center gap-2 text-sm">
                   <span className="font-semibold">Potential:</span>
                   <span>NPR {Number(retailers[0].monthlyPotential).toLocaleString()}</span>
                 </div>
               </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {retailers?.slice(0, 9).map((retailer) => (
          <div key={retailer.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold font-display text-lg truncate pr-2">{retailer.name}</h3>
              <span className={`px-2 py-0.5 text-xs rounded-full border ${
                retailer.isActive 
                  ? 'bg-green-50 text-green-700 border-green-200' 
                  : 'bg-gray-50 text-gray-700 border-gray-200'
              }`}>
                {retailer.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{retailer.locality}, {retailer.zone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{retailer.operatingHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{retailer.type}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Credit Limit</span>
              <span className="font-bold">NPR {Number(retailer.creditLimit).toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
