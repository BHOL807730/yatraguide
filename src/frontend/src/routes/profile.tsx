import { Layout } from "@/components/layout/Layout";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { ALL_PLACES, SAMPLE_TIPS } from "@/data/sample";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, createRoute } from "@tanstack/react-router";
import {
  Award,
  Bell,
  Bookmark,
  ChevronRight,
  Clock,
  Globe,
  Heart,
  LogIn,
  LogOut,
  MapPin,
  Route as RouteIcon,
  Settings,
  Shield,
  Star,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Sample data for profile sections ────────────────────────────────────────
const SAVED_PLACES = ALL_PLACES.filter((p) => [1n, 4n, 9n, 12n].includes(p.id));

const SAVED_TRIP = {
  id: "trip-1",
  name: "Vrindavan Temple Circuit",
  nameHindi: "वृंदावन मंदिर यात्रा",
  places: ["Banke Bihari", "ISKCON", "Govinda's"],
  days: 2,
  lastUpdated: "2 days ago",
};

const CONTRIBUTION_STATS = {
  tipsSubmitted: 7,
  placesReviewed: 12,
  faresReported: 3,
  upvotesReceived: 148,
};

const PLACE_EMOJI: Record<string, string> = {
  temple: "🛕",
  sweets: "🍮",
  food: "🍛",
  hotel: "🏨",
};

// ─── Sub-components ───────────────────────────────────────────────────────────
function GuestBanner({
  onLogin,
}: {
  onLogin: () => void;
}) {
  return (
    <div className="px-4 pt-5 pb-2">
      <div className="rounded-2xl bg-primary/5 border border-primary/20 p-6 text-center">
        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <User className="h-10 w-10 text-primary" />
        </div>
        <h2 className="font-display font-bold text-xl text-foreground mb-1">
          Guest Traveler
        </h2>
        <p className="text-sm text-muted-foreground mb-1">अतिथि यात्री</p>
        <p className="text-xs text-muted-foreground max-w-xs mx-auto mb-5">
          Sign in to save places, book local guides, chat with locals, and
          contribute tips for the community.
          <span className="block mt-1 text-muted-foreground/80">
            स्थान सहेजें, गाइड बुक करें, और समुदाय को सुझाव दें।
          </span>
        </p>
        <Button
          onClick={onLogin}
          className="w-full rounded-xl font-semibold text-base h-12"
          data-ocid="login-cta"
        >
          <LogIn className="h-5 w-5 mr-2" />
          Sign in with Internet Identity
          <span className="ml-2 text-primary-foreground/80 text-sm font-normal">
            / Internet Identity से लॉगिन करें
          </span>
        </Button>
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Shield className="h-3 w-3" /> Secure &amp; Private
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3" /> No passwords
          </span>
          <span className="flex items-center gap-1">
            <Award className="h-3 w-3" /> ICP-powered
          </span>
        </div>
      </div>
    </div>
  );
}

function UserAvatar({
  initial,
  size = "lg",
}: {
  initial: string;
  size?: "lg" | "sm";
}) {
  return (
    <div
      className={`rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold ${size === "lg" ? "h-20 w-20 text-3xl" : "h-12 w-12 text-lg"}`}
    >
      {initial.toUpperCase()}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
function ProfilePage() {
  const { identity, loginStatus, login, clear } = useInternetIdentity();
  const [isHindi, setIsHindi] = useState(false);
  const [notificationsOn, setNotificationsOn] = useState(true);

  const isLoggedIn = !!identity;
  const isLoading = loginStatus === "initializing";

  // Derive display name from principal (first 8 chars) as fallback
  const principalId = isLoggedIn ? "Pilgrim" : "Guest";

  const header = (
    <div className="px-4 py-3">
      <h1 className="font-display font-bold text-xl text-foreground">
        Profile{" "}
        <span className="text-primary text-base font-semibold">प्रोफ़ाइल</span>
      </h1>
    </div>
  );

  if (isLoading) {
    return (
      <Layout header={header}>
        <div className="px-4 pt-5 space-y-3">
          <Skeleton className="h-32 w-full rounded-2xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout header={header}>
      {/* ── Auth section ── */}
      {!isLoggedIn ? (
        <GuestBanner onLogin={login} />
      ) : (
        <div className="px-4 pt-5 pb-2">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <UserAvatar initial={principalId[0]} />
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-lg text-foreground truncate">
                    {principalId}
                  </p>
                  <p className="text-xs text-muted-foreground mb-2">
                    Verified Traveler · सत्यापित यात्री
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <TrustBadge variant="verified" size="sm" />
                    <TrustBadge variant="local" size="sm" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ── Saved Places ── */}
      <section className="px-4 mt-4 mb-2">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-base text-foreground flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-primary" />
            Saved Places{" "}
            <span className="text-sm font-normal text-muted-foreground">
              सहेजी जगहें
            </span>
          </h2>
          <Link
            to="/explore"
            className="text-xs text-primary font-semibold hover:underline"
            data-ocid="explore-saved-link"
          >
            See all →
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          {SAVED_PLACES.map((place) => (
            <Link
              key={String(place.id)}
              to={place.category === "temple" ? "/temple/$id" : "/place/$id"}
              params={{ id: String(place.id) }}
              data-ocid={`saved-place-${String(place.id)}`}
            >
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 hover:shadow-sm transition-smooth active:scale-[0.99]">
                <span className="text-xl shrink-0">
                  {PLACE_EMOJI[place.category] ?? "📍"}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-body font-medium text-foreground truncate">
                    {place.name}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {place.category}
                    {place.distance ? ` · ${place.distance}` : ""}
                  </p>
                </div>
                {place.isVerified && (
                  <Badge
                    variant="outline"
                    className="text-[10px] border-green-200 text-green-700 bg-green-50 shrink-0"
                  >
                    ✓
                  </Badge>
                )}
                <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Separator className="mx-4 my-4" />

      {/* ── Saved Trip ── */}
      <section className="px-4 mb-4">
        <h2 className="font-display font-bold text-base text-foreground mb-3 flex items-center gap-2">
          <RouteIcon className="h-4 w-4 text-primary" />
          Saved Trips{" "}
          <span className="text-sm font-normal text-muted-foreground">
            सहेजी यात्राएं
          </span>
        </h2>
        <Link to="/planner" data-ocid="saved-trip-card">
          <Card className="border-border hover:shadow-sm transition-smooth active:scale-[0.99]">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-foreground text-sm">
                    {SAVED_TRIP.name}
                  </p>
                  <p className="text-xs text-muted-foreground mb-2">
                    {SAVED_TRIP.nameHindi}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {SAVED_TRIP.places.map((p) => (
                      <Badge
                        key={p}
                        variant="secondary"
                        className="text-xs px-2 py-0"
                      >
                        {p}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {SAVED_TRIP.lastUpdated}
                  </p>
                  <p className="text-xs font-medium text-primary mt-1">
                    {SAVED_TRIP.days} days
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      </section>

      <Separator className="mx-4 my-4" />

      {/* ── Contribution History ── */}
      <section className="px-4 mb-4">
        <h2 className="font-display font-bold text-base text-foreground mb-3 flex items-center gap-2">
          <Heart className="h-4 w-4 text-primary" />
          Contribution History{" "}
          <span className="text-sm font-normal text-muted-foreground">
            योगदान इतिहास
          </span>
        </h2>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {[
            {
              label: "Tips Submitted",
              labelH: "सुझाव",
              value: CONTRIBUTION_STATS.tipsSubmitted,
              icon: "💡",
            },
            {
              label: "Places Reviewed",
              labelH: "समीक्षाएं",
              value: CONTRIBUTION_STATS.placesReviewed,
              icon: "📍",
            },
            {
              label: "Fares Reported",
              labelH: "किराया रिपोर्ट",
              value: CONTRIBUTION_STATS.faresReported,
              icon: "🛺",
            },
            {
              label: "Upvotes Earned",
              labelH: "अपवोट",
              value: CONTRIBUTION_STATS.upvotesReceived,
              icon: "👍",
            },
          ].map((stat) => (
            <Card key={stat.label} className="border-border">
              <CardContent className="p-3 text-center">
                <p className="text-2xl mb-1">{stat.icon}</p>
                <p className="font-display font-bold text-xl text-primary">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-foreground leading-tight">
                  {stat.label}
                </p>
                <p className="text-xs text-muted-foreground">{stat.labelH}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Latest tip contribution */}
        {SAMPLE_TIPS[0] && (
          <div className="rounded-xl border border-border bg-muted/30 p-3">
            <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
              <Clock className="h-3 w-3" /> Latest tip · 2h ago
            </p>
            <p className="text-xs text-foreground line-clamp-2">
              "{SAMPLE_TIPS[0].text}"
            </p>
          </div>
        )}
      </section>

      <Separator className="mx-4 my-4" />

      {/* ── Verification Badges ── */}
      {isLoggedIn && (
        <>
          <section className="px-4 mb-4">
            <h2 className="font-display font-bold text-base text-foreground mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              Verification Status{" "}
              <span className="text-sm font-normal text-muted-foreground">
                सत्यापन स्थिति
              </span>
            </h2>
            <div className="flex flex-wrap gap-2">
              <TrustBadge variant="verified" size="md" />
              <TrustBadge variant="top-rated" size="md" />
              <TrustBadge variant="local" size="md" />
            </div>
          </section>
          <Separator className="mx-4 my-4" />
        </>
      )}

      {/* ── Settings ── */}
      <section className="px-4 mb-4">
        <h2 className="font-display font-bold text-base text-foreground mb-3 flex items-center gap-2">
          <Settings className="h-4 w-4 text-primary" />
          Settings / सेटिंग
        </h2>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between rounded-xl border border-border bg-card p-3">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <div>
                <Label
                  htmlFor="lang-toggle"
                  className="text-sm font-body text-foreground cursor-pointer block"
                >
                  Language / भाषा
                </Label>
                <p className="text-xs text-muted-foreground">
                  {isHindi ? "हिंदी सक्रिय" : "English active"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">EN</span>
              <Switch
                id="lang-toggle"
                checked={isHindi}
                onCheckedChange={setIsHindi}
                data-ocid="lang-toggle"
              />
              <span className="text-xs text-muted-foreground">हि</span>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-border bg-card p-3">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <div>
                <Label
                  htmlFor="notif-toggle"
                  className="text-sm font-body text-foreground cursor-pointer block"
                >
                  Notifications / सूचनाएँ
                </Label>
                <p className="text-xs text-muted-foreground">
                  Crowd, temple, and fare alerts
                </p>
              </div>
            </div>
            <Switch
              id="notif-toggle"
              checked={notificationsOn}
              onCheckedChange={setNotificationsOn}
              data-ocid="notifications-toggle"
            />
          </div>
        </div>
      </section>

      <Separator className="mx-4 my-4" />

      {/* ── Become a Helper CTA ── */}
      <section className="px-4 mb-4">
        <Link to="/contributor" data-ocid="become-helper-cta">
          <div className="rounded-2xl bg-primary/5 border border-primary/20 p-4 flex items-center gap-4 hover:bg-primary/10 transition-smooth">
            <div className="h-12 w-12 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display font-bold text-sm text-foreground">
                Become a Helper / सहायक बनें
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Help travelers — earn badges, build reputation
              </p>
            </div>
            <ChevronRight className="h-5 w-5 text-primary shrink-0" />
          </div>
        </Link>
      </section>

      {/* ── Quick Links ── */}
      <section className="px-4 mb-4">
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          {[
            {
              label: "My Trips",
              labelH: "मेरी यात्राएं",
              href: "/planner" as const,
              icon: MapPin,
            },
            {
              label: "Contribute Tips",
              labelH: "सुझाव दें",
              href: "/contributor" as const,
              icon: Heart,
            },
            {
              label: "Admin Panel",
              labelH: "एडमिन",
              href: "/admin" as const,
              icon: Settings,
            },
          ].map((item, idx) => (
            <Link
              key={item.href}
              to={item.href}
              data-ocid={`profile-link-${item.href.replace("/", "")}`}
            >
              <div
                className={`flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-smooth ${idx > 0 ? "border-t border-border" : ""}`}
              >
                <item.icon className="h-4 w-4 text-muted-foreground" />
                <span className="flex-1 text-sm font-body text-foreground">
                  {item.label}
                </span>
                <span className="text-xs text-muted-foreground mr-2">
                  {item.labelH}
                </span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Auth action ── */}
      <section className="px-4 mb-6">
        {isLoggedIn ? (
          <Button
            variant="outline"
            className="w-full rounded-xl border-destructive/30 text-destructive hover:bg-destructive/5"
            onClick={clear}
            data-ocid="logout-btn"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out / साइन आउट
          </Button>
        ) : (
          <Button
            className="w-full rounded-xl"
            onClick={login}
            data-ocid="login-btn-footer"
          >
            <LogIn className="h-4 w-4 mr-2" />
            Sign in / साइन इन करें
          </Button>
        )}
      </section>

      {/* ── Footer ── */}
      <div className="px-4 pb-6 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </Layout>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: ProfilePage,
});
