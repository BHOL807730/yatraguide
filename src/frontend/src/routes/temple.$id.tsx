import { CrowdIndicator } from "@/components/ui/CrowdIndicator";
import { FreshnessStamp } from "@/components/ui/FreshnessStamp";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ALL_PLACES,
  SAMPLE_HELPERS,
  SAMPLE_TIPS,
  TEMPLE_SCHEDULES,
} from "@/data/sample";
import { Link, createRoute } from "@tanstack/react-router";
import {
  Bookmark,
  ChevronLeft,
  Clock,
  Footprints,
  MessageCircle,
  Navigation,
  ParkingCircle,
  ShieldCheck,
  Shirt,
  Smartphone,
  Star,
  ThumbsUp,
  UserCheck,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Temple history snapshots keyed by id ───────────────────────────────────
const TEMPLE_HISTORY: Record<string, string> = {
  "1": "Banke Bihari Temple was established in 1864 by Goswami Gangabai at the divine inspiration of the saint-musician Swami Haridas. The presiding deity Sri Banke Bihari Ji was originally revealed in the Nidhi Van forest. The temple is renowned for its unique tradition: the deity's face is veiled periodically because its gaze is said to be so intensely blissful that devotees lose themselves in divine trance.",
  "2": "ISKCON Vrindavan (Krishna-Balaram Mandir) was inaugurated on Rama Navami 1975 by A.C. Bhaktivedanta Swami Prabhupada, the founder-acharya of ISKCON. Built with white marble sourced from Rajasthan, it stands as a monument to Vaishnava devotion and global outreach. The temple complex houses beautiful deities of Radha-Shyamasundar, Krishna-Balaram, and Gaura-Nitai.",
  "3": "Dwarkadhish Temple (also called Dwarkadheesh) dates back to 1814 and was built by Seth Gokuldas Parikh, a wealthy minister of Gwalior. The multi-storey temple's colourful paintings and intricate architecture make it one of the most visually striking temples in Mathura. It is dedicated to Lord Krishna in his form as King of Dwarka and is especially celebrated during Holi, when the festivities here are world-famous.",
};

// ─── Nearby services data per temple ────────────────────────────────────────
const TEMPLE_NEARBY: Record<
  string,
  Array<{ icon: string; label: string; labelHindi: string; info: string }>
> = {
  "1": [
    {
      icon: "🅿️",
      label: "Parking",
      labelHindi: "पार्किंग",
      info: "Chhati Ghat parking lot (5 min walk)",
    },
    {
      icon: "👟",
      label: "Shoe Stand",
      labelHindi: "जूता स्टैंड",
      info: "Official cloak room at main gate, ₹5–10",
    },
    {
      icon: "🍛",
      label: "Food",
      labelHindi: "भोजन",
      info: "Natraj Lassi & snacks in bazaar lane",
    },
    {
      icon: "🏨",
      label: "Stay",
      labelHindi: "ठहरना",
      info: "Radha Ashram Guesthouse, 300m away",
    },
  ],
  "2": [
    {
      icon: "🅿️",
      label: "Parking",
      labelHindi: "पार्किंग",
      info: "Large parking lot at NH-2 entrance",
    },
    {
      icon: "👟",
      label: "Shoe Stand",
      labelHindi: "जूता स्टैंड",
      info: "Footwear counter inside main complex gate",
    },
    {
      icon: "🍛",
      label: "Food",
      labelHindi: "भोजन",
      info: "Govinda's Restaurant — sattvic thali ₹150–250",
    },
    {
      icon: "🏨",
      label: "Stay",
      labelHindi: "ठहरना",
      info: "ISKCON Guesthouse on campus",
    },
  ],
  "3": [
    {
      icon: "🅿️",
      label: "Parking",
      labelHindi: "पार्किंग",
      info: "Near Vishram Ghat Road, ₹20–30",
    },
    {
      icon: "👟",
      label: "Shoe Stand",
      labelHindi: "जूता स्टैंड",
      info: "Cloak room near Vishram Ghat Road entrance",
    },
    {
      icon: "🍛",
      label: "Food",
      labelHindi: "भोजन",
      info: "Brijwasi Mithai & Radha Raman Dhaba nearby",
    },
    {
      icon: "🏨",
      label: "Stay",
      labelHindi: "ठहरना",
      info: "Brijwasi Residency, Main Road Mathura",
    },
  ],
};

function TempleDetailPage() {
  const { id } = Route.useParams();
  const temple = ALL_PLACES.find(
    (p) => String(p.id) === id && p.category === "temple",
  );
  const schedule = TEMPLE_SCHEDULES[id];
  const tips = SAMPLE_TIPS.filter((t) => String(t.placeId) === id).slice(0, 5);
  const nearbyServices = TEMPLE_NEARBY[id] ?? TEMPLE_NEARBY["1"];
  const history = TEMPLE_HISTORY[id] ?? "";
  const helpers = SAMPLE_HELPERS.filter((h) =>
    h.services.some(
      (s) =>
        s.toLowerCase().includes("darshan") ||
        s.toLowerCase().includes("temple"),
    ),
  ).slice(0, 2);
  const [upvoted, setUpvoted] = useState<Set<string>>(new Set());

  const handleUpvote = (tipId: string) => {
    setUpvoted((prev) => {
      const next = new Set(prev);
      if (next.has(tipId)) next.delete(tipId);
      else next.add(tipId);
      return next;
    });
  };

  if (!temple) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
        <p className="text-5xl mb-4">🛕</p>
        <p className="font-display font-bold text-xl text-foreground mb-1">
          Temple not found
        </p>
        <p className="text-sm text-muted-foreground mb-6">
          We couldn't find this temple. Try browsing the explore screen.
        </p>
        <Link to="/explore">
          <Button variant="default" className="rounded-xl">
            ← Back to Explore
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero ─────────────────────────────────────────── */}
      <div className="relative h-64 overflow-hidden">
        {temple.photos[0] ? (
          <img
            src={temple.photos[0]}
            alt={temple.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-600" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

        {/* Back */}
        <Link
          to="/explore"
          className="absolute top-4 left-4 h-9 w-9 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-md"
          aria-label="Go back to Explore"
        >
          <ChevronLeft className="h-5 w-5 text-foreground" />
        </Link>

        {/* Overlay info */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white/70 text-xs font-medium">
                  🛕 Temple / मंदिर
                </span>
                {temple.isVerified && (
                  <TrustBadge variant="verified" size="sm" />
                )}
              </div>
              <h1 className="font-display font-bold text-2xl text-white leading-tight">
                {temple.name}
              </h1>
              <div className="flex items-center gap-3 mt-1.5">
                <CrowdIndicator level={temple.crowdLevel} showHindi size="sm" />
                <span className="text-white/70 text-xs flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  4.8
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────── */}
      <div className="max-w-screen-sm mx-auto pb-28">
        {/* Queue advisory */}
        {schedule && (
          <div className="px-4 pt-4 mb-4">
            {temple.crowdLevel === "high" ? (
              <div className="rounded-2xl bg-red-50 border border-red-200 p-3.5 flex items-start gap-3">
                <span className="text-2xl shrink-0">🚨</span>
                <div>
                  <p className="text-sm font-bold text-red-800">
                    High Queue Advisory / लंबी कतार की चेतावनी
                  </p>
                  <p className="text-xs text-red-700 mt-1 leading-relaxed">
                    Queue can exceed 2–3 hours during weekends and festivals.
                    Arrive at least 30 minutes before the first darshan slot.
                    Try the side gate if available.
                  </p>
                </div>
              </div>
            ) : temple.crowdLevel === "medium" ? (
              <div className="rounded-2xl bg-yellow-50 border border-yellow-200 p-3.5 flex items-start gap-3">
                <span className="text-2xl shrink-0">⚠️</span>
                <div>
                  <p className="text-sm font-bold text-yellow-800">
                    Moderate Queue / मध्यम कतार
                  </p>
                  <p className="text-xs text-yellow-700 mt-1 leading-relaxed">
                    Expect 30–60 minute wait at peak hours. Early morning visits
                    recommended for a peaceful darshan experience.
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-green-50 border border-green-200 p-3.5 flex items-start gap-3">
                <span className="text-2xl shrink-0">✅</span>
                <div>
                  <p className="text-sm font-bold text-green-800">
                    Low Queue / कम भीड़
                  </p>
                  <p className="text-xs text-green-700 mt-1">
                    Minimal waiting time expected. Great time to visit!
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Temple history snapshot */}
        {history && (
          <section className="px-4 mb-4">
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <p className="text-xs font-semibold text-amber-800 mb-2 uppercase tracking-wide">
                📜 History Snapshot / इतिहास
              </p>
              <p className="text-sm text-amber-900 leading-relaxed">
                {history}
              </p>
            </div>
          </section>
        )}

        {/* Darshan & Aarti Schedule */}
        {schedule && (
          <section className="px-4 mb-4">
            <h2 className="font-display font-bold text-base text-foreground mb-3">
              🕐 Darshan & Aarti Schedule / दर्शन और आरती का समय
            </h2>
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              {/* Darshan times */}
              <div className="bg-primary/5 border-b border-border px-4 py-2.5">
                <p className="font-body font-semibold text-sm text-primary">
                  Darshan Times / दर्शन समय
                </p>
              </div>
              <div className="px-4 py-3 flex flex-col gap-2">
                {schedule.darshanTimes.map((t) => (
                  <div key={t} className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm font-medium text-foreground">
                      {t}
                    </span>
                  </div>
                ))}
              </div>

              {/* Aarti times */}
              <div className="bg-orange-50 border-t border-border px-4 py-2.5">
                <p className="font-body font-semibold text-sm text-orange-700">
                  Aarti Times / आरती का समय
                </p>
              </div>
              <div className="px-4 py-3 flex flex-col gap-2">
                {schedule.aartiTimes.map((t) => (
                  <div key={t} className="flex items-center gap-2">
                    <span className="text-base shrink-0">🪔</span>
                    <span className="text-sm text-foreground">{t}</span>
                  </div>
                ))}
              </div>

              {/* Pooja schedule */}
              {schedule.poojaSchedule && (
                <>
                  <div className="bg-muted/30 border-t border-border px-4 py-2.5">
                    <p className="font-body font-semibold text-sm text-foreground">
                      Pooja Schedule / पूजा विवरण
                    </p>
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {schedule.poojaSchedule}
                    </p>
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {/* Prasadam */}
        {schedule && (
          <section className="px-4 mb-4">
            <h2 className="font-display font-bold text-sm text-foreground mb-2">
              🍊 Prasadam / प्रसाद
            </h2>
            <div className="rounded-xl bg-orange-50 border border-orange-200 p-4">
              <p className="text-sm text-orange-800 leading-relaxed">
                {schedule.prasadamInfo}
              </p>
            </div>
          </section>
        )}

        {/* Visitor Rules */}
        {schedule && (
          <section className="px-4 mb-4">
            <h2 className="font-display font-bold text-base text-foreground mb-3">
              📋 Visitor Rules / नियम
            </h2>
            <div className="flex flex-col gap-2">
              {[
                {
                  Icon: Shirt,
                  label: "Dress Code",
                  labelHindi: "वेशभूषा",
                  value: schedule.dresscode,
                },
                {
                  Icon: Footprints,
                  label: "Footwear Policy",
                  labelHindi: "जूते नीति",
                  value: schedule.footwearPolicy,
                },
                {
                  Icon: Smartphone,
                  label: "Phone Policy",
                  labelHindi: "फोन नीति",
                  value: schedule.phonePolicy,
                },
              ].map((rule) => (
                <div
                  key={rule.label}
                  className="rounded-xl border border-border bg-card p-3 flex gap-3"
                >
                  <rule.Icon className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground">
                      {rule.label}{" "}
                      <span className="font-normal text-muted-foreground">
                        / {rule.labelHindi}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      {rule.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Entry Gates */}
        {schedule && schedule.entryGates.length > 0 && (
          <section className="px-4 mb-4">
            <h2 className="font-display font-bold text-sm text-foreground mb-2">
              🚪 Entry Gates / प्रवेश द्वार
            </h2>
            <div className="rounded-xl border border-border bg-card p-3 flex flex-col gap-2">
              {schedule.entryGates.map((gate) => (
                <div key={gate} className="flex items-start gap-2">
                  <span className="text-primary font-bold text-sm mt-0.5 shrink-0">
                    →
                  </span>
                  <span className="text-sm text-foreground">{gate}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Nearby services */}
        <section className="px-4 mb-4">
          <h2 className="font-display font-bold text-base text-foreground mb-3">
            🗺️ Nearby Services / आस-पास की सुविधाएं
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {nearbyServices.map((svc) => (
              <div
                key={svc.label}
                className="rounded-xl border border-border bg-card p-3"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg shrink-0">{svc.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-foreground leading-tight">
                      {svc.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {svc.labelHindi}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {svc.info}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Human Support section */}
        <section className="px-4 mb-4">
          <h2 className="font-display font-bold text-base text-foreground mb-3">
            🤝 Human Support / मानव सहायता
          </h2>
          <div className="flex flex-col gap-3">
            {/* Darshan Saathi CTA */}
            <div className="rounded-2xl bg-primary/5 border border-primary/20 p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-sm text-foreground">
                  Darshan Saathi
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  दर्शन साथी — A companion to guide you through temple rituals
                </p>
              </div>
              <Link to="/assist" className="shrink-0">
                <Button
                  size="sm"
                  variant="default"
                  className="rounded-xl text-xs"
                  data-ocid="darshan-saathi-cta"
                >
                  <UserCheck className="h-3.5 w-3.5 mr-1" />
                  Find
                </Button>
              </Link>
            </div>

            {/* Featured helper cards */}
            {helpers.map((helper) => (
              <div
                key={String(helper.id)}
                className="rounded-xl border border-border bg-card p-3 flex items-center gap-3"
              >
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-lg">
                    {helper.isVolunteer ? "🤝" : "🧭"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {helper.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {helper.languages.join(", ")} · ⭐ {helper.rating}
                  </p>
                  {helper.isVerified && (
                    <TrustBadge variant="verified" size="sm" className="mt-1" />
                  )}
                </div>
                <Link to="/assist" className="shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-xl text-xs border-primary/30 text-primary"
                    data-ocid="book-helper"
                  >
                    Book
                  </Button>
                </Link>
              </div>
            ))}

            {/* Volunteer companion CTA */}
            <div className="rounded-2xl bg-muted/40 border border-border p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-sm text-foreground">
                  Volunteer Companion
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  स्वयंसेवक साथी — Join a local going for darshan today
                </p>
              </div>
              <Link to="/volunteer" className="shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-xl text-xs border-primary/30 text-primary"
                  data-ocid="volunteer-companion-cta"
                >
                  Find
                </Button>
              </Link>
            </div>
          </div>
        </section>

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

                return (
                  <Card key={tipKey} className="border-border">
                    <CardContent className="p-3.5">
                      <div className="flex items-center justify-between mb-2">
                        {tip.isVerified ? (
                          <TrustBadge variant="verified" size="sm" />
                        ) : (
                          <Badge variant="secondary" className="text-xs">
                            Community
                          </Badge>
                        )}
                        <FreshnessStamp timestamp={tip.timestamp} />
                      </div>
                      <p className="text-sm text-foreground leading-relaxed mb-2.5">
                        {tip.text}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">
                          — {tip.authorName}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleUpvote(tipKey)}
                          className={`inline-flex items-center gap-1 text-xs rounded-full px-2 py-0.5 border transition-smooth ${
                            hasUpvoted
                              ? "text-primary border-primary/40 bg-primary/5"
                              : "text-muted-foreground border-border hover:border-primary/30 hover:text-primary"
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
      </div>

      {/* ── Sticky Bottom CTA Bar ─────────────────────────── */}
      <div className="fixed bottom-16 left-0 right-0 z-30 bg-card/95 backdrop-blur-md border-t border-border px-4 py-3 shadow-lg">
        <div className="max-w-screen-sm mx-auto grid grid-cols-4 gap-2">
          <Link to="/assist">
            <button
              type="button"
              className="w-full flex flex-col items-center gap-1 py-1.5 rounded-xl text-primary hover:bg-primary/5 transition-smooth"
              data-ocid="ask-local-temple-cta"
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
              data-ocid="darshan-saathi-bottom-cta"
            >
              <ShieldCheck className="h-5 w-5" />
              <span className="text-[10px] font-medium leading-tight text-center">
                Darshan Saathi
                <br />
                <span className="text-muted-foreground">दर्शन साथी</span>
              </span>
            </button>
          </Link>
          <button
            type="button"
            className="w-full flex flex-col items-center gap-1 py-1.5 rounded-xl text-muted-foreground hover:bg-muted/40 transition-smooth"
            data-ocid="save-temple-cta"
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
            data-ocid="navigate-temple-cta"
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
  path: "/temple/$id",
  component: TempleDetailPage,
});
