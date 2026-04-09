import { Layout } from "@/components/layout/Layout";
import { FreshnessStamp } from "@/components/ui/FreshnessStamp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SAMPLE_FARE_RULES } from "@/data/sample";
import { cn } from "@/lib/utils";
import { Link, createRoute } from "@tanstack/react-router";
import {
  ArrowRightLeft,
  MessageCircle,
  Navigation,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Zones ───────────────────────────────────────────────────────────────────
const ZONES = [
  "Mathura Junction",
  "Vrindavan Bus Stand",
  "Banke Bihari Temple",
  "ISKCON Temple",
  "Dwarkadhish Temple",
  "Prem Mandir",
  "Vishram Ghat",
  "Govardhan",
  "Delhi Hazrat Nizamuddin",
];

// ─── Transport Modes ──────────────────────────────────────────────────────────
type TransportMode = "walk" | "erickshaw" | "auto" | "car" | "shuttle";

const TRANSPORT_MODES: { id: TransportMode; label: string; emoji: string }[] = [
  { id: "walk", label: "Walk", emoji: "🚶" },
  { id: "erickshaw", label: "E-Rickshaw", emoji: "🛺" },
  { id: "auto", label: "Auto", emoji: "🚗" },
  { id: "car", label: "Car", emoji: "🚙" },
  { id: "shuttle", label: "Shuttle", emoji: "🚌" },
];

// ─── Duration estimates per mode (minutes per km, rough) ────────────────────
const DURATION_MAP: Record<
  TransportMode,
  { multiplier: number; label: string }
> = {
  walk: { multiplier: 12, label: "walking" },
  erickshaw: { multiplier: 4, label: "e-rickshaw" },
  auto: { multiplier: 3, label: "auto" },
  car: { multiplier: 2.5, label: "cab" },
  shuttle: { multiplier: 5, label: "shuttle" },
};

// ─── Distance estimates between zones (km) ───────────────────────────────────
const DISTANCE_MAP: Record<string, number> = {
  "Mathura Junction->Vrindavan Bus Stand": 11,
  "Mathura Junction->Dwarkadhish Temple": 1.5,
  "Mathura Junction->ISKCON Temple": 12,
  "Mathura Junction->Govardhan": 26,
  "Mathura Junction->Prem Mandir": 13,
  "Mathura Junction->Banke Bihari Temple": 12,
  "Mathura Junction->Vishram Ghat": 1.2,
  "Vrindavan Bus Stand->Banke Bihari Temple": 1.5,
  "Vrindavan Bus Stand->ISKCON Temple": 2,
  "Vrindavan Bus Stand->Prem Mandir": 2.5,
  "Dwarkadhish Temple->Vishram Ghat": 0.6,
  "Banke Bihari Temple->ISKCON Temple": 2.5,
  "Delhi Hazrat Nizamuddin->Mathura Junction": 145,
};

function getDistance(from: string, to: string): number {
  return (
    DISTANCE_MAP[`${from}->${to}`] ?? DISTANCE_MAP[`${to}->${from}`] ?? 5 // fallback
  );
}

function getDuration(from: string, to: string, mode: TransportMode): string {
  const km = getDistance(from, to);
  const { multiplier } = DURATION_MAP[mode];
  const mins = Math.round(km * multiplier);
  if (mins < 60) return `~${mins} min`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `~${hrs}h ${rem}m` : `~${hrs}h`;
}

// ─── Plain-language routing hints ────────────────────────────────────────────
const ROUTING_HINTS: Record<string, string> = {
  "Mathura Junction->Vrindavan Bus Stand":
    "The highway route is quickest, but weekends see barricades near the toll. Consider morning travel to avoid the rush.",
  "Mathura Junction->Banke Bihari Temple":
    "The narrow inner lanes near Banke Bihari don't allow larger vehicles. E-rickshaws are ideal — they navigate the galis easily.",
  "Mathura Junction->Dwarkadhish Temple":
    "Dwarkadhish is very close to the station. Walking is often faster than auto in temple hour traffic.",
  "Dwarkadhish Temple->Vishram Ghat":
    "Walking is faster due to barricading near the gali. It's just 8 minutes on foot along the river path.",
  "Vrindavan Bus Stand->Banke Bihari Temple":
    "E-rickshaws ply this route every 5 minutes. Avoid peak aarti hours when lanes are completely blocked.",
  "Banke Bihari Temple->ISKCON Temple":
    "Ask for 'ISKCON wala auto'. Shared autos cost ₹15–20 per person. Private autos tend to overcharge tourists.",
  "Delhi Hazrat Nizamuddin->Mathura Junction":
    "Take the Gatimaan Express (1.5 hrs) or Taj Express for fastest journey. Book 2+ weeks ahead during festival season.",
};

function getRoutingHint(from: string, to: string): string {
  return (
    ROUTING_HINTS[`${from}->${to}`] ??
    ROUTING_HINTS[`${to}->${from}`] ??
    "Ask a local guide for the most current route advice — road conditions change during festivals and events."
  );
}

function getAlternateRoute(from: string, to: string): string | null {
  const alts: Record<string, string> = {
    "Mathura Junction->Vrindavan Bus Stand":
      "Alternate: Take Mathura–Vrindavan Vikram tempo (govt. service, ₹15 per person) from Holi Gate stand.",
    "Mathura Junction->Banke Bihari Temple":
      "Alternate: Shared tempo to Vrindavan Bus Stand (₹15), then e-rickshaw to temple (₹15–20).",
    "Dwarkadhish Temple->Vishram Ghat":
      "Alternate: River path walk along the ghat (8–10 min) — scenic and barricade-free.",
    "Vrindavan Bus Stand->ISKCON Temple":
      "Alternate: Shared auto via Raman Reti road (₹10–15 per person in shared vehicle).",
  };
  return alts[`${from}->${to}`] ?? alts[`${to}->${from}`] ?? null;
}

// ─── Mode fare adjustment hints ───────────────────────────────────────────────
function getModeFareNote(
  mode: TransportMode,
  minFare: bigint,
  maxFare: bigint,
): string {
  const base = `₹${minFare}–₹${maxFare}`;
  switch (mode) {
    case "walk":
      return "Free — the route is walkable if you have time and comfortable footwear.";
    case "erickshaw":
      return `${base} for e-rickshaw. Negotiate before boarding. Shared rides cost less.`;
    case "auto":
      return `${base} per auto. Private fare; ask for meter or agree on fare first.`;
    case "car":
      return `₹${Number(maxFare) * 2}–₹${Number(maxFare) * 3} for a cab (OLA/Uber/local). Higher comfort, higher fare.`;
    case "shuttle":
      return `₹${Number(minFare) / 2}–₹${Number(minFare)} per person in a shared Vikram/tempo. Most economical option.`;
  }
}

// ─── Static user-reported fares ───────────────────────────────────────────────
const USER_REPORTS = [
  {
    id: 1,
    from: "Mathura Junction",
    to: "Banke Bihari Temple",
    fare: 35,
    mode: "E-Rickshaw 🛺",
    comment: "Paid ₹35 after bargaining down from ₹60. Normal rate.",
    user: "Deepak M.",
    timestamp: BigInt(Date.now() - 1.5 * 3600000),
  },
  {
    id: 2,
    from: "Vrindavan Bus Stand",
    to: "ISKCON Temple",
    fare: 20,
    mode: "Shared Auto 🚗",
    comment: "Shared auto — ₹20 per person. Left every 10 mins from bus stand.",
    user: "Sunita R.",
    timestamp: BigInt(Date.now() - 4 * 3600000),
  },
  {
    id: 3,
    from: "Mathura Junction",
    to: "Dwarkadhish Temple",
    fare: 15,
    mode: "E-Rickshaw 🛺",
    comment:
      "Very short ride. Driver asked ₹50 initially — told him local rate and he agreed to ₹15.",
    user: "Ravi P.",
    timestamp: BigInt(Date.now() - 9 * 3600000),
  },
  {
    id: 4,
    from: "Dwarkadhish Temple",
    to: "Vishram Ghat",
    fare: 0,
    mode: "Walk 🚶",
    comment:
      "Walked in 8 minutes. Barricade was up so even autos couldn't pass anyway.",
    user: "Meena J.",
    timestamp: BigInt(Date.now() - 16 * 3600000),
  },
];

// ─── Page Component ───────────────────────────────────────────────────────────
function FarePage() {
  const [from, setFrom] = useState("Mathura Junction");
  const [to, setTo] = useState("Banke Bihari Temple");
  const [mode, setMode] = useState<TransportMode>("erickshaw");

  const matchingRules = SAMPLE_FARE_RULES.filter(
    (r) =>
      (r.fromZone === from && r.toZone === to) ||
      (r.fromZone === to && r.toZone === from),
  );

  const primaryRule = matchingRules[0];
  const duration = getDuration(from, to, mode);
  const hint = getRoutingHint(from, to);
  const alternate = getAlternateRoute(from, to);
  const fareNote = primaryRule
    ? getModeFareNote(mode, primaryRule.minFare, primaryRule.maxFare)
    : null;

  const header = (
    <div className="px-4 py-3">
      <h1 className="font-display font-bold text-xl text-foreground">
        Fare &amp; Route <span className="text-primary">किराया और मार्ग</span>
      </h1>
      <p className="text-xs text-muted-foreground mt-0.5">
        Know fair prices before you travel · यात्रा से पहले सही दाम जानें
      </p>
    </div>
  );

  return (
    <Layout header={header}>
      <div className="px-4 pt-4 pb-6 flex flex-col gap-4">
        {/* ── Route Selector Card ─────────────────────────────────── */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Find fare / किराया खोजें
          </p>
          <div className="flex flex-col gap-3">
            {/* From */}
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                From / <span className="font-medium">यहाँ से</span>
              </p>
              <Select value={from} onValueChange={setFrom}>
                <SelectTrigger className="rounded-xl" data-ocid="fare-from">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ZONES.map((z) => (
                    <SelectItem key={z} value={z}>
                      {z}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setFrom(to);
                  setTo(from);
                }}
                className="p-2 rounded-full border border-border bg-muted hover:bg-primary/10 hover:border-primary/40 transition-smooth"
                aria-label="Swap from and to"
                data-ocid="swap-route"
              >
                <ArrowRightLeft className="h-4 w-4 text-primary" />
              </button>
            </div>

            {/* To */}
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                To / <span className="font-medium">यहाँ तक</span>
              </p>
              <Select value={to} onValueChange={setTo}>
                <SelectTrigger className="rounded-xl" data-ocid="fare-to">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ZONES.map((z) => (
                    <SelectItem key={z} value={z}>
                      {z}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* ── Transport Mode Selector ─────────────────────────────── */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Travel mode / यातायात साधन
          </p>
          <fieldset className="grid grid-cols-5 gap-1.5 border-0 p-0 m-0">
            <legend className="sr-only">Select transport mode</legend>
            {TRANSPORT_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                data-ocid={`mode-${m.id}`}
                onClick={() => setMode(m.id)}
                className={cn(
                  "flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl border text-center transition-smooth",
                  mode === m.id
                    ? "border-primary bg-primary/10 text-primary font-semibold shadow-sm"
                    : "border-border bg-background text-muted-foreground hover:bg-muted/60",
                )}
              >
                <span className="text-xl leading-none">{m.emoji}</span>
                <span className="text-[10px] leading-tight font-medium">
                  {m.label}
                </span>
              </button>
            ))}
          </fieldset>
        </div>

        {/* ── Result Card ─────────────────────────────────────────── */}
        {primaryRule ? (
          <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-4">
            {/* Header row */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-base text-foreground leading-snug">
                  {primaryRule.fromZone}
                  <span className="text-primary mx-1">→</span>
                  {primaryRule.toZone}
                </p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  Suggested: {primaryRule.suggestedMode}
                </Badge>
              </div>
              <div className="text-right shrink-0">
                <p className="font-display font-extrabold text-2xl text-primary leading-none">
                  ₹{String(primaryRule.minFare)}–{String(primaryRule.maxFare)}
                </p>
                <FreshnessStamp
                  timestamp={primaryRule.lastUpdated}
                  prefix="Updated"
                  className="mt-1"
                />
              </div>
            </div>

            {/* Duration + Mode fare */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="rounded-xl bg-card border border-border p-3 text-center">
                <p className="text-lg font-bold text-foreground">{duration}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  by {DURATION_MAP[mode].label}
                </p>
              </div>
              <div className="rounded-xl bg-card border border-border p-3 text-center">
                <p className="text-lg font-bold text-primary">
                  {mode === "walk"
                    ? "Free"
                    : `₹${String(primaryRule.minFare)}+`}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  estimated fare
                </p>
              </div>
            </div>

            {/* Mode-specific fare note */}
            {fareNote && (
              <div className="rounded-xl bg-card border border-border p-3 mb-3">
                <p className="text-xs text-muted-foreground">
                  <span className="text-primary font-semibold">
                    {TRANSPORT_MODES.find((m) => m.id === mode)?.emoji}{" "}
                    {TRANSPORT_MODES.find((m) => m.id === mode)?.label}:{" "}
                  </span>
                  {fareNote}
                </p>
              </div>
            )}

            {/* Routing hint */}
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 mb-3">
              <p className="text-xs text-amber-800">
                <span className="font-semibold">💡 Local insight: </span>
                {hint}
              </p>
            </div>

            {/* Alternate route */}
            {alternate && (
              <div className="rounded-xl bg-card border border-border p-3 border-l-4 border-l-primary/50">
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    🔀 Alternate route:{" "}
                  </span>
                  {alternate}
                </p>
              </div>
            )}
          </div>
        ) : (
          /* No fare data empty state */
          <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-center">
            <p className="text-3xl mb-2">🛺</p>
            <p className="font-body font-semibold text-sm text-foreground">
              No fare data for this route
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Try swapping from/to or ask a local for the current rate
            </p>
          </div>
        )}

        {/* ── Ask a Local CTA ────────────────────────────────────── */}
        <Link to="/assist">
          <Button
            className="w-full rounded-xl font-semibold"
            data-ocid="ask-local-fare"
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Ask a Local / स्थानीय से पूछें
          </Button>
        </Link>

        {/* ── User Reported Fares ─────────────────────────────────── */}
        <section data-ocid="user-reports-section">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-display font-bold text-base text-foreground">
                Traveller Reports
              </h2>
              <p className="text-xs text-muted-foreground">यात्री अनुभव</p>
            </div>
            <Badge variant="outline" className="text-xs gap-1">
              <Users className="h-3 w-3" />
              Community
            </Badge>
          </div>
          <div className="flex flex-col gap-3">
            {USER_REPORTS.map((report) => (
              <div
                key={report.id}
                className="rounded-2xl border border-border bg-card p-4"
                data-ocid={`fare-report-${report.id}`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm font-semibold text-foreground truncate">
                      {report.from} → {report.to}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {report.mode}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className={cn(
                        "font-display font-bold text-lg leading-none",
                        report.fare === 0 ? "text-green-600" : "text-primary",
                      )}
                    >
                      {report.fare === 0 ? "Free" : `₹${report.fare}`}
                    </p>
                    <FreshnessStamp
                      timestamp={report.timestamp}
                      className="mt-1"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed border-t border-border pt-2">
                  "{report.comment}"
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-[10px] text-muted-foreground">
                    — {report.user}
                  </span>
                  <Star className="h-2.5 w-2.5 text-primary fill-primary ml-1" />
                  <span className="text-[10px] text-muted-foreground">
                    Verified traveller
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── All Known Routes ────────────────────────────────────── */}
        <section>
          <div className="mb-3">
            <h2 className="font-display font-bold text-base text-foreground">
              All Routes
            </h2>
            <p className="text-xs text-muted-foreground">सभी ज्ञात मार्ग</p>
          </div>
          <div className="flex flex-col gap-2">
            {SAMPLE_FARE_RULES.map((rule) => (
              <button
                key={String(rule.id)}
                type="button"
                onClick={() => {
                  setFrom(rule.fromZone);
                  setTo(rule.toZone);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 text-left hover:border-primary/30 hover:bg-primary/5 transition-smooth w-full"
                data-ocid={`fare-route-${rule.id}`}
              >
                <span className="text-xl shrink-0">🛺</span>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm text-foreground font-medium truncate">
                    {rule.fromZone} → {rule.toZone}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {rule.suggestedMode}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  {Number(rule.minFare) > 0 ? (
                    <p className="font-semibold text-sm text-primary">
                      ₹{String(rule.minFare)}–{String(rule.maxFare)}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground italic">
                      See timetable
                    </p>
                  )}
                  <FreshnessStamp timestamp={rule.lastUpdated} />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ── Navigation CTA ──────────────────────────────────────── */}
        <div className="rounded-2xl border border-border bg-muted/30 p-4 text-center">
          <Navigation className="h-6 w-6 text-primary mx-auto mb-2" />
          <p className="font-body font-semibold text-sm text-foreground">
            Need turn-by-turn directions?
          </p>
          <p className="text-xs text-muted-foreground mt-1 mb-3">
            Our local guides know every shortcut and gali in Vrindavan
          </p>
          <Link to="/assist">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl"
              data-ocid="nav-hire-local"
            >
              Hire a Local Guide / मार्गदर्शक बुक करें
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/fare",
  component: FarePage,
});
