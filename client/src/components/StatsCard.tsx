import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon: LucideIcon;
  description?: string;
  color?: "blue" | "purple" | "green" | "orange";
}

const colorMap = {
  blue: "bg-blue-50 text-blue-600 border-blue-100",
  purple: "bg-purple-50 text-purple-600 border-purple-100",
  green: "bg-emerald-50 text-emerald-600 border-emerald-100",
  orange: "bg-amber-50 text-amber-600 border-amber-100",
};

const iconMap = {
  blue: "text-blue-600",
  purple: "text-purple-600",
  green: "text-emerald-600",
  orange: "text-amber-600",
};

export function StatsCard({ title, value, trend, icon: Icon, description, color = "blue" }: StatsCardProps) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all duration-300 group">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h3 className="text-2xl font-display font-bold text-foreground tracking-tight">{value}</h3>
        </div>
        <div className={cn("p-3 rounded-xl transition-transform group-hover:scale-110 duration-300", colorMap[color])}>
          <Icon className={cn("w-5 h-5", iconMap[color])} />
        </div>
      </div>
      
      {(trend || description) && (
        <div className="mt-4 flex items-center gap-2 text-sm">
          {trend && (
            <span className={cn(
              "font-medium px-2 py-0.5 rounded-full text-xs",
              trend.isPositive ? "text-emerald-700 bg-emerald-100" : "text-rose-700 bg-rose-100"
            )}>
              {trend.isPositive ? "+" : ""}{trend.value}%
            </span>
          )}
          {description && (
            <span className="text-muted-foreground text-xs">{description}</span>
          )}
        </div>
      )}
    </div>
  );
}
