import { cn } from "@/lib/utils";

interface PriceBandProps {
  band: string;
  className?: string;
}

export function PriceBand({ band, className }: PriceBandProps) {
  const activeBands = band.length;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 font-body font-semibold text-sm",
        className,
      )}
      aria-label={`Price band: ${band}`}
    >
      {["₹1", "₹2", "₹3"].map((key, i) => (
        <span
          key={key}
          className={cn(
            i < activeBands ? "text-primary" : "text-muted-foreground/30",
          )}
        >
          ₹
        </span>
      ))}
    </span>
  );
}
