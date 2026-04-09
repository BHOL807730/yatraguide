import { FreshnessStamp } from "@/components/ui/FreshnessStamp";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SAMPLE_HELPERS, SAMPLE_VOLUNTEER_TRIPS } from "@/data/sample";
import type { SampleHelper } from "@/types";
import { createRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { MessageCircle, Star, UserCheck, Users } from "lucide-react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Filter config ────────────────────────────────────────────────────────────
const FILTERS = [
  { id: "all", emoji: "🌐", label: "All", labelH: "सभी" },
  { id: "family", emoji: "🏠", label: "Family-friendly", labelH: "परिवार" },
  { id: "women", emoji: "👩", label: "Women-safe", labelH: "महिला सुरक्षित" },
  { id: "senior", emoji: "👴", label: "Senior Support", labelH: "वरिष्ठ" },
  { id: "hindi", emoji: "🗣️", label: "Hindi", labelH: "हिंदी" },
  { id: "english", emoji: "🔤", label: "English", labelH: "अंग्रेज़ी" },
  { id: "braj", emoji: "📜", label: "Braj Bhasha", labelH: "ब्रज भाषा" },
];

function matchesFilter(helper: SampleHelper, filter: string): boolean {
  if (filter === "all") return true;
  if (filter === "family") return helper.familyFriendly;
  if (filter === "women") return helper.womenSafe;
  if (filter === "senior") return helper.seniorFriendly;
  if (filter === "hindi")
    return helper.languages.some((l) => l.toLowerCase().includes("hindi"));
  if (filter === "english")
    return helper.languages.some((l) => l.toLowerCase().includes("english"));
  if (filter === "braj")
    return helper.languages.some((l) => l.toLowerCase().includes("braj"));
  return true;
}

// ─── Helper Profile Card ──────────────────────────────────────────────────────
function HelperCard({
  helper,
  mode,
}: {
  helper: SampleHelper;
  mode: "chat" | "book";
}) {
  return (
    <div
      className="rounded-2xl border border-border bg-card p-4 shadow-sm w-72 shrink-0 flex flex-col"
      data-ocid={`helper-card-${helper.id}`}
    >
      {/* Avatar + name row */}
      <div className="flex items-start gap-3 mb-3">
        <div className="h-14 w-14 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-display font-bold text-xl shrink-0">
          {helper.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
            <p className="font-body font-semibold text-sm text-foreground truncate">
              {helper.name}
            </p>
            {helper.isVerified && <TrustBadge variant="verified" size="sm" />}
          </div>
          <div className="flex items-center gap-1 mb-1">
            <Star className="h-3.5 w-3.5 fill-yellow-400 stroke-yellow-400 shrink-0" />
            <span className="text-sm font-semibold text-foreground">
              {helper.rating.toFixed(1)}
            </span>
            <span className="text-xs text-muted-foreground truncate">
              · {helper.area}
            </span>
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {helper.languages.join(" · ")}
          </p>
        </div>
        <div className="shrink-0">
          {helper.isPaid ? (
            <Badge
              variant="outline"
              className="text-xs text-primary border-primary/30 whitespace-nowrap"
            >
              Paid
            </Badge>
          ) : (
            <Badge variant="secondary" className="text-xs whitespace-nowrap">
              Free
            </Badge>
          )}
        </div>
      </div>

      {/* Trust badge pills */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {helper.familyFriendly && <TrustBadge variant="verified" size="sm" />}
        {helper.womenSafe && <TrustBadge variant="women-safe" size="sm" />}
        {helper.seniorFriendly && <TrustBadge variant="senior" size="sm" />}
        {helper.badges.slice(0, 1).map((b) => (
          <Badge key={b} variant="secondary" className="text-xs">
            {b}
          </Badge>
        ))}
      </div>

      {/* Services */}
      <div className="flex flex-wrap gap-1 mb-3 flex-1">
        {helper.services.slice(0, 3).map((s) => (
          <span
            key={s}
            className="text-xs bg-muted rounded-full px-2.5 py-1 text-foreground"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Availability */}
      <p className="text-xs text-muted-foreground mb-3">
        🕐 {helper.availability}
      </p>

      {/* CTA */}
      {mode === "chat" ? (
        <Link to="/chat/$threadId" params={{ threadId: `helper-${helper.id}` }}>
          <Button
            variant="outline"
            size="sm"
            className="w-full rounded-xl border-primary/40 text-primary hover:bg-primary/5"
            data-ocid={`chat-helper-${helper.id}`}
          >
            <MessageCircle className="h-4 w-4 mr-1.5" />
            Chat / चैट
          </Button>
        </Link>
      ) : (
        <Link to="/book/$helperId" params={{ helperId: String(helper.id) }}>
          <Button
            variant="default"
            size="sm"
            className="w-full rounded-xl"
            data-ocid={`book-helper-${helper.id}`}
          >
            <UserCheck className="h-4 w-4 mr-1.5" />
            Book Now / बुक करें
          </Button>
        </Link>
      )}
    </div>
  );
}

// ─── Volunteer Trip Card ──────────────────────────────────────────────────────
type VolunteerTrip = (typeof SAMPLE_VOLUNTEER_TRIPS)[number];

function VolunteerCard({ trip }: { trip: VolunteerTrip }) {
  const hoursAway = Math.round(
    (Number(trip.plannedTime) - Date.now()) / 3600000,
  );
  const timeLabel =
    hoursAway <= 0
      ? "Starting soon"
      : hoursAway < 24
        ? `In ${hoursAway}h`
        : `In ${Math.round(hoursAway / 24)}d`;

  return (
    <div
      className="rounded-2xl border border-border bg-card p-4 shadow-sm w-72 shrink-0 flex flex-col"
      data-ocid={`volunteer-card-${trip.id}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex-1 min-w-0">
          <p className="font-body font-semibold text-sm text-foreground truncate">
            {trip.volunteerName}
          </p>
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            📍 {trip.destination}
          </p>
        </div>
        {trip.acceptingRequests ? (
          <Badge className="bg-green-100 text-green-800 border-green-200 text-xs shrink-0">
            Open
          </Badge>
        ) : (
          <Badge variant="secondary" className="text-xs shrink-0">
            Full
          </Badge>
        )}
      </div>

      {/* Purpose */}
      <p className="text-xs text-foreground bg-muted/60 rounded-lg px-3 py-2 mb-3 line-clamp-2">
        🙏 {trip.purpose}
      </p>

      {/* Time */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-semibold text-primary bg-primary/10 rounded-full px-2.5 py-1">
          ⏰ {timeLabel}
        </span>
        <FreshnessStamp timestamp={trip.plannedTime} />
      </div>

      {/* Filter badges */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {trip.familyFriendly && <TrustBadge variant="verified" size="sm" />}
        {trip.womenSafe && <TrustBadge variant="women-safe" size="sm" />}
        {trip.seniorFriendly && <TrustBadge variant="senior" size="sm" />}
      </div>

      {/* CTA */}
      <div className="flex gap-2 mt-auto">
        <Link
          to="/chat/$threadId"
          params={{ threadId: `volunteer-${trip.id}` }}
          className="flex-1"
        >
          <Button
            variant="outline"
            size="sm"
            className="w-full rounded-xl border-primary/40 text-primary hover:bg-primary/5"
            data-ocid={`chat-volunteer-${trip.id}`}
          >
            <MessageCircle className="h-3.5 w-3.5 mr-1" />
            Chat
          </Button>
        </Link>
        <Button
          variant="default"
          size="sm"
          className="flex-1 rounded-xl"
          disabled={!trip.acceptingRequests}
          data-ocid={`join-volunteer-${trip.id}`}
        >
          <Users className="h-3.5 w-3.5 mr-1" />
          Join / जुड़ें
        </Button>
      </div>
    </div>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({
  title,
  titleH,
  icon: Icon,
  count,
  children,
}: {
  title: string;
  titleH: string;
  icon: React.ElementType;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 px-4 mb-3">
        <span className="flex items-center justify-center h-8 w-8 rounded-xl bg-primary/10 shrink-0">
          <Icon className="h-4 w-4 text-primary" />
        </span>
        <div className="flex-1 min-w-0">
          <h2 className="font-display font-semibold text-sm text-foreground leading-tight">
            {title}
          </h2>
          <p className="text-xs text-muted-foreground">{titleH}</p>
        </div>
        <span className="text-xs font-medium text-primary bg-primary/10 rounded-full px-2 py-0.5 shrink-0">
          {count}
        </span>
      </div>
      <div className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide">
        {children}
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
function AssistPage() {
  const [activeFilters, setActiveFilters] = useState<string[]>(["all"]);

  function toggleFilter(id: string) {
    if (id === "all") {
      setActiveFilters(["all"]);
      return;
    }
    setActiveFilters((prev) => {
      const withoutAll = prev.filter((f) => f !== "all");
      if (withoutAll.includes(id)) {
        const next = withoutAll.filter((f) => f !== id);
        return next.length === 0 ? ["all"] : next;
      }
      return [...withoutAll, id];
    });
  }

  function helperMatchesAll(helper: SampleHelper) {
    if (activeFilters.includes("all")) return true;
    return activeFilters.every((f) => matchesFilter(helper, f));
  }

  const chatHelpers = SAMPLE_HELPERS.filter(helperMatchesAll);
  const bookHelpers = SAMPLE_HELPERS.filter(
    (h) => h.isPaid && helperMatchesAll(h),
  );

  const filteredVolunteers = SAMPLE_VOLUNTEER_TRIPS.filter((trip) => {
    if (activeFilters.includes("all")) return true;
    return activeFilters.every((f) => {
      if (f === "family") return trip.familyFriendly;
      if (f === "women") return trip.womenSafe;
      if (f === "senior") return trip.seniorFriendly;
      return true;
    });
  });

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      {/* Page header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-4 pt-4 pb-3 shadow-sm">
        <h1 className="font-display font-bold text-xl text-foreground leading-tight">
          Assist Hub{" "}
          <span className="text-primary font-normal text-base">सहायता केंद्र</span>
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Chat, hire, or join verified local companions
        </p>

        {/* Filter pills */}
        <div
          className="flex gap-2 overflow-x-auto mt-3 -mx-4 px-4 pb-1 scrollbar-hide"
          data-ocid="assist-filter-bar"
        >
          {FILTERS.map((f) => {
            const isActive = activeFilters.includes(f.id);
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => toggleFilter(f.id)}
                aria-pressed={isActive}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-smooth border shrink-0 ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
                data-ocid={`assist-filter-${f.id}`}
              >
                <span>{f.emoji}</span>
                <span>{f.label}</span>
                {f.labelH !== f.label && (
                  <span className={isActive ? "opacity-80" : "opacity-50"}>
                    · {f.labelH}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="pt-5">
        {/* Section 1: Chat with a Local */}
        <Section
          title="Chat with a Local"
          titleH="स्थानीय से बात करें"
          icon={MessageCircle}
          count={chatHelpers.length}
        >
          {chatHelpers.length > 0 ? (
            chatHelpers.map((helper) => (
              <HelperCard key={String(helper.id)} helper={helper} mode="chat" />
            ))
          ) : (
            <div
              className="w-full flex flex-col items-center justify-center py-8 px-4 text-center"
              data-ocid="chat-empty-state"
            >
              <MessageCircle className="h-10 w-10 text-muted-foreground/40 mb-2" />
              <p className="text-sm text-muted-foreground">
                No helpers match current filters
              </p>
              <button
                type="button"
                onClick={() => setActiveFilters(["all"])}
                className="mt-2 text-xs text-primary underline underline-offset-2"
              >
                Clear filters
              </button>
            </div>
          )}
        </Section>

        {/* Divider */}
        <div className="mx-4 mb-6 border-t border-border" />

        {/* Section 2: Hire a Local Companion */}
        <Section
          title="Hire a Local Companion"
          titleH="गाइड बुक करें"
          icon={UserCheck}
          count={bookHelpers.length}
        >
          {bookHelpers.length > 0 ? (
            bookHelpers.map((helper) => (
              <HelperCard key={String(helper.id)} helper={helper} mode="book" />
            ))
          ) : (
            <div
              className="w-full flex flex-col items-center justify-center py-8 px-4 text-center"
              data-ocid="book-empty-state"
            >
              <UserCheck className="h-10 w-10 text-muted-foreground/40 mb-2" />
              <p className="text-sm text-muted-foreground">
                No paid guides match current filters
              </p>
              <button
                type="button"
                onClick={() => setActiveFilters(["all"])}
                className="mt-2 text-xs text-primary underline underline-offset-2"
              >
                Clear filters
              </button>
            </div>
          )}
        </Section>

        {/* Divider */}
        <div className="mx-4 mb-6 border-t border-border" />

        {/* Section 3: Volunteers Going Nearby */}
        <Section
          title="Volunteers Going Nearby"
          titleH="स्वयंसेवक"
          icon={Users}
          count={filteredVolunteers.length}
        >
          {filteredVolunteers.length > 0 ? (
            filteredVolunteers.map((trip) => (
              <VolunteerCard key={String(trip.id)} trip={trip} />
            ))
          ) : (
            <div
              className="w-full flex flex-col items-center justify-center py-8 px-4 text-center"
              data-ocid="volunteer-empty-state"
            >
              <Users className="h-10 w-10 text-muted-foreground/40 mb-2" />
              <p className="text-sm text-muted-foreground">
                No volunteers going nearby matching your filters
              </p>
              <button
                type="button"
                onClick={() => setActiveFilters(["all"])}
                className="mt-2 text-xs text-primary underline underline-offset-2"
              >
                Clear filters
              </button>
            </div>
          )}
        </Section>

        {/* Bottom CTA banner */}
        <div className="mx-4 mb-4 rounded-2xl bg-primary/5 border border-primary/20 p-4 text-center">
          <p className="text-sm font-body font-semibold text-foreground mb-1">
            Want to help travellers? 🤝
          </p>
          <p className="text-xs text-muted-foreground mb-3">
            Register as a volunteer or local guide — क्या आप स्वयंसेवक बनना चाहते हैं?
          </p>
          <Link to="/profile">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-primary/40 text-primary hover:bg-primary/5"
            >
              Become a Guide / गाइड बनें
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/assist",
  component: AssistPage,
});
