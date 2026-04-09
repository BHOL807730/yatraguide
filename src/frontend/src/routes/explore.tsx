import { CategoryChip } from "@/components/ui/CategoryChip";
import { CrowdIndicator } from "@/components/ui/CrowdIndicator";
import { PriceBand } from "@/components/ui/PriceBand";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ALL_PLACES, SAMPLE_HELPERS } from "@/data/sample";
import { formatCategoryLabel } from "@/lib/utils";
import type { SampleHelper, SamplePlace } from "@/types";
import { Link, createRoute } from "@tanstack/react-router";
import {
  Clock,
  LayoutList,
  MapPin,
  Map as MapViewIcon,
  Navigation2,
  Search,
  SlidersHorizontal,
  Star,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Constants ────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { id: "all", label: "All", labelHindi: "सभी" },
  { id: "temple", label: "Temples", labelHindi: "मंदिर" },
  { id: "sweets", label: "Sweets", labelHindi: "मिठाई" },
  { id: "food", label: "Food", labelHindi: "भोजन" },
  { id: "hotel", label: "Hotels", labelHindi: "होटल" },
  { id: "market", label: "Markets", labelHindi: "बाज़ार" },
  { id: "parking", label: "Parking", labelHindi: "पार्किंग" },
  { id: "atm", label: "ATMs", labelHindi: "एटीएम" },
  { id: "locals", label: "Locals", labelHindi: "स्थानीय" },
  { id: "companions", label: "Companions", labelHindi: "साथी" },
];

const SORT_OPTIONS = [
  { id: "nearby", label: "Nearby" },
  { id: "popular", label: "Popular" },
  { id: "low-crowd", label: "Low Crowd" },
  { id: "budget", label: "Budget" },
  { id: "verified", label: "Verified" },
  { id: "open-now", label: "Open Now" },
];

// Rough open/closed logic based on hours string
function isOpenNow(hours: string): boolean {
  const now = new Date();
  const h = now.getHours();
  // Simplified: most places are "open" during 7am–10pm
  if (hours.includes("24/7")) return true;
  const match = hours.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return h >= 7 && h < 21;
  return h >= 6 && h < 22;
}

// ─── Map Placeholder ──────────────────────────────────────────────────────────

function MapPlaceholder({ count }: { count: number }) {
  const pins: Array<{
    top: string;
    left: string;
    label: string;
    category: string;
  }> = [
    { top: "28%", left: "42%", label: "Banke Bihari", category: "temple" },
    { top: "18%", left: "55%", label: "ISKCON", category: "temple" },
    { top: "72%", left: "35%", label: "Dwarkadhish", category: "temple" },
    { top: "44%", left: "60%", label: "Brijwasi Mithai", category: "sweets" },
    { top: "62%", left: "48%", label: "Govinda's", category: "food" },
    { top: "35%", left: "30%", label: "Radha Ashram", category: "hotel" },
  ];

  return (
    <div
      className="relative mx-4 mt-4 rounded-2xl overflow-hidden border border-border"
      style={{ height: "220px" }}
    >
      {/* Map grid background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #f5f0e8 0%, #ede8df 50%, #f0ece3 100%)",
        }}
      />
      {/* Grid lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="grid"
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 36 0 L 0 0 0 36"
              fill="none"
              stroke="#9b8f7a"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {/* Road lines */}
        <line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="#c8bfaf"
          strokeWidth="3"
          opacity="0.6"
        />
        <line
          x1="45%"
          y1="0"
          x2="48%"
          y2="100%"
          stroke="#c8bfaf"
          strokeWidth="3"
          opacity="0.6"
        />
        <line
          x1="0"
          y1="30%"
          x2="100%"
          y2="25%"
          stroke="#d4cfc6"
          strokeWidth="2"
          opacity="0.4"
        />
        <line
          x1="0"
          y1="72%"
          x2="100%"
          y2="78%"
          stroke="#d4cfc6"
          strokeWidth="2"
          opacity="0.4"
        />
      </svg>

      {/* River hint */}
      <div
        className="absolute bottom-0 right-0 w-1/3 h-2/3 rounded-tl-full opacity-30"
        style={{
          background: "linear-gradient(135deg, #6baed6, #4292c6)",
        }}
      />

      {/* Place pins */}
      {pins.map((pin) => (
        <div
          key={pin.label}
          className="absolute flex flex-col items-center gap-0.5"
          style={{
            top: pin.top,
            left: pin.left,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div
            className={`h-6 w-6 rounded-full border-2 border-white shadow-md flex items-center justify-center text-xs ${
              pin.category === "temple"
                ? "bg-primary"
                : pin.category === "sweets"
                  ? "bg-orange-400"
                  : pin.category === "food"
                    ? "bg-green-500"
                    : "bg-blue-500"
            }`}
          >
            {pin.category === "temple"
              ? "🛕"
              : pin.category === "sweets"
                ? "🍮"
                : pin.category === "food"
                  ? "🍛"
                  : "🏨"}
          </div>
          <span
            className="text-[9px] font-body font-semibold px-1 py-0.5 rounded bg-card/90 border border-border shadow-sm whitespace-nowrap"
            style={{ color: "#333" }}
          >
            {pin.label}
          </span>
        </div>
      ))}

      {/* Overlay info bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-card/90 backdrop-blur-sm border-t border-border px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-body font-semibold text-foreground">
            Mathura–Vrindavan
          </span>
          <span className="text-xs text-muted-foreground">· UP, India</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-xs font-body font-medium text-primary">
            {count} places
          </span>
          <Navigation2 className="h-3 w-3 text-primary" />
        </div>
      </div>
    </div>
  );
}

// ─── Place Card ───────────────────────────────────────────────────────────────

function PlaceCard({ place }: { place: SamplePlace }) {
  const isOpen = isOpenNow(place.hours);

  return (
    <Link
      to={place.category === "temple" ? "/temple/$id" : "/place/$id"}
      params={{ id: String(place.id) }}
      data-ocid={`place-card-${place.id}`}
      className="block"
    >
      <div className="flex gap-3 rounded-2xl border border-border bg-card p-3 hover:shadow-md hover:border-primary/30 transition-smooth active:scale-[0.99]">
        {/* Thumbnail */}
        <div className="h-[88px] w-[88px] rounded-xl bg-muted flex items-center justify-center text-3xl shrink-0 relative overflow-hidden">
          <span>
            {place.category === "temple"
              ? "🛕"
              : place.category === "sweets"
                ? "🍮"
                : place.category === "food"
                  ? "🍛"
                  : place.category === "hotel"
                    ? "🏨"
                    : "📍"}
          </span>
          {/* Open/Closed badge on thumbnail */}
          <span
            className={`absolute bottom-1 left-1 right-1 text-center text-[9px] font-body font-bold rounded-md py-0.5 ${
              isOpen ? "bg-green-500/90 text-white" : "bg-red-500/90 text-white"
            }`}
          >
            {isOpen ? "OPEN" : "CLOSED"}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Name + Trust Badge */}
          <div className="flex items-start justify-between gap-1 mb-1">
            <div className="min-w-0">
              <p className="font-body font-semibold text-sm text-foreground leading-tight truncate">
                {place.name}
              </p>
              {place.category === "temple" && (
                <p className="text-[10px] text-muted-foreground font-body truncate">
                  {place.category === "temple" ? "मंदिर" : ""}
                </p>
              )}
            </div>
            {place.isVerified && <TrustBadge variant="verified" size="sm" />}
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <CategoryChip category={place.category} size="sm" />
            {place.distance && (
              <span className="inline-flex items-center gap-0.5 text-xs text-muted-foreground">
                <MapPin className="h-2.5 w-2.5" />
                {place.distance}
              </span>
            )}
            {place.priceBand && <PriceBand band={place.priceBand} />}
          </div>

          {/* Crowd + Hours */}
          <div className="flex items-center justify-between gap-2">
            <CrowdIndicator level={place.crowdLevel} showHindi={false} />
            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground font-body shrink-0">
              <Clock className="h-2.5 w-2.5" />
              <span className="truncate max-w-[110px]">
                {place.hours.split(",")[0]}
              </span>
            </span>
          </div>

          {/* Fare hint */}
          {place.fareHint && (
            <p className="text-[10px] text-muted-foreground mt-1 line-clamp-1 font-body">
              🛺 {place.fareHint}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

// ─── Helper Card ──────────────────────────────────────────────────────────────

function HelperCard({ helper }: { helper: SampleHelper }) {
  return (
    <Link to="/assist" data-ocid={`helper-card-${helper.id}`} className="block">
      <div className="flex gap-3 rounded-2xl border border-border bg-card p-3 hover:shadow-md hover:border-primary/30 transition-smooth active:scale-[0.99]">
        {/* Avatar */}
        <div className="h-[88px] w-[88px] rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center shrink-0 gap-1">
          <span className="text-2xl">👤</span>
          {helper.isVerified && (
            <span className="text-[9px] font-body font-bold bg-green-500 text-white px-1.5 py-0.5 rounded-md">
              VERIFIED
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1 mb-1">
            <p className="font-body font-semibold text-sm text-foreground truncate">
              {helper.name}
            </p>
            <span className="inline-flex items-center gap-0.5 text-xs text-yellow-600 font-body font-semibold shrink-0">
              <Star className="h-3 w-3 fill-yellow-400 stroke-yellow-400" />
              {helper.rating}
            </span>
          </div>

          <p className="text-xs text-muted-foreground mb-1.5 font-body">
            📍 {helper.area} · {helper.languages.join(", ")}
          </p>

          <div className="flex flex-wrap gap-1 mb-1.5">
            {helper.familyFriendly && (
              <Badge variant="outline" className="text-[9px] py-0 px-1.5 h-4">
                👨‍👩‍👧 Family
              </Badge>
            )}
            {helper.womenSafe && (
              <Badge variant="outline" className="text-[9px] py-0 px-1.5 h-4">
                🔵 Women Safe
              </Badge>
            )}
            {helper.seniorFriendly && (
              <Badge variant="outline" className="text-[9px] py-0 px-1.5 h-4">
                🧓 Senior
              </Badge>
            )}
          </div>

          <p className="text-[10px] text-muted-foreground font-body line-clamp-1">
            🕐 {helper.availability}
          </p>
        </div>
      </div>
    </Link>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeSort, setActiveSort] = useState("nearby");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [search, setSearch] = useState("");

  const isLocalsOrCompanions =
    activeCategory === "locals" || activeCategory === "companions";

  const filteredPlaces = useMemo(() => {
    if (isLocalsOrCompanions) return [];
    let places = ALL_PLACES;
    if (activeCategory !== "all")
      places = places.filter((p) => p.category === activeCategory);
    if (search)
      places = places.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase()),
      );
    if (activeSort === "low-crowd")
      places = [...places].sort((a) => (a.crowdLevel === "low" ? -1 : 1));
    if (activeSort === "verified")
      places = [...places].filter((p) => p.isVerified);
    if (activeSort === "open-now")
      places = [...places].filter((p) => isOpenNow(p.hours));
    if (activeSort === "budget")
      places = [...places].sort((a, b) => {
        const rank = { "₹": 0, "₹₹": 1, "₹₹₹": 2 };
        return (
          (rank[a.priceBand as keyof typeof rank] ?? 0) -
          (rank[b.priceBand as keyof typeof rank] ?? 0)
        );
      });
    return places;
  }, [activeCategory, activeSort, search, isLocalsOrCompanions]);

  const filteredHelpers = useMemo(() => {
    if (!isLocalsOrCompanions) return [];
    let helpers = SAMPLE_HELPERS;
    if (activeCategory === "companions")
      helpers = helpers.filter((h) => h.isPaid);
    if (search)
      helpers = helpers.filter(
        (h) =>
          h.name.toLowerCase().includes(search.toLowerCase()) ||
          h.languages.some((l) =>
            l.toLowerCase().includes(search.toLowerCase()),
          ),
      );
    return helpers;
  }, [activeCategory, search, isLocalsOrCompanions]);

  const resultCount = isLocalsOrCompanions
    ? filteredHelpers.length
    : filteredPlaces.length;

  const activeFilterLabel =
    CATEGORIES.find((c) => c.id === activeCategory)?.label ?? "All";

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      {/* Sticky header */}
      <div className="sticky top-0 z-20 bg-card border-b border-border shadow-sm">
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-center justify-between mb-2.5">
            <div>
              <h1 className="font-display font-bold text-xl text-foreground leading-tight">
                Explore <span className="text-primary font-bold">खोजें</span>
              </h1>
              <p className="text-xs text-muted-foreground font-body">
                Mathura–Vrindavan, UP
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-xl transition-smooth ${
                  viewMode === "list"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
                data-ocid="view-list"
                aria-label="List view"
              >
                <LayoutList className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("map")}
                className={`p-2 rounded-xl transition-smooth ${
                  viewMode === "map"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
                data-ocid="view-map"
                aria-label="Map view"
              >
                <MapViewIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search places, guides... / खोजें"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-xl bg-muted/50 border-border"
              data-ocid="explore-search"
            />
          </div>
        </div>

        {/* Category chips */}
        <div className="flex gap-2 overflow-x-auto px-4 pb-3 scrollbar-hide">
          {CATEGORIES.map((cat) => {
            const { emoji } =
              cat.id === "all"
                ? { emoji: "🗺️" }
                : cat.id === "locals"
                  ? { emoji: "💬" }
                  : cat.id === "companions"
                    ? { emoji: "🧭" }
                    : formatCategoryLabel(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border font-body font-medium transition-smooth whitespace-nowrap px-3 py-1.5 text-sm ${
                  activeCategory === cat.id
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5"
                }`}
                data-ocid={`category-chip-${cat.id}`}
              >
                <span>{emoji}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map */}
      {viewMode === "map" && <MapPlaceholder count={resultCount} />}

      {/* Sort bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-muted/30 border-b border-border">
        <div className="flex gap-1.5 overflow-x-auto scrollbar-hide flex-1">
          {SORT_OPTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSort(s.id)}
              className={`px-3 py-1 rounded-full text-xs font-body font-medium transition-smooth whitespace-nowrap ${
                activeSort === s.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`sort-${s.id}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <Link
          to="/assist"
          className="ml-2 p-1.5 rounded-lg bg-card border border-border text-muted-foreground hover:text-foreground transition-smooth shrink-0 inline-flex items-center justify-center"
          aria-label="More filters"
          data-ocid="filter-more"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </Link>
      </div>

      {/* Results */}
      <div className="px-4 pt-4 flex flex-col gap-3">
        {/* Result count header */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-body font-semibold text-foreground">
            {activeFilterLabel}{" "}
            <span className="text-muted-foreground font-normal">
              ({resultCount})
            </span>
          </p>
          {isLocalsOrCompanions && (
            <span className="inline-flex items-center gap-1 text-xs text-primary font-body font-medium">
              <Users className="h-3.5 w-3.5" />
              {activeCategory === "companions"
                ? "Paid Guides"
                : "Local Helpers"}
            </span>
          )}
        </div>

        {/* Place or Helper cards */}
        {isLocalsOrCompanions ? (
          filteredHelpers.length === 0 ? (
            <EmptyState type="helpers" onClear={() => setSearch("")} />
          ) : (
            filteredHelpers.map((h) => (
              <HelperCard key={String(h.id)} helper={h} />
            ))
          )
        ) : filteredPlaces.length === 0 ? (
          <EmptyState
            type="places"
            onClear={() => {
              setSearch("");
              setActiveCategory("all");
            }}
          />
        ) : (
          filteredPlaces.map((place) => (
            <PlaceCard key={String(place.id)} place={place} />
          ))
        )}

        {/* Assist CTA at bottom */}
        {!isLocalsOrCompanions && filteredPlaces.length > 0 && (
          <div className="mt-2 rounded-2xl bg-primary/5 border border-primary/20 p-4 text-center">
            <p className="text-sm font-body font-semibold text-foreground mb-1">
              Can't find what you need?
            </p>
            <p className="text-xs text-muted-foreground mb-3 font-body">
              Ask a local guide for personalized help
            </p>
            <Link to="/assist">
              <Button
                size="sm"
                className="rounded-full px-5"
                data-ocid="cta-ask-local"
              >
                💬 Ask a Local · स्थानीय से पूछें
              </Button>
            </Link>
          </div>
        )}

        <div className="h-2" />
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({
  type,
  onClear,
}: {
  type: "places" | "helpers";
  onClear: () => void;
}) {
  return (
    <div
      className="flex flex-col items-center text-center py-12 px-4"
      data-ocid="empty-state"
    >
      <span className="text-5xl mb-4">{type === "helpers" ? "🧭" : "🔍"}</span>
      <p className="font-display font-bold text-base text-foreground mb-1">
        {type === "helpers" ? "No guides found" : "No places found"}
      </p>
      <p className="text-sm text-muted-foreground font-body mb-4">
        {type === "helpers"
          ? "Try removing filters or searching by language"
          : "Try a different category or clear your search"}
      </p>
      <Button
        variant="outline"
        size="sm"
        onClick={onClear}
        className="rounded-full"
      >
        Clear Filters
      </Button>
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/explore",
  component: ExplorePage,
});
