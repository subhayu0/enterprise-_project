import { Layout } from "@/components/Layout";
import { useProducts, useInventory } from "@/hooks/use-dashboard-data";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

export default function Products() {
  const { data: products } = useProducts();
  const { data: inventory } = useInventory();
  const [search, setSearch] = useState("");

  const filteredProducts = products?.filter(p => 
    p.productName.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  ) || [];

  // Combine products with inventory info
  const productsWithStock = filteredProducts.map(product => {
    const stockItem = inventory?.find(i => i.productId === product.id);
    return {
      ...product,
      stock: stockItem?.currentStockUnits || 0,
      status: stockItem?.stockStatus || 'Unknown'
    };
  });

  const stockStatusData = inventory?.reduce((acc: any[], item) => {
    const existing = acc.find(i => i.name === item.stockStatus);
    if (existing) {
      existing.value++;
    } else {
      acc.push({ name: item.stockStatus, value: 1 });
    }
    return acc;
  }, []) || [];

  const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Products & Inventory</h1>
          <p className="text-muted-foreground mt-1">Manage catalog and track stock levels.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="md:col-span-2 border-border shadow-sm">
          <CardHeader>
             <CardTitle className="font-display">Stock Status Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-[250px] flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stockStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stockStatusData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend layout="vertical" verticalAlign="middle" align="right" />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-primary text-primary-foreground border-none shadow-lg">
          <CardContent className="flex flex-col justify-center items-center h-full text-center p-6">
            <h3 className="text-4xl font-bold mb-2">{inventory?.filter(i => i.stockStatus === 'Low Stock').length || 0}</h3>
            <p className="text-primary-foreground/80 font-medium">Low Stock Alerts</p>
            <div className="mt-6 w-full bg-white/20 h-px"></div>
            <p className="text-sm mt-4 text-primary-foreground/70">Requires immediate attention</p>
          </CardContent>
        </Card>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              className="pl-9 bg-background" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Product Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price (NPR)</TableHead>
              <TableHead>Wholesale</TableHead>
              <TableHead>Est. Profit</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Popularity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productsWithStock.slice(0, 20).map((product) => (
              <TableRow key={product.id} className="hover:bg-muted/30">
                <TableCell className="font-medium">{product.productName}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>{Number(product.mrp).toLocaleString()}</TableCell>
                <TableCell>{Number(product.wholesalePrice).toLocaleString()}</TableCell>
                <TableCell>
                  <span className={`font-medium ${(Number(product.mrp) - Number(product.unitCost || 0)) > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    NPR {(Number(product.mrp) - Number(product.unitCost || 0)).toLocaleString()}
                  </span>
                </TableCell>
                <TableCell>{product.stock} units</TableCell>
                <TableCell>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                    product.status === 'In Stock' 
                      ? 'bg-green-50 text-green-700 border-green-200' 
                      : product.status === 'Low Stock'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-gray-50 text-gray-700 border-gray-200'
                  }`}>
                    {product.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary" 
                        style={{ width: `${Math.min(Number(product.popularityScore) * 10, 100)}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{product.popularityScore}</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Layout>
  );
}
