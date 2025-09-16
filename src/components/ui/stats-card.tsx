import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import * as Icons from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: string;
}

export function StatsCard({ title, value, change, trend, icon }: StatsCardProps) {
  const IconComponent = (Icons as any)[icon] || Icons.BarChart3;
  
  const trendIcon = {
    up: TrendingUp,
    down: TrendingDown,
    neutral: Minus,
  }[trend];
  
  const TrendIcon = trendIcon;
  
  const trendColor = {
    up: "text-success",
    down: "text-destructive", 
    neutral: "text-muted-foreground",
  }[trend];

  const getIconColors = (icon: string) => {
    const iconColors = {
      "BarChart3": "bg-orange-500",
      "Users": "bg-blue-500", 
      "Activity": "bg-green-500",
      "Star": "bg-purple-500",
      "TrendingUp": "bg-emerald-500",
      "Clock": "bg-yellow-500"
    };
    return iconColors[icon as keyof typeof iconColors] || "bg-orange-500";
  };

  return (
    <Card className="bg-card border border-border hover:shadow-md transition-all duration-200 h-full">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              {title}
            </p>
            <div className="text-2xl font-bold text-foreground mb-3">
              {value}
            </div>
            <div className={`text-xs flex items-center gap-1 ${trendColor} font-medium`}>
              <TrendIcon className="h-3 w-3" />
              {change}
            </div>
          </div>
          <div className={`p-3 rounded-xl ${getIconColors(icon)} flex-shrink-0 shadow-md`}>
            <IconComponent className="h-5 w-5 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}