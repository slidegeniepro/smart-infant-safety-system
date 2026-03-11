"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated.",
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your app and notification preferences.
        </p>
      </div>
      <form onSubmit={handleSaveChanges}>
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Choose how you receive alerts.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <Label htmlFor="push-notifications" className="flex flex-col space-y-1">
                <span>Push Notifications</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Receive alerts on your device.
                </span>
              </Label>
              <Switch id="push-notifications" defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Safety Thresholds</CardTitle>
            <CardDescription>
              Set the values that trigger alerts.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="temp-warning">Temperature Warning (°C)</Label>
              <Input id="temp-warning" type="number" defaultValue="25" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="temp-danger">Temperature Danger (°C)</Label>
              <Input id="temp-danger" type="number" defaultValue="28" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="aqi-warning">Air Quality Warning (AQI)</Label>
              <Input id="aqi-warning" type="number" defaultValue="100" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="aqi-danger">Air Quality Danger (AQI)</Label>
              <Input id="aqi-danger" type="number" defaultValue="150" />
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit">Save Changes</Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
