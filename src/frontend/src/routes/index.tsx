import { Layout } from "@/components/layout/Layout";
import { CrowdIndicator } from "@/components/ui/CrowdIndicator";
import { FreshnessStamp } from "@/components/ui/FreshnessStamp";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ALL_PLACES,
  HELP_SHORTCUTS,
  MATHURA_DESTINATION,
  QUICK_ACTIONS,
  SAMPLE_ALERTS,
  SAMPLE_TEMPLES,
  SAMPLE_TIPS,
} from "@/data/sample";
import { formatAlertSeverity } from "@/lib/utils";
import { Link, createRoute } from "@tanstack/react-router";
import {
  Bell,
  Calendar,
  ChevronRight,
  MapPin,
  Search,
  ThumbsUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Route as rootRoute } from "./__root";

// Search suggestion component
function SearchSuggestions({
  query,
  onSelect,
}: {
  query: string;
  onSelect: () => void;
}) {
  if (!query.trim()) return null;
  const q = query.toLowerCase();
  const results = ALL_PLACES.filter(
    (p) =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q),
  ).slice(0, 5);
  if (!results.length) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-1 z-50 bg-card border border-border rounded-xl shadow-md overflow-hidden">
      {results.map((place) => (
        <Link
          key={String(place.id)}
          to={place.category === "temple" ? "/temple/$id" : "/place/$id"}
          params={{ id: String(place.id) }}
          onClick={onSelect}
          className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors border-b border-border last:border-0"
          data-ocid={`search-result-${place.id}`}
        >
          <span className="text-lg">
            {place.category === "temple"
              ? "🛕"
              : place.category === "sweets"
                ? "🍮"
                : place.category === "food"
                  ? "🍛"
                  : "🏨"}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">
              {place.name}
            </p>
            <p className="text-xs text-muted-foreground capitalize">
              {place.category}
            </p>
          </div>
          {place.isVerified && <TrustBadge variant="verified" size="sm" />}
        </Link>
      ))}
    </div>
  );
}

// Destination Banner — full-width temple hero with immersive background
function DestinationBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="mx-0 mt-0 overflow-hidden relative"
      style={{ minHeight: 260 }}
    >
      {/* Full-bleed temple image */}
      <img
        src="/assets/generated/banke-bihari-temple-bg.dim_1080x1920.jpg"
        alt="Banke Bihari Temple, Vrindavan"
        className="absolute inset-0 w-full h-full object-cover object-top"
        style={{ filter: "brightness(0.92) saturate(1.1)" }}
      />
      {/* Warm semi-transparent brown overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.20 0.06 38 / 0.38) 0%, oklch(0.16 0.06 38 / 0.62) 65%, oklch(0.12 0.05 38 / 0.82) 100%)",
        }}
      />

      {/* Content layered on top */}
      <div className="relative px-5 pt-6 pb-7">
        {/* Top badges */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p
              className="text-[10px] font-body font-bold uppercase tracking-widest mb-1"
              style={{ color: "oklch(0.92 0.14 70)" }}
            >
              Current Destination · गंतव्य
            </p>
            <h2
              className="font-display font-extrabold text-3xl leading-tight"
              style={{
                color: "oklch(1 0 0)",
                textShadow: "0 2px 12px oklch(0.12 0.06 38 / 0.6)",
              }}
            >
              {MATHURA_DESTINATION.name}
            </h2>
            <p
              className="text-xs font-body mt-1 flex items-center gap-1"
              style={{ color: "oklch(0.94 0.04 60)" }}
            >
              <MapPin
                className="h-3 w-3"
                style={{ color: "oklch(0.92 0.14 70)" }}
              />
              {MATHURA_DESTINATION.city}
            </p>
          </div>
          <div className="shrink-0 flex flex-col items-end gap-1.5 mt-1">
            <span
              className="text-[10px] font-semibold px-2.5 py-1 rounded-full border"
              style={{
                background: "oklch(1 0 0 / 0.15)",
                borderColor: "oklch(1 0 0 / 0.3)",
                color: "oklch(0.98 0.04 65)",
              }}
            >
              🛕 3 Temples
            </span>
            <span
              className="text-[10px] font-semibold px-2.5 py-1 rounded-full border"
              style={{
                background: "oklch(1 0 0 / 0.15)",
                borderColor: "oklch(1 0 0 / 0.3)",
                color: "oklch(0.98 0.04 65)",
              }}
            >
              🍮 5 Sweet Shops
            </span>
          </div>
        </div>

        <p
          className="text-sm font-body leading-relaxed max-w-[240px] mb-4"
          style={{ color: "oklch(0.95 0.02 50)" }}
        >
          {MATHURA_DESTINATION.description.substring(0, 90)}…
        </p>

        <div className="flex items-center gap-2.5">
          <Link to="/explore">
            <Button
              variant="default"
              size="sm"
              className="rounded-xl text-xs font-semibold shadow-lg"
              data-ocid="explore-destination"
            >
              Explore Places / स्थान देखें
              <ChevronRight className="h-3 w-3 ml-1" />
            </Button>
          </Link>
          <span
            className="text-[10px] font-body italic"
            style={{ color: "oklch(0.92 0.10 65)" }}
          >
            ✦ श्री बांके बिहारी मंदिर
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// Quick Actions Grid — all 7 items fully visible, no scroll
function QuickActionsGrid() {
  const row1 = QUICK_ACTIONS.slice(0, 4);
  const row2 = QUICK_ACTIONS.slice(4);

  const actionLink = (action: (typeof QUICK_ACTIONS)[0]) => {
    if (action.id === "fare") return "/fare";
    if (action.id === "crowd") return "/explore";
    if (action.id === "hidden") return "/explore";
    return "/explore";
  };

  const Tile = ({
    action,
    i,
    large,
  }: {
    action: (typeof QUICK_ACTIONS)[0];
    i: number;
    large?: boolean;
  }) => (
    <motion.div
      key={action.id}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: i * 0.05, duration: 0.22 }}
      className="flex-1"
    >
      <Link to={actionLink(action)} data-ocid={`quick-action-${action.id}`}>
        <div
          className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card hover:border-primary/40 hover:bg-primary/5 active:scale-95 transition-smooth text-center cursor-pointer w-full"
          style={{ padding: large ? "14px 6px" : "12px 4px" }}
        >
          <span
            className="leading-none"
            style={{ fontSize: large ? "2rem" : "1.75rem" }}
          >
            {action.icon}
          </span>
          <span className="text-[11px] font-bold text-foreground leading-tight mt-0.5 px-1">
            {action.label}
          </span>
          <span className="text-[9px] text-primary leading-tight font-medium">
            {action.labelHindi}
          </span>
        </div>
      </Link>
    </motion.div>
  );

  return (
    <section className="mt-4 px-3">
      <h2 className="font-display font-bold text-base text-foreground mb-2.5 px-1">
        Quick Access{" "}
        <span className="text-muted-foreground font-body text-sm font-normal">
          / त्वरित पहुँच
        </span>
      </h2>
      {/* Row 1 — 4 items */}
      <div className="flex gap-2 w-full mb-2">
        {row1.map((action, i) => (
          <Tile key={action.id} action={action} i={i} large />
        ))}
      </div>
      {/* Row 2 — 3 items, centered, each wider than row1 cells */}
      <div className="flex gap-2 w-full">
        {row2.map((action, i) => (
          <Tile key={action.id} action={action} i={4 + i} large />
        ))}
      </div>
    </section>
  );
}

// Human Help Shortcuts — full width, 3-col
function HelpShortcuts() {
  return (
    <section className="mt-4 px-3">
      <h2 className="font-display font-bold text-base text-foreground mb-2.5 px-1">
        Get Help{" "}
        <span className="text-muted-foreground font-body text-sm font-normal">
          / मदद लो
        </span>
      </h2>
      <div className="flex gap-2 w-full">
        {HELP_SHORTCUTS.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 + i * 0.08 }}
            className="flex-1"
          >
            <Link
              to={s.href as "/assist" | "/volunteer"}
              data-ocid={`help-shortcut-${s.id}`}
            >
              <div className="flex flex-col items-center gap-2 rounded-2xl border border-primary/25 bg-primary/5 hover:border-primary/50 hover:bg-primary/10 active:scale-95 transition-smooth text-center cursor-pointer w-full py-3.5 px-1.5">
                <span className="text-[2rem] leading-none">{s.icon}</span>
                <div>
                  <p className="text-[11px] font-bold text-primary leading-tight">
                    {s.label}
                  </p>
                  <p className="text-[9px] text-primary/70 leading-tight mt-0.5 font-medium">
                    {s.labelHindi}
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// "What Locals Recommend" horizontal scroll cards
function LocalTipsScroll() {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between px-4 mb-3">
        <h2 className="font-display font-bold text-base text-foreground">
          Locals Recommend{" "}
          <span className="text-muted-foreground font-body text-sm font-normal">
            / स्थानीय सुझाव
          </span>
        </h2>
        <Link
          to="/tips"
          className="text-sm text-primary font-semibold hover:underline flex items-center gap-0.5"
          data-ocid="see-all-tips"
        >
          All tips <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div
        className="flex gap-3 overflow-x-auto px-4 pb-3 scrollbar-hide"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {SAMPLE_TIPS.slice(0, 5).map((tip, i) => (
          <motion.div
            key={String(tip.id)}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            style={{ scrollSnapAlign: "start" }}
            className="w-[260px] shrink-0"
          >
            <Link to="/tips" data-ocid={`tip-card-${tip.id}`}>
              <Card className="h-full border-border hover:shadow-sm transition-smooth">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    {tip.isVerified ? (
                      <TrustBadge variant="verified" size="sm" />
                    ) : (
                      <Badge variant="secondary" className="text-[10px]">
                        Community
                      </Badge>
                    )}
                    <FreshnessStamp timestamp={tip.timestamp} />
                  </div>
                  <p className="text-sm font-body text-foreground leading-relaxed line-clamp-4">
                    {tip.text}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
                    <span className="text-xs text-muted-foreground truncate flex-1 min-w-0 pr-2">
                      — {tip.authorName}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                      <ThumbsUp className="h-3 w-3" />
                      {String(tip.upvotes)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Live Updates / Alerts Card
function LiveUpdatesCard() {
  const activeAlerts = SAMPLE_ALERTS.filter((a) => a.isActive).slice(0, 2);
  return (
    <section className="mt-5 px-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display font-bold text-base text-foreground flex items-center gap-1.5">
          <Zap className="h-4 w-4 text-primary" />
          Live Updates{" "}
          <span className="text-muted-foreground font-body text-sm font-normal">
            / लाइव अपडेट
          </span>
        </h2>
        <Link
          to="/alerts"
          className="text-sm text-primary font-semibold hover:underline flex items-center gap-0.5"
          data-ocid="see-all-alerts"
        >
          All alerts <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="flex flex-col gap-2" data-ocid="live-updates-section">
        {activeAlerts.map((alert, i) => {
          const severity = formatAlertSeverity(alert.severity);
          return (
            <motion.div
              key={String(alert.id)}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
            >
              <Link to="/alerts" data-ocid={`alert-card-${alert.id}`}>
                <div
                  className={`rounded-xl border px-4 py-3 flex items-start gap-3 hover:opacity-90 transition-smooth ${severity.bg}`}
                >
                  <span className="text-lg shrink-0 mt-0.5">
                    {severity.emoji}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-bold uppercase tracking-wide ${severity.color}`}
                      >
                        {severity.label}
                      </span>
                      <FreshnessStamp
                        timestamp={alert.timestamp}
                        className="text-xs"
                      />
                    </div>
                    <p
                      className={`text-xs leading-relaxed line-clamp-2 ${severity.color}`}
                    >
                      {alert.message}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

// Popular Temples horizontal scroll
function PopularTemplesScroll() {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between px-4 mb-3">
        <h2 className="font-display font-bold text-base text-foreground">
          Popular Temples{" "}
          <span className="text-muted-foreground font-body text-sm font-normal">
            / मंदिर
          </span>
        </h2>
        <Link
          to="/explore"
          className="text-sm text-primary font-semibold hover:underline flex items-center gap-0.5"
          data-ocid="see-all-temples"
        >
          See all <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="flex gap-3 overflow-x-auto px-4 pb-3 scrollbar-hide">
        {SAMPLE_TEMPLES.map((temple) => (
          <Link
            key={String(temple.id)}
            to="/temple/$id"
            params={{ id: String(temple.id) }}
            className="shrink-0"
            data-ocid={`temple-card-${temple.id}`}
          >
            <div className="w-[155px] rounded-2xl border border-border bg-card overflow-hidden hover:shadow-sm active:scale-95 transition-smooth">
              <div className="h-[85px] bg-muted relative">
                <img
                  src="/assets/generated/vrindavan-hero.dim_800x500.jpg"
                  alt={temple.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {temple.isVerified && (
                  <span className="absolute top-2 right-2">
                    <TrustBadge variant="verified" size="sm" />
                  </span>
                )}
              </div>
              <div className="p-2.5">
                <p className="font-semibold text-sm text-foreground line-clamp-1 mb-1">
                  {temple.name}
                </p>
                <p className="text-[10px] text-muted-foreground line-clamp-1 mb-1.5">
                  {temple.hours}
                </p>
                <CrowdIndicator level={temple.crowdLevel} showHindi={false} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// Suggested Itinerary Card
function ItinerarySuggestionCard() {
  const stops = [
    { emoji: "🛕", label: "Banke Bihari", time: "7:30 AM" },
    { emoji: "🍮", label: "Brijwasi Mithai", time: "10:00 AM" },
    { emoji: "🛕", label: "ISKCON Temple", time: "11:30 AM" },
    { emoji: "🍛", label: "Govinda's Lunch", time: "1:00 PM" },
  ];
  return (
    <section className="mt-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <Link to="/planner" data-ocid="suggested-itinerary-cta">
          <Card className="border border-primary/30 bg-primary/5 hover:bg-primary/8 hover:shadow-sm transition-smooth overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <div>
                    <p className="font-display font-bold text-sm text-foreground">
                      Suggested Itinerary
                    </p>
                    <p className="text-[10px] text-muted-foreground font-body">
                      सुझावित यात्रा · Best for First-timers
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-primary shrink-0" />
              </div>
              <div className="flex flex-col gap-1.5">
                {stops.map((stop) => (
                  <div key={stop.label} className="flex items-center gap-2">
                    <span className="text-sm w-5 shrink-0">{stop.emoji}</span>
                    <span className="text-xs font-semibold text-foreground flex-1 min-w-0 truncate">
                      {stop.label}
                    </span>
                    <span className="text-[10px] text-muted-foreground shrink-0">
                      {stop.time}
                    </span>
                  </div>
                ))}
              </div>
              <Button
                variant="default"
                size="sm"
                className="w-full mt-3 rounded-xl text-xs font-semibold"
                data-ocid="open-planner"
              >
                Build My Itinerary / यात्रा बनाएं
              </Button>
            </CardContent>
          </Card>
        </Link>
      </motion.div>
    </section>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

function HomePage() {
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const header = (
    <div className="px-4 py-3">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1
            className="font-display font-bold text-xl leading-tight"
            style={{ color: "oklch(1 0 0)" }}
          >
            Vraj Marg{" "}
            <span style={{ color: "oklch(0.92 0.14 70)" }}>वृज मार्ग</span>
          </h1>
          <p
            className="text-xs flex items-center gap-1 mt-0.5"
            style={{ color: "oklch(0.88 0.04 45)" }}
          >
            <MapPin
              className="h-3 w-3"
              style={{ color: "oklch(0.92 0.14 70)" }}
            />
            Mathura–Vrindavan · मथुरा–वृन्दावन
          </p>
        </div>
        <Link
          to="/alerts"
          className="relative p-1.5 rounded-xl transition-colors"
          style={{ background: "oklch(1 0 0 / 0.12)" }}
          aria-label="Alerts / अलर्ट"
          data-ocid="header-alerts"
        >
          <Bell className="h-6 w-6" style={{ color: "oklch(0.92 0.06 45)" }} />
          {SAMPLE_ALERTS.filter((a) => a.isActive).length > 0 && (
            <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold flex items-center justify-center">
              {SAMPLE_ALERTS.filter((a) => a.isActive).length}
            </span>
          )}
        </Link>
      </div>
      {/* Search Bar */}
      <div className="relative" ref={searchRef}>
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none"
          style={{ color: "oklch(0.60 0.05 40)" }}
        />
        <input
          type="search"
          placeholder="Search temples, sweets, routes… / खोजें"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
          data-ocid="home-search"
          aria-label="Search places"
        />
        {showSuggestions && (
          <SearchSuggestions
            query={search}
            onSelect={() => {
              setSearch("");
              setShowSuggestions(false);
            }}
          />
        )}
      </div>
    </div>
  );

  return (
    <Layout header={header}>
      {/* Destination Banner */}
      <DestinationBanner />

      {/* Quick Actions Grid */}
      <QuickActionsGrid />

      {/* Human Help Shortcuts */}
      <HelpShortcuts />

      {/* What Locals Recommend — horizontal scroll */}
      <LocalTipsScroll />

      {/* Live Updates */}
      <LiveUpdatesCard />

      {/* Popular Temples */}
      <PopularTemplesScroll />

      {/* Suggested Itinerary Shortcut */}
      <ItinerarySuggestionCard />

      {/* Bottom padding */}
      <div className="h-4" />
    </Layout>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
