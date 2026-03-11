"use client";

import { useState, useEffect, useMemo } from "react";
import { AirVent, Baby, Thermometer, ShieldCheck, ShieldAlert, ShieldX, Play, Zap } from "lucide-react";
import type { SensorData, StatusLevels, Status } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { SensorCard } from "@/components/sensor-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TEMP_THRESHOLD = { DANGER: 28, WARNING: 25 };
const AQI_THRESHOLD = { DANGER: 150, WARNING: 100 };

const getStatus = (value: number, thresholds: { DANGER: number; WARNING: number }): Status => {
  if (value >= thresholds.DANGER) return "Danger";
  if (value >= thresholds.WARNING) return "Warning";
  return "Safe";
};

const getCryStatus = (detected: boolean): Status => (detected ? "Warning" : "Safe");

export default function DashboardPage() {
  const { toast } = useToast();
  const [sensorData, setSensorData] = useState<SensorData>({
    airQuality: 75,
    temperature: 22,
    cryDetected: false,
  });

  const statusLevels: StatusLevels = useMemo(() => {
    const tempStatus = getStatus(sensorData.temperature, TEMP_THRESHOLD);
    const aqiStatus = getStatus(sensorData.airQuality, AQI_THRESHOLD);
    const cryStatus = getCryStatus(sensorData.cryDetected);

    const statuses: Status[] = [tempStatus, aqiStatus, cryStatus];
    const overall: Status = statuses.includes("Danger")
      ? "Danger"
      : statuses.includes("Warning")
      ? "Warning"
      : "Safe";

    return {
      temperature: tempStatus,
      airQuality: aqiStatus,
      cryDetected: cryStatus,
      overall,
    };
  }, [sensorData]);

  const OverallStatusCard = () => {
    const statusConfig = {
      Safe: { icon: <ShieldCheck className="size-10" />, text: "Infant is Safe", color: "text-success" },
      Warning: { icon: <ShieldAlert className="size-10" />, text: "Potential Alert", color: "text-warning" },
      Danger: { icon: <ShieldX className="size-10" />, text: "Immediate Attention Needed", color: "text-destructive" },
    };
    const { icon, text, color } = statusConfig[statusLevels.overall];

    return (
      <Card className="col-span-1 md:col-span-3 bg-card">
        <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4">
          <div className={cn(color)}>{icon}</div>
          <h2 className="text-2xl font-bold">{text}</h2>
          <p className="text-muted-foreground">All systems are currently {statusLevels.overall.toLowerCase()}.</p>
        </CardContent>
      </Card>
    );
  };
  
  const simulate = (type: 'cry' | 'temp' | 'air') => {
    let title = "Alert Simulation";
    let description = "";
    
    if (type === 'cry') {
      setSensorData(prev => ({...prev, cryDetected: true}));
      description = "Baby cry has been detected!";
      setTimeout(() => setSensorData(prev => ({...prev, cryDetected: false})), 5000);
    }
    if (type === 'temp') {
      setSensorData(prev => ({...prev, temperature: 30}));
      description = "Room temperature is too high!";
      setTimeout(() => setSensorData(prev => ({...prev, temperature: 22})), 5000);
    }
    if (type === 'air') {
      setSensorData(prev => ({...prev, airQuality: 160}));
      description = "Air pollution level is high!";
       setTimeout(() => setSensorData(prev => ({...prev, airQuality: 75})), 5000);
    }

    toast({
      variant: "destructive",
      title: title,
      description: description,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Real-time monitoring of your infant's environment.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <OverallStatusCard />
        <SensorCard
          title="Room Temperature"
          value={`${sensorData.temperature}°C`}
          status={statusLevels.temperature}
          icon={<Thermometer className="w-full h-full" />}
          description="Ideal range: 20-24°C"
        />
        <SensorCard
          title="Air Quality"
          value={`${sensorData.airQuality} AQI`}
          status={statusLevels.airQuality}
          icon={<AirVent className="w-full h-full" />}
          description="Lower is better"
        />
        <SensorCard
          title="Baby Cry Detection"
          value={sensorData.cryDetected ? "Detected" : "Quiet"}
          status={statusLevels.cryDetected}
          icon={<Baby className="w-full h-full" />}
          description="Monitoring for sounds of distress"
        />
      </div>

       <Card className="col-span-1 md:col-span-3">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="size-5 text-primary"/>
            Simulation Mode
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
           <Button variant="outline" onClick={() => simulate('cry')}>
            <Play className="mr-2 h-4 w-4" /> Simulate Baby Cry
          </Button>
          <Button variant="outline" onClick={() => simulate('air')}>
            <Play className="mr-2 h-4 w-4" /> Simulate High Air Pollution
          </Button>
          <Button variant="outline" onClick={() => simulate('temp')}>
            <Play className="mr-2 h-4 w-4" /> Simulate High Temperature
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
