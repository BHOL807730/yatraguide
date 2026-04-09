import { FreshnessStamp } from "@/components/ui/FreshnessStamp";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SAMPLE_HELPERS, SAMPLE_VOLUNTEER_TRIPS } from "@/data/sample";
import { Link, createRoute } from "@tanstack/react-router";
import { CheckCircle2, MapPin, MessageCircle, Users } from "lucide-react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Types ────────────────────────────────────────────────────────────────────
type VolunteerTrip = (typeof SAMPLE_VOLUNTEER_TRIPS)[number];
type FilterId = "all" | "family" | "women" | "senior";
type WhenOption = "today" | "tomorrow" | "custom";

// ─── Config ───────────────────────────────────────────────────────────────────
const FILTERS: {
  id: FilterId;
  emoji: string;
  label: string;
  labelH: string;
}[] = [
  { id: "all", emoji: "🌐", label: "All", labelH: "सभी" },
  { id: "family", emoji: "🏠", label: "Family-friendly", labelH: "परिवार" },
  { id: "women", emoji: "👩", label: "Women-safe", labelH: "महिला सुरक्षित" },
  { id: "senior", emoji: "👴", label: "Senior Support", labelH: "वरिष्ठ" },
];

const WHEN_OPTIONS: { id: WhenOption; en: string; hi: string }[] = [
  { id: "today", en: "Today", hi: "आज" },
  { id: "tomorrow", en: "Tomorrow", hi: "कल" },
  { id: "custom", en: "Custom", hi: "अन्य" },
];

function matchesFilter(trip: VolunteerTrip, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "family") return trip.familyFriendly;
  if (filter === "women") return trip.womenSafe;
  if (filter === "senior") return trip.seniorFriendly;
  return true;
}

function getVolunteerLanguages(volunteerId: bigint): string[] {
  const helper = SAMPLE_HELPERS.find((h) => h.userId === volunteerId);
  return helper?.languages ?? ["Hindi"];
}

function formatTimeLabel(ts: bigint): string {
  const hoursAway = Math.round((Number(ts) - Date.now()) / 3600000);
  if (hoursAway <= 0) return "Starting soon";
  if (hoursAway < 24) return `In ${hoursAway}h`;
  const days = Math.round(hoursAway / 24);
  return `In ${days} day${days !== 1 ? "s" : ""}`;
}

// ─── Volunteer Card ───────────────────────────────────────────────────────────
function VolunteerCard({
  trip,
  onJoin,
}: {
  trip: VolunteerTrip;
  onJoin: (trip: VolunteerTrip) => void;
}) {
  const languages = getVolunteerLanguages(trip.volunteerId);

  return (
    <div
      className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
      data-ocid={`volunteer-trip-card-${trip.id}`}
    >
      <div className="h-1 w-full bg-gradient-to-r from-primary/60 to-primary/20" />
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-display font-bold text-lg shrink-0">
            {trip.volunteerName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
              <p className="font-body font-semibold text-sm text-foreground">
                {trip.volunteerName}
              </p>
              <Badge
                className={
                  trip.acceptingRequests
                    ? "bg-green-100 text-green-800 border-green-200 text-xs"
                    : "bg-muted text-muted-foreground text-xs"
                }
              >
                {trip.acceptingRequests ? "Accepting" : "Full"}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 truncate">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">{trip.destination}</span>
            </p>
          </div>
          <span className="text-xs font-semibold text-primary bg-primary/10 rounded-full px-2.5 py-1 shrink-0 whitespace-nowrap">
            {formatTimeLabel(trip.plannedTime)}
          </span>
        </div>

        {/* Purpose */}
        <p className="text-xs text-foreground bg-muted/60 rounded-lg px-3 py-2.5 mb-3 leading-relaxed">
          🙏 {trip.purpose}
        </p>

        {/* Languages */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {languages.map((lang) => (
            <span
              key={lang}
              className="text-xs bg-background border border-border rounded-full px-2 py-0.5 text-foreground"
            >
              {lang}
            </span>
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap gap-1.5 mb-4 items-center">
          {trip.familyFriendly && <TrustBadge variant="verified" size="sm" />}
          {trip.womenSafe && <TrustBadge variant="women-safe" size="sm" />}
          {trip.seniorFriendly && <TrustBadge variant="senior" size="sm" />}
          <FreshnessStamp timestamp={trip.plannedTime} prefix="Going" />
        </div>

        {/* CTAs */}
        <div className="flex gap-2">
          <Link
            to="/chat/$threadId"
            params={{ threadId: `volunteer-${trip.id}` }}
            className="flex-1"
          >
            <Button
              variant="outline"
              size="sm"
              className="w-full rounded-xl border-primary/40 text-primary hover:bg-primary/5 transition-smooth"
              data-ocid={`chat-volunteer-${trip.id}`}
            >
              <MessageCircle className="h-3.5 w-3.5 mr-1.5" />
              Chat First
            </Button>
          </Link>
          <Button
            size="sm"
            disabled={!trip.acceptingRequests}
            onClick={() => onJoin(trip)}
            className="flex-1 rounded-xl font-semibold transition-smooth"
            data-ocid={`join-trip-${trip.id}`}
          >
            <Users className="h-3.5 w-3.5 mr-1.5" />
            Request to Join / साथ चलें
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Join Confirmation Dialog ─────────────────────────────────────────────────
function JoinDialog({
  trip,
  open,
  onClose,
}: {
  trip: VolunteerTrip | null;
  open: boolean;
  onClose: () => void;
}) {
  const [joined, setJoined] = useState(false);

  function handleClose() {
    setJoined(false);
    onClose();
  }

  if (!trip) return null;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent
        className="max-w-sm rounded-2xl mx-4"
        data-ocid="join-dialog"
      >
        {!joined ? (
          <>
            <DialogHeader>
              <DialogTitle className="font-display font-bold text-lg text-foreground">
                Join Trip? / साथ चलें?
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Confirm your request to join {trip.volunteerName}'s trip.
              </DialogDescription>
            </DialogHeader>

            {/* Trip summary */}
            <div className="rounded-xl bg-muted/50 border border-border p-3 space-y-2">
              {[
                { label: "Volunteer", value: trip.volunteerName },
                { label: "Destination", value: trip.destination },
                { label: "Time", value: formatTimeLabel(trip.plannedTime) },
                { label: "Purpose", value: trip.purpose },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-2 text-sm">
                  <span className="text-muted-foreground shrink-0 w-20 text-xs pt-0.5">
                    {row.label}
                  </span>
                  <span className="text-foreground">{row.value}</span>
                </div>
              ))}
            </div>

            {/* Meetup note */}
            <div className="rounded-xl bg-primary/5 border border-primary/20 p-3 flex gap-2">
              <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-foreground">
                <span className="font-semibold">Meetup point:</span> Temple main
                entrance. Volunteer will share exact location via chat.
              </p>
            </div>

            <div className="flex gap-2 pt-1">
              <Link
                to="/chat/$threadId"
                params={{ threadId: `volunteer-${trip.id}` }}
                className="flex-1"
                onClick={handleClose}
              >
                <Button
                  variant="outline"
                  className="w-full rounded-xl border-primary/40 text-primary hover:bg-primary/5"
                  data-ocid="dialog-chat-first"
                >
                  <MessageCircle className="h-4 w-4 mr-1.5" />
                  Chat First
                </Button>
              </Link>
              <Button
                onClick={() => setJoined(true)}
                className="flex-1 rounded-xl"
                data-ocid="dialog-confirm-join"
              >
                Confirm / पुष्टि करें
              </Button>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center py-4 text-center">
            <div className="h-16 w-16 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mb-3">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground mb-1">
              Request Sent!
            </h3>
            <p className="text-sm text-muted-foreground mb-1">
              अनुरोध भेज दिया गया है ✅
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              {trip.volunteerName} will confirm via chat.
            </p>
            <div className="w-full rounded-xl bg-muted/60 border border-border p-3 text-left mb-4">
              <p className="text-xs text-muted-foreground mb-0.5">
                Meetup Point / मिलने का स्थान
              </p>
              <p className="font-medium text-foreground text-sm flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                {trip.destination} main entrance
              </p>
            </div>
            <Button
              onClick={handleClose}
              className="w-full rounded-xl"
              data-ocid="dialog-done"
            >
              Done / हो गया
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
function VolunteerPage() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [whenOption, setWhenOption] = useState<WhenOption>("today");
  const [selectedTrip, setSelectedTrip] = useState<VolunteerTrip | null>(null);

  const filteredTrips = SAMPLE_VOLUNTEER_TRIPS.filter((trip) =>
    matchesFilter(trip, activeFilter),
  );

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      {/* Page header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-screen-sm mx-auto px-4 pt-4 pb-3">
          <h1 className="font-display font-bold text-xl text-foreground leading-tight">
            Volunteer Match{" "}
            <span className="text-primary font-normal text-base">
              स्वयंसेवक साथी
            </span>
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5 mb-3">
            Join locals going for darshan today — साथ चलें
          </p>

          {/* When toggle */}
          <div className="mb-3">
            <p className="text-xs font-medium text-muted-foreground mb-1.5">
              When are you going? / आप कब जा रहे हैं?
            </p>
            <div className="flex gap-2" data-ocid="when-selector">
              {WHEN_OPTIONS.map((opt) => {
                const isActive = whenOption === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWhenOption(opt.id)}
                    aria-pressed={isActive}
                    data-ocid={`when-${opt.id}`}
                    className={`flex-1 rounded-xl border py-2 text-xs font-medium transition-smooth ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary shadow-sm"
                        : "bg-background border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    {opt.en}
                    <span
                      className={`block text-[10px] ${isActive ? "opacity-80" : "opacity-60"}`}
                    >
                      {opt.hi}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter chips */}
          <div
            className="flex gap-2 overflow-x-auto -mx-4 px-4 pb-1 scrollbar-hide"
            data-ocid="volunteer-filter-bar"
          >
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  aria-pressed={isActive}
                  data-ocid={`volunteer-filter-${f.id}`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-smooth border shrink-0 ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  <span>{f.emoji}</span>
                  <span>{f.label}</span>
                  <span className={isActive ? "opacity-80" : "opacity-50"}>
                    · {f.labelH}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-screen-sm mx-auto w-full px-4 pt-4 space-y-4">
        {/* Count */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">
            {filteredTrips.length} trip{filteredTrips.length !== 1 ? "s" : ""}{" "}
            available
          </span>
          <span className="text-muted-foreground">·</span>
          <span className="text-xs text-muted-foreground">
            {whenOption === "today"
              ? "Going today"
              : whenOption === "tomorrow"
                ? "Going tomorrow"
                : "Custom time"}
          </span>
        </div>

        {/* Volunteer cards */}
        {filteredTrips.length > 0 ? (
          filteredTrips.map((trip) => (
            <VolunteerCard
              key={String(trip.id)}
              trip={trip}
              onJoin={(t) => setSelectedTrip(t)}
            />
          ))
        ) : (
          <div
            className="flex flex-col items-center justify-center py-12 text-center"
            data-ocid="volunteer-empty-state"
          >
            <Users className="h-12 w-12 text-muted-foreground/30 mb-3" />
            <p className="font-body font-semibold text-foreground mb-1">
              No volunteers found
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              No trips match your current filters.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-primary/30 text-primary"
              onClick={() => setActiveFilter("all")}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Become volunteer CTA */}
        <div className="rounded-2xl bg-primary/5 border border-primary/20 p-4 text-center mt-2">
          <p className="text-sm font-body font-semibold text-foreground mb-1">
            Going for darshan soon? 🙏
          </p>
          <p className="text-xs text-muted-foreground mb-3">
            Help fellow pilgrims — क्या आप दर्शन जा रहे हैं? साथ ले जाएं
          </p>
          <Link to="/contributor">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-primary/40 text-primary hover:bg-primary/5"
              data-ocid="become-volunteer-cta"
            >
              Register as Volunteer / स्वयंसेवक बनें
            </Button>
          </Link>
        </div>
      </div>

      {/* Join Dialog */}
      <JoinDialog
        trip={selectedTrip}
        open={!!selectedTrip}
        onClose={() => setSelectedTrip(null)}
      />
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/volunteer",
  component: VolunteerPage,
});
