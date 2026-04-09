import { Layout } from "@/components/layout/Layout";
import { FreshnessStamp } from "@/components/ui/FreshnessStamp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SAMPLE_ALERTS } from "@/data/sample";
import { formatAlertSeverity, formatAlertType } from "@/lib/utils";
import { Link, createRoute } from "@tanstack/react-router";
import { Bell, CheckCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Filter config ────────────────────────────────────────────────────────────
type FilterKey =
  | "all"
  | "crowd"
  | "closure"
  | "timing"
  | "weather"
  | "safety"
  | "volunteer";

const FILTERS: {
  key: FilterKey;
  label: string;
  labelHindi: string;
  emoji: string;
}[] = [
  { key: "all", label: "All", labelHindi: "सभी", emoji: "📋" },
  { key: "crowd", label: "Crowd", labelHindi: "भीड़", emoji: "👥" },
  { key: "closure", label: "Closure", labelHindi: "बंद रास्ता", emoji: "🚧" },
  {
    key: "timing",
    label: "Temple Timing",
    labelHindi: "मंदिर समय",
    emoji: "🛕",
  },
  { key: "weather", label: "Weather", labelHindi: "मौसम", emoji: "🌦️" },
  { key: "safety", label: "Safety", labelHindi: "सुरक्षा", emoji: "🛡️" },
  { key: "volunteer", label: "Reminders", labelHindi: "स्वयंसेवक", emoji: "🤝" },
];

// ─── Severity config ──────────────────────────────────────────────────────────
const SEVERITY_RING: Record<string, string> = {
  critical: "border-l-4 border-l-red-500",
  warning: "border-l-4 border-l-amber-400",
  info: "border-l-4 border-l-blue-400",
};

// ─── Component ────────────────────────────────────────────────────────────────
function AlertsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const handleDismiss = (id: string) => {
    setDismissed((prev) => new Set([...prev, id]));
  };

  const allActive = SAMPLE_ALERTS.filter(
    (a) => a.isActive && !dismissed.has(String(a.id)),
  );

  const filtered =
    activeFilter === "all"
      ? allActive
      : allActive.filter((a) => String(a.alertType) === activeFilter);

  const criticalCount = allActive.filter(
    (a) => String(a.severity) === "critical",
  ).length;

  const header = (
    <div className="px-4 py-3">
      <div className="flex items-center justify-between mb-0.5">
        <div>
          <h1 className="font-display font-bold text-xl text-foreground">
            Alerts <span className="text-primary">/ सूचनाएं</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Live updates for Mathura–Vrindavan
          </p>
        </div>
        <div className="flex items-center gap-2">
          {criticalCount > 0 && (
            <span
              className="flex items-center gap-1 bg-red-100 text-red-700 rounded-full px-2.5 py-1 text-xs font-semibold"
              data-ocid="alerts-critical-count"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse inline-block" />
              {criticalCount} critical
            </span>
          )}
          {allActive.length > 0 && (
            <span
              className="flex items-center gap-1 bg-primary/10 text-primary rounded-full px-2.5 py-1 text-xs font-semibold"
              data-ocid="alerts-active-count"
            >
              <Bell className="h-3 w-3" />
              {allActive.length} active
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Layout header={header}>
      {/* ── Filter chips ── */}
      <div
        className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-2.5"
        data-ocid="alerts-filter-bar"
      >
        <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-hide">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.key;
            const count =
              f.key === "all"
                ? allActive.length
                : allActive.filter((a) => String(a.alertType) === f.key).length;

            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                data-ocid={`filter-${f.key}`}
                className={[
                  "flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-smooth shrink-0",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground",
                ].join(" ")}
              >
                <span>{f.emoji}</span>
                <span>{f.label}</span>
                <span className="text-xs text-muted-foreground">
                  / {f.labelHindi}
                </span>
                {count > 0 && (
                  <span
                    className={[
                      "ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-foreground/10 text-foreground",
                    ].join(" ")}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Alert list ── */}
      <div className="px-4 pt-4 pb-6 flex flex-col gap-3">
        <AnimatePresence initial={false}>
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex flex-col items-center justify-center py-20 text-center"
              data-ocid="alerts-empty"
            >
              <CheckCircle className="h-14 w-14 text-green-500 mb-4" />
              <p className="font-display font-bold text-lg text-foreground">
                All Clear!
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                No active alerts{" "}
                <span className="text-primary">/ कोई सूचना नहीं</span>
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                We'll notify you as soon as something comes up
              </p>
            </motion.div>
          ) : (
            filtered.map((alert, i) => {
              const style = formatAlertSeverity(String(alert.severity));
              const severityKey = String(alert.severity);
              const ring = SEVERITY_RING[severityKey] ?? SEVERITY_RING.info;

              return (
                <motion.div
                  key={String(alert.id)}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 60, scale: 0.96 }}
                  transition={{ duration: 0.22, delay: i * 0.04 }}
                  className={`relative rounded-2xl border bg-card shadow-sm overflow-hidden ${ring}`}
                  data-ocid={`alert-card-${alert.id}`}
                >
                  {/* Dismiss button */}
                  <button
                    type="button"
                    onClick={() => handleDismiss(String(alert.id))}
                    aria-label="Dismiss alert"
                    data-ocid={`alert-dismiss-${alert.id}`}
                    className="absolute top-3 right-3 p-1.5 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>

                  <div className="p-4 pr-10">
                    {/* Header row: severity icon + type badge + timestamp */}
                    <div className="flex items-start gap-2.5 mb-2">
                      <span className="text-xl mt-0.5 shrink-0">
                        {style.emoji}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge
                            variant="outline"
                            className={`text-[11px] font-semibold border-current px-2 py-0.5 ${style.color}`}
                          >
                            {formatAlertType(String(alert.alertType))}
                          </Badge>
                          <Badge
                            variant="secondary"
                            className={`text-[10px] uppercase tracking-wide ${style.color} bg-transparent border border-current/30`}
                          >
                            {String(alert.severity)}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Title */}
                    {"title" in alert && typeof alert.title === "string" && (
                      <p
                        className={`font-display font-bold text-sm mb-1 ${style.color}`}
                      >
                        {alert.title}
                      </p>
                    )}

                    {/* Message */}
                    <p className="text-sm text-foreground leading-relaxed">
                      {alert.message}
                    </p>

                    {/* Footer: timestamp + location + action */}
                    <div className="flex items-center justify-between mt-3 gap-2 flex-wrap">
                      <div className="flex items-center gap-3">
                        <FreshnessStamp timestamp={alert.timestamp} />
                        <span className="text-xs text-muted-foreground">
                          📍 Mathura–Vrindavan
                        </span>
                      </div>

                      {"actionLabel" in alert &&
                        alert.actionLabel &&
                        alert.actionHref && (
                          <Link to={alert.actionHref as "/"}>
                            <Button
                              size="sm"
                              variant="outline"
                              className={`text-xs h-7 px-3 border-current ${style.color} hover:bg-current/10 transition-smooth`}
                              data-ocid={`alert-action-${alert.id}`}
                            >
                              {alert.actionLabel}
                            </Button>
                          </Link>
                        )}
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>

        {/* Smart tips card */}
        {allActive.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl bg-muted/40 border border-border p-4 mt-1"
          >
            <p className="font-body font-semibold text-sm text-foreground mb-2">
              💡 Smart Tips{" "}
              <span className="text-muted-foreground font-normal">/ सुझाव</span>
            </p>
            <ul className="space-y-1.5">
              <li className="text-xs text-muted-foreground">
                • Weekday visits have 60% less crowd than weekends
              </li>
              <li className="text-xs text-muted-foreground">
                • Ask a local companion for real-time crowd updates
              </li>
              <li className="text-xs text-muted-foreground">
                • Use the Fare tool to find barricade-free routes
              </li>
            </ul>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/alerts",
  component: AlertsPage,
});
