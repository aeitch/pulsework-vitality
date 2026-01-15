import { Button } from "@/components/ui/button";
import { useState } from "react";

type TimeRange = "week" | "month" | "quarter" | "year";

interface TimeRangeSelectorProps {
  onRangeChange?: (range: TimeRange) => void;
}

export const TimeRangeSelector = ({ onRangeChange }: TimeRangeSelectorProps) => {
  const [selected, setSelected] = useState<TimeRange>("week");

  const ranges: { value: TimeRange; label: string }[] = [
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "quarter", label: "Quarter" },
    { value: "year", label: "Year" },
  ];

  const handleSelect = (range: TimeRange) => {
    setSelected(range);
    onRangeChange?.(range);
  };

  return (
    <div className="flex gap-2 bg-muted/50 p-1 rounded-lg">
      {ranges.map((range) => (
        <Button
          key={range.value}
          variant={selected === range.value ? "default" : "ghost"}
          size="sm"
          onClick={() => handleSelect(range.value)}
          className={`text-sm ${
            selected === range.value 
              ? "bg-primary text-primary-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {range.label}
        </Button>
      ))}
    </div>
  );
};
