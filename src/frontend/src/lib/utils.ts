import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatTimeAgo(timestamp: bigint): string {
  const ms = Number(timestamp);
  const now = Date.now();
  const diffMs = now - ms;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export function formatCrowdLevel(level: string): {
  label: string;
  labelHindi: string;
  emoji: string;
  color: string;
} {
  switch (level) {
    case "low":
      return {
        label: "Low Crowd",
        labelHindi: "कम भीड़",
        emoji: "🟢",
        color: "text-green-600",
      };
    case "medium":
      return {
        label: "Moderate",
        labelHindi: "मध्यम भीड़",
        emoji: "🟡",
        color: "text-yellow-600",
      };
    case "high":
      return {
        label: "High Crowd",
        labelHindi: "अधिक भीड़",
        emoji: "🔴",
        color: "text-red-500",
      };
    default:
      return {
        label: "Unknown",
        labelHindi: "अज्ञात",
        emoji: "⚪",
        color: "text-muted-foreground",
      };
  }
}

export function formatPriceBand(band: string): {
  label: string;
  description: string;
} {
  switch (band) {
    case "₹":
      return { label: "₹", description: "Budget-friendly" };
    case "₹₹":
      return { label: "₹₹", description: "Moderate" };
    case "₹₹₹":
      return { label: "₹₹₹", description: "Premium" };
    default:
      return { label: "₹", description: "Budget-friendly" };
  }
}

export function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters}m`;
  return `${(meters / 1000).toFixed(1)}km`;
}

export function formatCategoryLabel(cat: string): {
  label: string;
  emoji: string;
} {
  const map: Record<string, { label: string; emoji: string }> = {
    temple: { label: "Temple", emoji: "🛕" },
    sweets: { label: "Sweets", emoji: "🍮" },
    food: { label: "Food", emoji: "🍛" },
    hotel: { label: "Stay", emoji: "🏨" },
    market: { label: "Market", emoji: "🛍️" },
    parking: { label: "Parking", emoji: "🅿️" },
    atm: { label: "ATM", emoji: "🏧" },
    transport: { label: "Transport", emoji: "🛺" },
    hidden: { label: "Hidden Gem", emoji: "💎" },
    safety: { label: "Safety", emoji: "🛡️" },
    general: { label: "General", emoji: "💡" },
    hiddenGem: { label: "Hidden Gem", emoji: "💎" },
  };
  return map[cat] ?? { label: cat, emoji: "📍" };
}

export function formatAlertSeverity(severity: string): {
  color: string;
  bg: string;
  label: string;
  emoji: string;
} {
  switch (severity) {
    case "critical":
      return {
        color: "text-red-700",
        bg: "bg-red-50 border-red-200",
        label: "Critical",
        emoji: "🚨",
      };
    case "warning":
      return {
        color: "text-yellow-700",
        bg: "bg-yellow-50 border-yellow-200",
        label: "Warning",
        emoji: "⚠️",
      };
    default:
      return {
        color: "text-blue-700",
        bg: "bg-blue-50 border-blue-200",
        label: "Info",
        emoji: "ℹ️",
      };
  }
}

export function formatAlertType(type: string): string {
  const map: Record<string, string> = {
    crowd: "Crowd Alert",
    closure: "Road Closure",
    timing: "Timing Change",
    weather: "Weather Advisory",
    safety: "Safety Notice",
    reminder: "Reminder",
    volunteer: "Volunteer Update",
  };
  return map[type] ?? type;
}
