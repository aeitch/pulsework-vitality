import { useEffect, useState, useRef } from "react";
import { Heart, Bluetooth, AlertCircle } from "lucide-react";

interface HeartRatePoint {
  time: number;
  bpm: number;
}

export const HeartRateWidget = () => {
  const [connected, setConnected] = useState(true);
  const [heartRate, setHeartRate] = useState(72);
  const [data, setData] = useState<HeartRatePoint[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Simulate real-time heart rate data
  useEffect(() => {
    if (!connected) return;

    const interval = setInterval(() => {
      const newBpm = Math.floor(68 + Math.random() * 15);
      setHeartRate(newBpm);
      setData((prev) => {
        const newData = [...prev, { time: Date.now(), bpm: newBpm }];
        return newData.slice(-50);
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [connected]);

  // Draw pulse graph
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || data.length < 2) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, rect.width, rect.height);

    // Draw grid lines
    ctx.strokeStyle = "hsl(215, 15%, 90%)";
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 5; i++) {
      const y = (rect.height / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
    }

    // Draw pulse line
    const gradient = ctx.createLinearGradient(0, 0, rect.width, 0);
    gradient.addColorStop(0, "hsl(24, 100%, 70%)");
    gradient.addColorStop(1, "hsl(24, 100%, 60%)");

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    data.forEach((point, index) => {
      const x = (index / (data.length - 1)) * rect.width;
      const y = rect.height - ((point.bpm - 60) / 40) * rect.height;
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw glow effect
    ctx.shadowColor = "hsl(24, 100%, 60%)";
    ctx.shadowBlur = 10;
    ctx.stroke();
  }, [data]);

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Heart Rate</h3>
        <div className="flex items-center gap-2">
          {connected ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
              <Bluetooth className="h-3 w-3" />
              Connected
            </div>
          ) : (
            <button
              onClick={() => setConnected(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium hover:bg-destructive/20 transition-colors"
            >
              <AlertCircle className="h-3 w-3" />
              Reconnect Device
            </button>
          )}
        </div>
      </div>

      {connected ? (
        <>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-accent pulse-animation" />
              <div>
                <span className="text-4xl font-bold text-foreground">{heartRate}</span>
                <span className="text-lg text-muted-foreground ml-1">bpm</span>
              </div>
            </div>
            <div className="flex-1 text-right">
              <p className="text-xs text-muted-foreground">Smart Watch</p>
              <p className="text-sm font-medium text-foreground">Apple Watch Series 9</p>
            </div>
          </div>

          <div className="relative h-24 w-full">
            <canvas
              ref={canvasRef}
              className="w-full h-full"
              style={{ display: "block" }}
            />
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>Resting: 62 bpm</span>
            <span>Avg Today: 74 bpm</span>
            <span>Peak: 142 bpm</span>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <AlertCircle className="h-12 w-12 text-muted-foreground/50 mb-3" />
          <p className="text-sm text-muted-foreground">No device connected</p>
          <p className="text-xs text-muted-foreground/70 mt-1">
            Connect your wearable to sync heart rate data
          </p>
        </div>
      )}
    </div>
  );
};
