import { cn } from "@/lib/utils";
import { CheckCircle, ShieldCheck } from "lucide-react";

interface TrustBadgeProps {
  variant?: "verified" | "top-rated" | "local" | "women-safe" | "senior";
  size?: "sm" | "md";
  className?: string;
}

const BADGE_CONFIG = {
  verified: {
    label: "Verified",
    labelHindi: "सत्यापित",
    icon: CheckCircle,
    color: "text-green-700 bg-green-50 border-green-200",
  },
  "top-rated": {
    label: "Top Rated",
    labelHindi: "शीर्ष रेटेड",
    icon: ShieldCheck,
    color: "text-primary bg-primary/10 border-primary/20",
  },
  local: {
    label: "Local Guide",
    labelHindi: "स्थानीय",
    icon: ShieldCheck,
    color: "text-blue-700 bg-blue-50 border-blue-200",
  },
  "women-safe": {
    label: "Women Safe",
    labelHindi: "महिला सुरक्षित",
    icon: ShieldCheck,
    color: "text-purple-700 bg-purple-50 border-purple-200",
  },
  senior: {
    label: "Senior Support",
    labelHindi: "वरिष्ठ सहायता",
    icon: ShieldCheck,
    color: "text-orange-700 bg-orange-50 border-orange-200",
  },
};

export function TrustBadge({
  variant = "verified",
  size = "sm",
  className,
}: TrustBadgeProps) {
  const config = BADGE_CONFIG[variant];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-body font-medium",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
        config.color,
        className,
      )}
    >
      <Icon className={cn("shrink-0", size === "sm" ? "h-3 w-3" : "h-4 w-4")} />
      <span>{config.label}</span>
    </span>
  );
}

interface VerifiedDotProps {
  className?: string;
}

export function VerifiedDot({ className }: VerifiedDotProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-green-500 text-white",
        className,
      )}
      aria-label="Verified"
      title="Verified"
    >
      <CheckCircle className="h-3.5 w-3.5" />
    </span>
  );
}
