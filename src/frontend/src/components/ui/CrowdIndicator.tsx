import { cn, formatCrowdLevel } from "@/lib/utils";

interface CrowdIndicatorProps {
  level: string;
  showHindi?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function CrowdIndicator({
  level,
  showHindi = true,
  size = "sm",
  className,
}: CrowdIndicatorProps) {
  const crowd = formatCrowdLevel(level);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-body font-medium",
        size === "sm" ? "text-xs" : "text-sm",
        crowd.color,
        className,
      )}
      data-ocid="crowd-indicator"
    >
      <span>{crowd.emoji}</span>
      <span>{crowd.label}</span>
      {showHindi && (
        <span className="text-muted-foreground">· {crowd.labelHindi}</span>
      )}
    </span>
  );
}
