import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

export function StatCard({ label, value, icon, trend }: { label: string; value: string; icon?: ReactNode; trend?: { value: string; up: boolean } }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{label}</p>
          {icon && <div className="text-muted-foreground">{icon}</div>}
        </div>
        <div className="mt-2 flex items-end justify-between">
          <span className="text-3xl font-semibold tracking-tight tabular-nums">{value}</span>
          {trend && (
            <span className={"text-sm font-medium " + (trend.up ? "text-success" : "text-destructive")}>
              {trend.up ? "↑" : "↓"} {trend.value}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}