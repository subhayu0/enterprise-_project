import { Layout } from "@/components/Layout";
import { useStatsSummary } from "@/hooks/use-dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertTriangle 
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Routes() {
  const { data: stats, isLoading } = useStatsSummary();

  if (isLoading) {
    return (
      <Layout>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-[300px] w-full rounded-2xl" />
          <Skeleton className="h-[300px] w-full rounded-2xl" />
        </div>
      </Layout>
    );
  }

  const { bestRoute, worstRoute } = stats || {};

  const routeCoverage = {
    "Route A": "Thamel / New Road / Asan",
    "Route B": "Chabahil / Boudha",
    "Route C": "Kalanki / Kalimati",
    "Route D": "Patan / Jawalakhel",
    "Route E": "Bhaktapur / Thimi",
    "Route F": "Sanepa / Jhamsikhel"
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground">Route Performance</h1>
        <p className="text-muted-foreground mt-1">Analysis of distribution efficiency across Kathmandu Valley.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Best Route */}
        {bestRoute && (
          <Card className="border-green-100 dark:border-green-900 overflow-hidden hover-elevate">
            <CardHeader className="bg-green-50/50 dark:bg-green-900/10 border-b border-green-100 dark:border-green-900 flex flex-col items-start gap-1">
              <div className="flex items-center justify-between w-full gap-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="text-green-600 w-5 h-5" />
                  <CardTitle className="text-green-900 dark:text-green-100">Best Route: {bestRoute.route}</CardTitle>
                </div>
                <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">Efficient</Badge>
              </div>
              <p className="text-sm font-medium text-green-700/70 dark:text-green-300/70 ml-7">
                {routeCoverage[bestRoute.route as keyof typeof routeCoverage]}
              </p>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">On-Time Rate</p>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-2xl font-bold font-mono text-green-700">{bestRoute.onTimeRate}%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Avg Rating</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold font-mono text-green-700">{bestRoute.avgRating}/5.0</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Avg Time</p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-lg font-semibold">{bestRoute.avgTravelTime} min</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Total Deliveries</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-lg font-semibold">{bestRoute.total}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-muted rounded-lg border border-border">
                <p className="text-sm font-medium mb-1">Performance Insight</p>
                <p className="text-sm text-muted-foreground">
                  This route shows high reliability with minimal delays. Maintain current schedule and driver assignments.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Worst Route */}
        {worstRoute && (
          <Card className="border-red-100 dark:border-red-900 overflow-hidden hover-elevate">
            <CardHeader className="bg-red-50/50 dark:bg-red-900/10 border-b border-red-100 dark:border-red-900 flex flex-col items-start gap-1">
              <div className="flex items-center justify-between w-full gap-2">
                <div className="flex items-center gap-2">
                  <TrendingDown className="text-red-600 w-5 h-5" />
                  <CardTitle className="text-red-900 dark:text-red-100">Needs Optimization: {worstRoute.route}</CardTitle>
                </div>
                <Badge variant="outline" className="bg-red-100 text-red-700 border-red-200">Inefficient</Badge>
              </div>
              <p className="text-sm font-medium text-red-700/70 dark:text-red-300/70 ml-7">
                {routeCoverage[worstRoute.route as keyof typeof routeCoverage]}
              </p>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">On-Time Rate</p>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span className="text-2xl font-bold font-mono text-red-700">{worstRoute.onTimeRate}%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Avg Rating</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold font-mono text-red-700">{worstRoute.avgRating}/5.0</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Avg Time</p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-lg font-semibold">{worstRoute.avgTravelTime} min</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Total Deliveries</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-lg font-semibold">{worstRoute.total}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/5 rounded-lg border border-red-100 dark:border-red-900/20">
                <p className="text-sm font-medium text-red-800 dark:text-red-200 mb-1">Optimization Suggestion</p>
                <p className="text-sm text-red-700/80 dark:text-red-300/80">
                  Critical delays detected. Recommend re-evaluating delivery time windows or dividing the route to handle congestion.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
