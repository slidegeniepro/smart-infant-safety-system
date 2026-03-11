"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockAlertHistory } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import type { AlertRecord } from "@/lib/types";
import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const getBadgeVariant = (type: AlertRecord['type']) => {
  switch (type) {
    case 'High Temperature':
      return 'destructive';
    case 'Air Pollution':
      return 'destructive';
    case 'Baby Cry':
      return 'default';
    default:
      return 'secondary';
  }
}

export default function HistoryPage() {
  const sortedHistory = [...mockAlertHistory].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Alert History</h1>
        <p className="text-muted-foreground">
          Review past alerts and events.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Past Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Alert Type</TableHead>
                <TableHead>Value</TableHead>
                <TableHead className="text-right">Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedHistory.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell>
                    <Badge variant={getBadgeVariant(alert.type)}>{alert.type}</Badge>
                  </TableCell>
                  <TableCell>{alert.value}</TableCell>
                  <TableCell className="text-right">
                    {isClient ? (
                      alert.timestamp.toLocaleString()
                    ) : (
                      <Skeleton className="h-4 w-32 ml-auto" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
