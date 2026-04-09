import { Layout } from "@/components/layout/Layout";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { FreshnessStamp } from "@/components/ui/FreshnessStamp";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { ALL_PLACES, SAMPLE_TIPS } from "@/data/sample";
import { TipCategory } from "@/types";
import { Link, createRoute } from "@tanstack/react-router";
import { ArrowUpDown, ChevronDown, Lightbulb, ThumbsUp } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Route as rootRoute } from "./__root";

// ─── Types ───────────────────────────────────────────────────────────────────

type SortMode = "recent" | "upvotes";

interface FilterTab {
  id: string;
  label: string;
  labelHindi: string;
  emoji: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const FILTER_TABS: FilterTab[] = [
  { id: "all", label: "All", labelHindi: "सभी", emoji: "✨" },
  { id: "recent", label: "Recent", labelHindi: "हाल के", emoji: "🕐" },
  { id: "verified", label: "Verified", labelHindi: "सत्यापित", emoji: "✅" },
  { id: TipCategory.food, label: "Food", labelHindi: "खाना", emoji: "🍛" },
  {
    id: TipCategory.temple,
    label: "Temple",
    labelHindi: "मंदिर",
    emoji: "🛕",
  },
  {
    id: TipCategory.transport,
    label: "Transport",
    labelHindi: "यातायात",
    emoji: "🛺",
  },
  {
    id: TipCategory.safety,
    label: "Safety",
    labelHindi: "सुरक्षा",
    emoji: "🛡️",
  },
  {
    id: TipCategory.hiddenGem,
    label: "Hidden Gems",
    labelHindi: "छुपे रत्न",
    emoji: "💎",
  },
  {
    id: TipCategory.general,
    label: "General",
    labelHindi: "सामान्य",
    emoji: "📌",
  },
];

// Avatar color palette based on author initial
const AVATAR_COLORS = [
  "bg-orange-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-violet-500",
  "bg-teal-500",
  "bg-sky-500",
  "bg-green-600",
  "bg-pink-500",
];

function getAvatarColor(name: string) {
  const idx = (name.charCodeAt(0) || 0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

// ─── TipCard ──────────────────────────────────────────────────────────────────

interface TipCardProps {
  tip: (typeof SAMPLE_TIPS)[0];
  isUpvoted: boolean;
  onUpvote: (id: string) => void;
}

function TipCard({ tip, isUpvoted, onUpvote }: TipCardProps) {
  const tipId = String(tip.id);
  const authorName = tip.authorName ?? "Local Contributor";
  const initial = authorName.charAt(0).toUpperCase();
  const avatarColor = getAvatarColor(authorName);
  const linkedPlace = ALL_PLACES.find((p) => p.id === tip.placeId);

  return (
    <article
      className="rounded-2xl border border-border bg-card p-4 shadow-xs flex flex-col gap-3"
      data-ocid={`tip-card-${tip.id}`}
    >
      {/* Header: author + freshness */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Avatar initial circle */}
          <span
            className={`shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-sm font-display font-bold ${avatarColor}`}
            aria-label={authorName}
          >
            {initial}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-sm font-medium text-black truncate">
                {authorName}
              </span>
              {tip.isVerified && <TrustBadge variant="verified" size="sm" />}
            </div>
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <CategoryChip category={tip.category} size="sm" />
            </div>
          </div>
        </div>
        <FreshnessStamp timestamp={tip.timestamp} className="shrink-0 mt-0.5" />
      </div>

      {/* Tip text */}
      <p className="text-sm text-black leading-relaxed">{tip.text}</p>

      {/* Footer: place tag + upvote */}
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-border">
        <div className="flex items-center gap-2 min-w-0">
          {linkedPlace ? (
            <Link
              to="/place/$id"
              params={{ id: String(tip.placeId) }}
              className="inline-flex items-center gap-1 text-xs text-primary font-medium hover:underline truncate max-w-[160px]"
              data-ocid={`tip-place-link-${tip.id}`}
            >
              <span>📍</span>
              <span className="truncate">{linkedPlace.name}</span>
            </Link>
          ) : (
            <span className="text-xs text-black">📍 Mathura–Vrindavan</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onUpvote(tipId)}
          aria-label={`Upvote tip by ${authorName}`}
          className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-smooth text-xs font-medium ${
            isUpvoted
              ? "bg-primary/10 text-primary border-primary/40"
              : "bg-card border-border text-black hover:text-primary hover:border-primary/30"
          }`}
          data-ocid={`upvote-tip-${tip.id}`}
        >
          <ThumbsUp className="h-3 w-3" />
          <span>{String(tip.upvotes + (isUpvoted ? 1n : 0n))}</span>
        </button>
      </div>
    </article>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

function TipsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [upvoted, setUpvoted] = useState<Set<string>>(new Set());
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filteredTips = useMemo(() => {
    let list = [...SAMPLE_TIPS];

    if (activeFilter === "verified") {
      list = list.filter((t) => t.isVerified);
    } else if (activeFilter === "recent") {
      // recent = last 24 hours
      const cutoff = BigInt(Date.now() - 24 * 3600 * 1000);
      list = list.filter((t) => t.timestamp >= cutoff);
    } else if (activeFilter !== "all") {
      list = list.filter((t) => t.category === activeFilter);
    }

    if (sortMode === "upvotes") {
      list = list.sort((a, b) => Number(b.upvotes - a.upvotes));
    } else {
      list = list.sort((a, b) => Number(b.timestamp - a.timestamp));
    }

    return list;
  }, [activeFilter, sortMode]);

  const handleUpvote = (tipId: string) => {
    setUpvoted((prev) => {
      const next = new Set(prev);
      if (next.has(tipId)) {
        next.delete(tipId);
        toast("Upvote removed");
      } else {
        next.add(tipId);
        toast.success("Upvoted! / वोट दिया 👍");
      }
      return next;
    });
  };

  const sortLabel = sortMode === "recent" ? "Recent first" : "Most upvoted";

  const header = (
    <div className="px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-display font-bold text-xl text-foreground leading-tight">
            Local Tips{" "}
            <span className="text-primary text-lg">· स्थानीय सुझाव</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Real on-ground advice from Mathura–Vrindavan locals
          </p>
        </div>
        {/* Sort control */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setShowSortMenu((v) => !v)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card text-xs font-medium text-foreground hover:border-primary/40 transition-smooth"
            data-ocid="tips-sort-toggle"
          >
            <ArrowUpDown className="h-3 w-3 text-muted-foreground" />
            <span>{sortLabel}</span>
            <ChevronDown
              className={`h-3 w-3 text-muted-foreground transition-smooth ${showSortMenu ? "rotate-180" : ""}`}
            />
          </button>
          {showSortMenu && (
            <div className="absolute right-0 top-full mt-1 z-50 bg-card border border-border rounded-xl shadow-lg overflow-hidden min-w-[160px]">
              {(["recent", "upvotes"] as SortMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setSortMode(mode);
                    setShowSortMenu(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-smooth ${
                    sortMode === mode
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-foreground hover:bg-muted/50"
                  }`}
                  data-ocid={`tips-sort-${mode}`}
                >
                  {mode === "recent" ? "Recent first" : "Most upvoted"}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Layout header={header}>
      {/* Filter tabs */}
      <div
        className="flex gap-2 overflow-x-auto px-4 py-3 border-b border-border"
        style={{ scrollbarWidth: "none" }}
      >
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveFilter(tab.id)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-smooth border ${
              activeFilter === tab.id
                ? "bg-primary text-primary-foreground border-primary shadow-xs"
                : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
            }`}
            data-ocid={`tips-filter-${tab.id}`}
          >
            <span>{tab.emoji}</span>
            <span>{tab.label}</span>
            <span
              className={`text-[10px] ${activeFilter === tab.id ? "opacity-80" : "opacity-50"}`}
            >
              / {tab.labelHindi}
            </span>
          </button>
        ))}
      </div>

      {/* Results summary */}
      <div className="px-4 pt-3 pb-1 flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          {filteredTips.length} {filteredTips.length === 1 ? "tip" : "tips"}{" "}
          found
        </p>
        {activeFilter !== "all" && (
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className="text-xs text-primary hover:underline"
          >
            Clear filter
          </button>
        )}
      </div>

      {/* Tips feed */}
      <div className="px-4 pb-4 flex flex-col gap-3">
        {filteredTips.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="tips-empty-state"
          >
            <span className="text-5xl mb-3">💡</span>
            <p className="font-display font-semibold text-foreground">
              No tips here yet
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Be the first to share a tip for this category!
            </p>
            <Link
              to="/contributor"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium transition-smooth hover:opacity-90"
            >
              <Lightbulb className="h-4 w-4" />
              Submit a Tip
            </Link>
          </div>
        ) : (
          filteredTips.map((tip) => (
            <TipCard
              key={String(tip.id)}
              tip={tip}
              isUpvoted={upvoted.has(String(tip.id))}
              onUpvote={handleUpvote}
            />
          ))
        )}
      </div>

      {/* Community banner */}
      {filteredTips.length > 0 && (
        <div className="mx-4 mb-4 rounded-2xl bg-primary/5 border border-primary/20 p-4 text-center">
          <p className="text-sm font-medium text-foreground">
            Know something locals should know?
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 mb-3">
            Share a tip • सुझाव दें
          </p>
          <Link
            to="/contributor"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium transition-smooth hover:opacity-90"
            data-ocid="tips-contribute-banner-cta"
          >
            <Lightbulb className="h-4 w-4" />
            Submit a Tip / सुझाव दें
          </Link>
        </div>
      )}

      {/* FAB: Submit a Tip */}
      <Link
        to="/contributor"
        className="fixed bottom-24 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-primary-foreground shadow-lg font-medium text-sm transition-smooth hover:opacity-90 hover:shadow-xl active:scale-95"
        aria-label="Submit a tip"
        data-ocid="tips-fab-submit"
      >
        <Lightbulb className="h-4 w-4" />
        <span>सुझाव दें</span>
      </Link>
    </Layout>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tips",
  component: TipsPage,
});
