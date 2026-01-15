import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Watch, Bluetooth, Battery, Signal, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const devices = [
  {
    id: "apple-watch",
    name: "Apple Watch Series 9",
    type: "Smartwatch",
    status: "connected",
    battery: 78,
    lastSync: "2 min ago",
  },
  {
    id: "fitbit",
    name: "Fitbit Charge 5",
    type: "Fitness Tracker",
    status: "disconnected",
    battery: 45,
    lastSync: "3 hours ago",
  },
];

const Wearables = () => {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Wearables</h1>
        <p className="text-muted-foreground mt-1">
          Manage your connected health devices
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {devices.map((device) => (
          <div key={device.id} className="glass-card rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Watch className="h-6 w-6 text-accent" />
              </div>
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                  device.status === "connected"
                    ? "bg-success/10 text-success"
                    : "bg-destructive/10 text-destructive"
                }`}
              >
                <Bluetooth className="h-3 w-3" />
                {device.status === "connected" ? "Connected" : "Disconnected"}
              </div>
            </div>

            <h3 className="text-lg font-semibold text-foreground">{device.name}</h3>
            <p className="text-sm text-muted-foreground">{device.type}</p>

            <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Battery className="h-4 w-4" />
                {device.battery}%
              </span>
              <span className="flex items-center gap-1">
                <Signal className="h-4 w-4" />
                {device.lastSync}
              </span>
            </div>

            {device.status === "disconnected" && (
              <Button className="w-full mt-4" variant="outline" size="sm">
                Reconnect Device
              </Button>
            )}
          </div>
        ))}

        {/* Add Device Card */}
        <div className="glass-card rounded-2xl p-6 border-dashed border-2 border-border flex flex-col items-center justify-center text-center hover:border-accent/50 transition-colors cursor-pointer">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted mb-4">
            <Plus className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Add Device</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Connect a new wearable
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Wearables;
