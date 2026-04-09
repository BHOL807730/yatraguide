import { CrowdIndicator } from "@/components/ui/CrowdIndicator";
import { FreshnessStamp } from "@/components/ui/FreshnessStamp";
import { PriceBand } from "@/components/ui/PriceBand";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ALL_PLACES, SAMPLE_FARE_RULES, SAMPLE_TIPS } from "@/data/sample";
import { formatCategoryLabel } from "@/lib/utils";
import { Link, createRoute } from "@tanstack/react-router";
import {
  Bookmark,
  ChevronLeft,
  Clock,
  Footprints,
  MapPin,
  MessageCircle,
  Navigation,
  Star,
  ThumbsUp,
  UserCheck,
} from "lucide-react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Category gradient map ───────────────────────────────────────────────────
const CATEGORY_GRADIENTS: Record<string, string> = {
  temple: "from-orange-400 via-amber-500 to-yellow-600",
  sweets: "from-pink-400 via-rose-400 to-orange-400",
  food: "from-green-500 via-emerald-500 to-teal-600",
  hotel: "from-blue-500 via-indigo-500 to-violet-600",
};

// ─── "Why it matters" copy per category ─────────────────────────────────────
const WHY_IT_MATTERS: Record<string, string> = {
  temple:
    "This sacred site holds deep spiritual significance for millions of devotees. It is an active place of worship, rich in history and daily rituals that have continued for centuries.",
  sweets:
    "Authentic local sweets are an inseparable part of the Mathura-Vrindavan experience. These mithai are crafted from recipes passed down through generations and form the prasad offering at temples.",
  food: "Pure vegetarian cuisine has been the soul of Braj Bhumi for centuries. Eating here is not just sustenance — it is participation in the local spiritual culture.",
  hotel:
    "Staying close to the temples lets you attend early morning aartis and experience the spiritual atmosphere at dawn, when the city is at its most peaceful.",
};

function NearbyCard({
  name,
  category,
  distance,
  fareHint,
  id,
}: {
  name: string;
  category: string;
  distance?: string;
  fareHint: string;
  id: bigint;
}) {
  const { emoji } = formatCategoryLabel(category);
  const isTemple = category === "temple";
  const href = isTemple ? `/temple/${id}` : `/place/${id}`;

  return (
    <Link to={href} data-ocid="nearby-card">
      <div className="rounded-xl border border-border bg-card p-3 flex items-center gap-3 hover:border-primary/40 transition-smooth min-w-[140px]">
        <span className="text-2xl shrink-0">{emoji}</span>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-foreground truncate leading-tight">
            {name}
          </p>
          {distance && (
            <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
              <MapPin className="h-3 w-3 shrink-0" />
              {distance}
            </p>
          )}
          <p className="text-xs text-primary mt-0.5">{fareHint}</p>
        </div>
      </div>
    </Link>
  );
}

function PlaceDetailPage() {
  const { id } = Route.useParams();
  const place = ALL_PLACES.find((p) => String(p.id) === id);
  const tips = SAMPLE_TIPS.filter((t) => String(t.placeId) === id).slice(0, 6);
  const [upvoted, setUpvoted] = useState<Set<string>>(new Set());

  // Get fare rules ending at this place's zone
  const fareRules = SAMPLE_FARE_RULES.filter(
    (f) =>
      place &&
      (f.toZone
        .toLowerCase()
        .includes(place.name.toLowerCase().split(" ")[0]) ||
        place.name
          .toLowerCase()
          .includes(f.toZone.toLowerCase().split(" ")[0])),
  ).slice(0, 2);

  // Get nearby places of same category (excluding self)
  const nearby = ALL_PLACES.filter(
    (p) => p.category === place?.category && String(p.id) !== id,
  ).slice(0, 4);

  if (!place) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
        <p className="text-5xl mb-4">🗺️</p>
        <p className="font-display font-bold text-xl text-foreground mb-1">
          Place not found
        </p>
        <p className="text-sm text-muted-foreground mb-6">
          We couldn't find this place in our database.
        </p>
        <Link to="/explore">
          <Button variant="default" className="rounded-xl">
            ← Back to Explore
          </Button>
        </Link>
      </div>
    );
  }

  const { emoji, label } = formatCategoryLabel(place.category);
  const gradientClass =
    CATEGORY_GRADIENTS[place.category] || CATEGORY_GRADIENTS.temple;
  const whyMatters =
    WHY_IT_MATTERS[place.category] ||
    "This place is a valued part of the Mathura-Vrindavan experience, offering visitors an authentic slice of local life and culture.";

  const handleUpvote = (tipId: string) => {
    setUpvoted((prev) => {
      const next = new Set(prev);
      if (next.has(tipId)) next.delete(tipId);
      else next.add(tipId);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero ─────────────────────────────────────────── */}
      <div className="relative h-60 overflow-hidden">
        {place.photos[0] ? (
          <img
            src={place.photos[0]}
            alt={place.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${gradientClass}`} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Back button */}
        <Link
          to="/explore"
          className="absolute top-4 left-4 h-9 w-9 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-md"
          aria-label="Go back to Explore"
        >
          <ChevronLeft className="h-5 w-5 text-foreground" />
        </Link>

        {/* Overlay info */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-display font-bold text-2xl text-white leading-tight">
                {place.name}
              </h1>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <span className="text-white/90 text-sm">
                  {emoji} {label}
                </span>
                {place.isVerified && (
                  <TrustBadge variant="verified" size="sm" />
                )}
                {place.priceBand && <PriceBand band={place.priceBand} />}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────── */}
      <div className="max-w-screen-sm mx-auto pb-28">
        {/* Quick stats row */}
        <div className="px-4 pt-4 flex flex-wrap items-center gap-3 mb-4">
          <CrowdIndicator level={place.crowdLevel} showHindi size="md" />
          {place.distance && (
            <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {place.distance}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="h-3.5 w-3.5 text-primary fill-primary shrink-0" />
            4.5 <span className="text-xs">(verified)</span>
          </span>
        </div>

        {/* Why this place matters */}
        <section className="px-4 mb-4">
          <div className="rounded-2xl bg-primary/5 border border-primary/15 p-4">
            <p className="text-xs font-semibold text-primary mb-1.5 uppercase tracking-wide">
              ✨ Why this place matters / क्यों खास है?
            </p>
            <p className="text-sm text-foreground leading-relaxed">
              {whyMatters}
            </p>
            <p className="text-sm text-foreground leading-relaxed mt-2">
              {place.description}
            </p>
          </div>
        </section>

        {/* Info grid: hours + best time */}
        <div className="px-4 grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl bg-card border border-border p-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-foreground">
                Hours / समय
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {place.hours}
            </p>
          </div>
          <div className="rounded-xl bg-card border border-border p-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Star className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-foreground">
                Best Time / सही समय
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {place.bestTime}
            </p>
          </div>
        </div>

        {/* Walkability & directions */}
        <div className="px-4 mb-4">
          <div className="rounded-xl bg-card border border-border p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Footprints className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-foreground">
                Walkability & Directions / पैदल जानकारी
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {place.category === "temple"
                ? "Temple lanes are narrow — auto/e-rickshaw can drop you at the main gate. Walk the last 200–400m through the bazaar. Wear comfortable footwear you can easily remove."
                : place.category === "sweets" || place.category === "food"
                  ? "Located in a bazaar lane. Park vehicles at the main road and walk in. Usually 5–10 minutes on foot from the nearest temple."
                  : "Well connected by auto and e-rickshaw. Walk from the main gate is typically under 5 minutes."}
            </p>
          </div>
        </div>

        {/* Fare bands from SAMPLE_FARE_RULES */}
        {fareRules.length > 0 ? (
          <section className="px-4 mb-4">
            <h2 className="font-display font-semibold text-sm text-foreground mb-2">
              🛺 Common Fares / सामान्य किराया
            </h2>
            <div className="flex flex-col gap-2">
              {fareRules.map((fr) => (
                <div
                  key={String(fr.id)}
                  className="rounded-xl bg-card border border-border p-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {fr.fromZone} → {fr.toZone}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {fr.suggestedMode}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-primary">
                      ₹{String(fr.minFare)}–{String(fr.maxFare)}
                    </p>
                    <FreshnessStamp timestamp={fr.lastUpdated} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <div className="px-4 mb-4">
            <div className="rounded-xl bg-muted/40 border border-border p-3">
              <p className="text-xs font-semibold text-foreground mb-1">
                🛺 Fare Hint / किराया
              </p>
              <p className="text-sm text-foreground">{place.fareHint}</p>
            </div>
          </div>
        )}

        {/* Nearby places */}
        {nearby.length > 0 && (
          <section className="mb-4">
            <h2 className="font-display font-semibold text-sm text-foreground mb-2 px-4">
              📍 Nearby {label}s / आस-पास
            </h2>
            <div className="pl-4 pr-2 overflow-x-auto">
              <div className="flex gap-2 pb-1">
                {nearby.map((p) => (
                  <NearbyCard
                    key={String(p.id)}
                    id={p.id}
                    name={p.name}
                    category={p.category}
                    distance={p.distance}
                    fareHint={p.fareHint}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Hire local CTA banner */}
        <div className="px-4 mb-4">
          <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-display font-semibold text-sm text-foreground leading-tight">
                  Need help here?
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  यहाँ सहायता चाहिए? Hire a local guide
                </p>
              </div>
              <Link to="/assist" className="shrink-0">
                <Button
                  size="sm"
                  variant="default"
                  className="rounded-xl text-xs"
                  data-ocid="hire-local-place"
                >
                  <UserCheck className="h-3.5 w-3.5 mr-1" />
                  Hire Local
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Local Tips */}
        {tips.length > 0 && (
          <section className="px-4 mb-4">
            <h2 className="font-display font-bold text-base text-foreground mb-3">
              💬 Local Tips / स्थानीय सुझाव
            </h2>
            <div className="flex flex-col gap-3">
              {tips.map((tip) => {
                const tipKey = String(tip.id);
                const hasUpvoted = upvoted.has(tipKey);
                const { emoji: catEmoji } = formatCategoryLabel(tip.category);

                return (
                  <Card key={tipKey} className="border-border">
                    <CardContent className="p-3.5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          {tip.isVerified ? (
                            <TrustBadge variant="verified" size="sm" />
                          ) : (
                            <Badge variant="secondary" className="text-xs">
                              Community
                            </Badge>
                          )}
                          <span className="text-base leading-none">
                            {catEmoji}
                          </span>
                        </div>
                        <FreshnessStamp timestamp={tip.timestamp} />
                      </div>
                      <p className="text-sm text-black leading-relaxed mb-2.5">
                        {tip.text}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-black">— {tip.authorName}</p>
                        <button
                          type="button"
                          onClick={() => handleUpvote(tipKey)}
                          className={`inline-flex items-center gap-1 text-xs rounded-full px-2 py-0.5 border transition-smooth ${
                            hasUpvoted
                              ? "text-primary border-primary/40 bg-primary/5"
                              : "text-black border-border hover:border-primary/30 hover:text-primary"
                          }`}
                          data-ocid="upvote-tip"
                          aria-label="Upvote tip"
                        >
                          <ThumbsUp className="h-3 w-3" />
                          {String(hasUpvoted ? tip.upvotes + 1n : tip.upvotes)}
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* Empty tips state */}
        {tips.length === 0 && (
          <div className="px-4 mb-4 text-center py-8 text-muted-foreground">
            <p className="text-3xl mb-2">💬</p>
            <p className="text-sm">
              No local tips yet. Be the first to share one!
            </p>
            <Link to="/contributor">
              <Button variant="outline" size="sm" className="mt-3 rounded-xl">
                Add a Tip / सुझाव दें
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* ── Sticky Bottom CTA Bar ─────────────────────────── */}
      <div className="fixed bottom-16 left-0 right-0 z-30 bg-card/95 backdrop-blur-md border-t border-border px-4 py-3 shadow-lg">
        <div className="max-w-screen-sm mx-auto grid grid-cols-4 gap-2">
          <Link to="/assist">
            <button
              type="button"
              className="w-full flex flex-col items-center gap-1 py-1.5 rounded-xl text-primary hover:bg-primary/5 transition-smooth"
              data-ocid="ask-local-cta"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="text-[10px] font-medium leading-tight text-center">
                Ask Local
                <br />
                <span className="text-muted-foreground">पूछें</span>
              </span>
            </button>
          </Link>
          <Link to="/assist">
            <button
              type="button"
              className="w-full flex flex-col items-center gap-1 py-1.5 rounded-xl text-primary hover:bg-primary/5 transition-smooth"
              data-ocid="hire-local-cta"
            >
              <UserCheck className="h-5 w-5" />
              <span className="text-[10px] font-medium leading-tight text-center">
                Hire Local
                <br />
                <span className="text-muted-foreground">बुक करें</span>
              </span>
            </button>
          </Link>
          <button
            type="button"
            className="w-full flex flex-col items-center gap-1 py-1.5 rounded-xl text-muted-foreground hover:bg-muted/40 transition-smooth"
            data-ocid="save-place-cta"
          >
            <Bookmark className="h-5 w-5" />
            <span className="text-[10px] font-medium leading-tight text-center">
              Save
              <br />
              <span className="text-muted-foreground">सहेजें</span>
            </span>
          </button>
          <button
            type="button"
            className="w-full flex flex-col items-center gap-1 py-1.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
            data-ocid="navigate-place-cta"
          >
            <Navigation className="h-5 w-5" />
            <span className="text-[10px] font-medium leading-tight text-center">
              Navigate
              <br />
              <span className="text-primary-foreground/70">नेविगेट</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/place/$id",
  component: PlaceDetailPage,
});
