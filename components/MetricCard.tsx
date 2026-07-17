import { TrendingDown, TrendingUp } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

type MetricCardProps = {
  title: string
  value: string
  trend: number
  trendLabel?: string
}

export default function MetricCard({ title, value, trend, trendLabel = "Updated" }: MetricCardProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Badge variant="secondary" className="text-xs">
          {trendLabel}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <div className="flex items-center gap-2 text-xs">
          {trend >= 0 ? (
            <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-destructive" />
          )}
          <span className={trend >= 0 ? "text-emerald-600" : "text-destructive"}>{Math.abs(trend)}%</span>
          <span className="text-muted-foreground">vs last period</span>
        </div>
      </CardContent>
    </Card>
  )
}