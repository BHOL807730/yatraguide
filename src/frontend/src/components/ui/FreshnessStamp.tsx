import { cn, formatTimeAgo } from "@/lib/utils";
import { Clock } from "lucide-react";

interface FreshnessStampProps {
  timestamp: bigint;
  className?: string;
  prefix?: string;
}

export function FreshnessStamp({
  timestamp,
  className,
  prefix,
}: FreshnessStampProps) {
  const timeAgo = formatTimeAgo(timestamp);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs text-muted-foreground font-body",
        className,
      )}
      title={new Date(Number(timestamp)).toLocaleString("en-IN")}
    >
      <Clock className="h-3 w-3 shrink-0" />
      {prefix && <span>{prefix}</span>}
      <span>{timeAgo}</span>
    </span>
  );
}
