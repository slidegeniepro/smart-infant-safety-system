import { cn } from "@/lib/utils";
import type { Status } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type SensorCardProps = {
  title: string;
  value: string;
  status: Status;
  icon: React.ReactNode;
  description: string;
};

const statusStyles: Record<Status, string> = {
  Safe: "border-success/50 bg-success/5 text-success",
  Warning: "border-warning/50 bg-warning/5 text-warning-foreground",
  Danger: "border-destructive/50 bg-destructive/5 text-destructive",
};

const statusTextStyles: Record<Status, string> = {
  Safe: "text-success",
  Warning: "text-warning",
  Danger: "text-destructive",
};


export function SensorCard({ title, value, status, icon, description }: SensorCardProps) {
  return (
    <Card className={cn("transition-colors", statusStyles[status])}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-foreground">{title}</CardTitle>
        <div className={cn("size-6", statusTextStyles[status])}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className={cn("text-4xl font-bold", statusTextStyles[status])}>{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
