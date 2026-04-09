import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ALL_PLACES } from "@/data/sample";
import type { SamplePlace } from "@/types";
import { createRoute } from "@tanstack/react-router";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  GripVertical,
  MapPin,
  Plus,
  Share2,
  Sparkles,
  StickyNote,
  Trash2,
  UserCheck,
  Users,
  Wand2,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Route as rootRoute } from "./__root";

// ─── Types ───────────────────────────────────────────────────────────────────

type TimeSlot = {
  id: string;
  label: string;
  labelHindi: string;
  timeRange: string;
  icon: string;
  color: string;
};

type ItineraryItem = {
  id: string;
  slotId: string;
  placeId: string;
  placeName: string;
  placeCategory: string;
  distance: string;
  note: string;
  hasGuide: boolean;
  hasVolunteer: boolean;
};

type DayTab = "today" | "tomorrow" | "custom";

// ─── Constants ───────────────────────────────────────────────────────────────

const TIME_SLOTS: TimeSlot[] = [
  {
    id: "morning",
    label: "Morning",
    labelHindi: "सुबह",
    timeRange: "6:00 – 10:00 AM",
    icon: "🌅",
    color: "bg-orange-50 border-orange-200",
  },
  {
    id: "late-morning",
    label: "Late Morning",
    labelHindi: "दोपहर से पहले",
    timeRange: "10:00 AM – 1:00 PM",
    icon: "☀️",
    color: "bg-yellow-50 border-yellow-200",
  },
  {
    id: "afternoon",
    label: "Afternoon",
    labelHindi: "दोपहर",
    timeRange: "1:00 – 4:00 PM",
    icon: "🌤️",
    color: "bg-sky-50 border-sky-200",
  },
  {
    id: "evening",
    label: "Evening",
    labelHindi: "शाम",
    timeRange: "4:00 – 7:00 PM",
    icon: "🌇",
    color: "bg-purple-50 border-purple-200",
  },
];

const CATEGORY_EMOJI: Record<string, string> = {
  temple: "🛕",
  sweets: "🍮",
  food: "🍛",
  hotel: "🏨",
};

const DEFAULT_ITEMS: ItineraryItem[] = [
  {
    id: "d1",
    slotId: "morning",
    placeId: "1",
    placeName: "Banke Bihari Temple",
    placeCategory: "temple",
    distance: "0.8 km from ISKCON",
    note: "Arrive by 7:30 AM — beat the crowd",
    hasGuide: false,
    hasVolunteer: false,
  },
  {
    id: "d2",
    slotId: "morning",
    placeId: "7",
    placeName: "Natraj Lassi & Peda",
    placeCategory: "sweets",
    distance: "Vrindavan bazaar lane",
    note: "Kesar Lassi after darshan",
    hasGuide: false,
    hasVolunteer: false,
  },
  {
    id: "d3",
    slotId: "late-morning",
    placeId: "2",
    placeName: "ISKCON Temple Vrindavan",
    placeCategory: "temple",
    distance: "12 km from Mathura Junction",
    note: "Visit Govindji complex",
    hasGuide: false,
    hasVolunteer: false,
  },
  {
    id: "d4",
    slotId: "afternoon",
    placeId: "9",
    placeName: "Govinda's Restaurant (ISKCON)",
    placeCategory: "food",
    distance: "Inside ISKCON complex",
    note: "Sattvic lunch thali",
    hasGuide: false,
    hasVolunteer: false,
  },
  {
    id: "d5",
    slotId: "evening",
    placeId: "3",
    placeName: "Dwarkadhish Temple",
    placeCategory: "temple",
    distance: "1.5 km from Mathura Junction",
    note: "Evening aarti at 8:30 PM",
    hasGuide: false,
    hasVolunteer: false,
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function PlacePickerModal({
  open,
  slotId,
  onClose,
  onAdd,
}: {
  open: boolean;
  slotId: string | null;
  onClose: () => void;
  onAdd: (place: SamplePlace, slotId: string) => void;
}) {
  const [search, setSearch] = useState("");
  const filtered = ALL_PLACES.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md rounded-2xl p-0 gap-0 overflow-hidden">
        <DialogHeader className="px-5 pt-5 pb-3">
          <DialogTitle className="font-display font-bold text-lg text-foreground">
            Add Place <span className="text-primary">/ स्थान जोड़ें</span>
          </DialogTitle>
        </DialogHeader>
        <div className="px-5 pb-3">
          <Input
            placeholder="Search places… / खोजें"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl"
            data-ocid="place-picker-search"
          />
        </div>
        <Separator />
        <ScrollArea className="h-[340px]">
          <div className="flex flex-col gap-1 p-3">
            {filtered.map((place) => (
              <button
                key={String(place.id)}
                type="button"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted transition-smooth text-left w-full"
                onClick={() => {
                  if (slotId) onAdd(place, slotId);
                  onClose();
                }}
                data-ocid={`pick-place-${place.id}`}
              >
                <span className="text-2xl shrink-0">
                  {CATEGORY_EMOJI[place.category] ?? "📍"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-body font-semibold text-sm text-foreground truncate">
                    {place.name}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <MapPin className="h-3 w-3 text-muted-foreground shrink-0" />
                    <span className="text-xs text-muted-foreground truncate">
                      {place.distance ?? place.bestTime}
                    </span>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="shrink-0 text-xs capitalize"
                >
                  {place.category}
                </Badge>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="py-10 text-center text-muted-foreground text-sm">
                No places found
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

function NoteEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  if (editing) {
    return (
      <input
        // biome-ignore lint/a11y/noAutofocus: note editor needs focus on mount
        autoFocus
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setEditing(false)}
        className="w-full text-xs text-muted-foreground bg-transparent border-b border-dashed border-border outline-none pb-0.5"
        placeholder="Add a note…"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-smooth"
    >
      <StickyNote className="h-3 w-3 shrink-0" />
      <span className="truncate">{value || "Add note…"}</span>
    </button>
  );
}

function ItineraryCard({
  item,
  onRemove,
  onNoteChange,
  onToggleGuide,
  onToggleVolunteer,
}: {
  item: ItineraryItem;
  onRemove: () => void;
  onNoteChange: (note: string) => void;
  onToggleGuide: () => void;
  onToggleVolunteer: () => void;
}) {
  return (
    <div
      className="flex items-start gap-2 rounded-xl border border-border bg-card p-3 shadow-sm"
      data-ocid={`itinerary-item-${item.id}`}
    >
      <div className="mt-0.5 text-muted-foreground/40 cursor-grab shrink-0">
        <GripVertical className="h-4 w-4" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base shrink-0">
            {CATEGORY_EMOJI[item.placeCategory] ?? "📍"}
          </span>
          <p className="font-body font-semibold text-sm text-foreground truncate">
            {item.placeName}
          </p>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <MapPin className="h-3 w-3 text-muted-foreground shrink-0" />
          <span className="text-xs text-muted-foreground truncate">
            {item.distance}
          </span>
        </div>
        <div className="mt-1.5">
          <NoteEditor value={item.note} onChange={onNoteChange} />
        </div>

        {/* Human support badges */}
        <div className="flex flex-wrap gap-1.5 mt-2">
          <button
            type="button"
            onClick={onToggleGuide}
            className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border transition-smooth ${
              item.hasGuide
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground hover:border-primary hover:text-primary"
            }`}
            data-ocid={`toggle-guide-${item.id}`}
          >
            <UserCheck className="h-3 w-3" />
            {item.hasGuide ? "Guide added" : "Add guide"}
          </button>
          <button
            type="button"
            onClick={onToggleVolunteer}
            className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border transition-smooth ${
              item.hasVolunteer
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground hover:border-primary hover:text-primary"
            }`}
            data-ocid={`toggle-volunteer-${item.id}`}
          >
            <Users className="h-3 w-3" />
            {item.hasVolunteer ? "Volunteer added" : "Add volunteer"}
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onRemove}
        className="p-1 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth shrink-0 mt-0.5"
        aria-label="Remove stop"
        data-ocid={`remove-stop-${item.id}`}
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

function TimeSlotBlock({
  slot,
  items,
  onAdd,
  onRemoveItem,
  onNoteChange,
  onToggleGuide,
  onToggleVolunteer,
}: {
  slot: TimeSlot;
  items: ItineraryItem[];
  onAdd: (slotId: string) => void;
  onRemoveItem: (id: string) => void;
  onNoteChange: (id: string, note: string) => void;
  onToggleGuide: (id: string) => void;
  onToggleVolunteer: (id: string) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`rounded-2xl border ${slot.color} overflow-hidden`}
      data-ocid={`slot-${slot.id}`}
    >
      {/* Slot header */}
      <button
        type="button"
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
        onClick={() => setCollapsed((c) => !c)}
        aria-expanded={!collapsed}
      >
        <span className="text-xl shrink-0">{slot.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-bold text-sm text-foreground">
              {slot.label}
            </span>
            <span className="text-xs text-muted-foreground font-body">
              / {slot.labelHindi}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{slot.timeRange}</p>
        </div>
        <Badge
          variant={items.length > 0 ? "default" : "secondary"}
          className="shrink-0 text-xs"
        >
          {items.length}
        </Badge>
        {collapsed ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
        ) : (
          <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
        )}
      </button>

      {!collapsed && (
        <div className="px-3 pb-3 flex flex-col gap-2">
          {items.map((item) => (
            <ItineraryCard
              key={item.id}
              item={item}
              onRemove={() => onRemoveItem(item.id)}
              onNoteChange={(note) => onNoteChange(item.id, note)}
              onToggleGuide={() => onToggleGuide(item.id)}
              onToggleVolunteer={() => onToggleVolunteer(item.id)}
            />
          ))}
          <button
            type="button"
            onClick={() => onAdd(slot.id)}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl border border-dashed border-primary/40 text-primary text-sm font-body hover:bg-primary/5 transition-smooth"
            data-ocid={`add-to-slot-${slot.id}`}
          >
            <Plus className="h-4 w-4" />
            Add to {slot.label}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

function PlannerPage() {
  const [items, setItems] = useState<ItineraryItem[]>(DEFAULT_ITEMS);
  const [activeDay, setActiveDay] = useState<DayTab>("today");
  const [customDate, setCustomDate] = useState("");
  const [showAutoSort, setShowAutoSort] = useState(true);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerSlot, setPickerSlot] = useState<string | null>(null);

  const totalStops = items.length;
  const guides = items.filter((i) => i.hasGuide).length;
  const volunteers = items.filter((i) => i.hasVolunteer).length;

  const openPicker = (slotId: string) => {
    setPickerSlot(slotId);
    setPickerOpen(true);
  };

  const handleAddPlace = (place: SamplePlace, slotId: string) => {
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        slotId,
        placeId: String(place.id),
        placeName: place.name,
        placeCategory: place.category,
        distance: place.distance ?? place.bestTime,
        note: "",
        hasGuide: false,
        hasVolunteer: false,
      },
    ]);
    toast.success(`${place.name} added to your plan`);
  };

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const updateNote = (id: string, note: string) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, note } : i)));

  const toggleGuide = (id: string) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, hasGuide: !i.hasGuide } : i)),
    );

  const toggleVolunteer = (id: string) =>
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, hasVolunteer: !i.hasVolunteer } : i,
      ),
    );

  const handleAutoSort = () => {
    // Sort: temples first (morning/evening), then food/sweets by slot order
    const order: Record<string, number> = {
      temple: 0,
      food: 1,
      sweets: 2,
      hotel: 3,
    };
    setItems((prev) => {
      const slotOrder = ["morning", "late-morning", "afternoon", "evening"];
      return [...prev].sort((a, b) => {
        const slotA = slotOrder.indexOf(a.slotId);
        const slotB = slotOrder.indexOf(b.slotId);
        if (slotA !== slotB) return slotA - slotB;
        return (order[a.placeCategory] ?? 9) - (order[b.placeCategory] ?? 9);
      });
    });
    setShowAutoSort(false);
    toast.success("Plan sorted by crowd & distance");
  };

  const buildTextItinerary = () => {
    const dayLabel =
      activeDay === "today"
        ? "Today"
        : activeDay === "tomorrow"
          ? "Tomorrow"
          : customDate || "Custom Day";
    const lines = [`My Mathura–Vrindavan Plan — ${dayLabel}`, ""];
    for (const slot of TIME_SLOTS) {
      const slotItems = items.filter((i) => i.slotId === slot.id);
      if (slotItems.length === 0) continue;
      lines.push(`${slot.icon} ${slot.label} (${slot.timeRange})`);
      for (const item of slotItems) {
        lines.push(
          `  • ${item.placeName}${item.note ? ` — ${item.note}` : ""}`,
        );
      }
      lines.push("");
    }
    lines.push("Planned with Local Travel Intelligence App");
    return lines.join("\n");
  };

  const handleExport = () => {
    navigator.clipboard
      .writeText(buildTextItinerary())
      .then(() =>
        toast.success(
          "Itinerary copied to clipboard! / क्लिपबोर्ड पर कॉपी हो गया",
        ),
      )
      .catch(() => toast.error("Could not copy — please try again"));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "My Mathura–Vrindavan Plan",
          text: buildTextItinerary(),
        })
        .catch(() => null);
    } else {
      handleExport();
    }
  };

  const dayLabel =
    activeDay === "today"
      ? new Date().toLocaleDateString("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "short",
        })
      : activeDay === "tomorrow"
        ? new Date(Date.now() + 86400000).toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "short",
          })
        : customDate || "Select date";

  const header = (
    <div className="px-4 py-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-xl text-foreground">
            My Planner{" "}
            <span className="text-primary text-base font-body font-normal">
              मेरी यात्रा
            </span>
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {dayLabel} · {totalStops} stops
            {guides > 0 && ` · ${guides} guide${guides > 1 ? "s" : ""}`}
            {volunteers > 0 &&
              ` · ${volunteers} volunteer${volunteers > 1 ? "s" : ""}`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="rounded-xl"
            data-ocid="export-itinerary"
          >
            <ClipboardCopy className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="rounded-xl"
            data-ocid="share-itinerary"
          >
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <Layout header={header}>
      {/* Day selector */}
      <div className="px-4 pt-4">
        <Tabs
          value={activeDay}
          onValueChange={(v) => setActiveDay(v as DayTab)}
        >
          <TabsList className="w-full rounded-xl" data-ocid="day-tabs">
            <TabsTrigger value="today" className="flex-1 text-xs">
              Today
            </TabsTrigger>
            <TabsTrigger value="tomorrow" className="flex-1 text-xs">
              Tomorrow
            </TabsTrigger>
            <TabsTrigger value="custom" className="flex-1 text-xs">
              <Calendar className="h-3.5 w-3.5 mr-1" />
              Custom
            </TabsTrigger>
          </TabsList>
        </Tabs>
        {activeDay === "custom" && (
          <div className="mt-2">
            <Input
              type="date"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              className="rounded-xl text-sm"
              data-ocid="custom-date-input"
            />
          </div>
        )}
      </div>

      {/* Auto-sort banner */}
      {showAutoSort && items.length > 2 && (
        <div className="mx-4 mt-4 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 flex items-center gap-3">
          <Wand2 className="h-5 w-5 text-primary shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-body font-semibold text-foreground">
              Sort by crowd &amp; distance?
            </p>
            <p className="text-xs text-muted-foreground">
              भीड़ और दूरी के अनुसार क्रम लगाएं
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              size="sm"
              onClick={handleAutoSort}
              className="rounded-xl text-xs h-8"
              data-ocid="apply-auto-sort"
            >
              <Sparkles className="h-3.5 w-3.5 mr-1" />
              Apply
            </Button>
            <button
              type="button"
              onClick={() => setShowAutoSort(false)}
              className="p-1 rounded-lg text-muted-foreground hover:bg-muted transition-smooth"
              aria-label="Dismiss sort suggestion"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Empty state */}
      {items.length === 0 && (
        <div
          className="mx-4 mt-6 rounded-2xl border border-dashed border-border bg-card p-8 text-center"
          data-ocid="planner-empty-state"
        >
          <div className="text-5xl mb-3">🗺️</div>
          <h2 className="font-display font-bold text-base text-foreground">
            Start planning your Mathura trip
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            अपनी यात्रा बनाएं — add temples, food &amp; sweets below
          </p>
          <Button
            className="mt-4 rounded-xl"
            onClick={() => openPicker("morning")}
            data-ocid="empty-state-add"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add your first stop
          </Button>
        </div>
      )}

      {/* Itinerary Blocks */}
      {items.length > 0 && (
        <section className="px-4 pt-4 flex flex-col gap-3">
          {TIME_SLOTS.map((slot) => (
            <TimeSlotBlock
              key={slot.id}
              slot={slot}
              items={items.filter((i) => i.slotId === slot.id)}
              onAdd={openPicker}
              onRemoveItem={removeItem}
              onNoteChange={updateNote}
              onToggleGuide={toggleGuide}
              onToggleVolunteer={toggleVolunteer}
            />
          ))}
        </section>
      )}

      {/* Add any stop CTA */}
      {items.length > 0 && (
        <div className="px-4 pt-3 pb-2">
          <Button
            variant="outline"
            className="w-full rounded-xl border-dashed border-primary/40 text-primary hover:bg-primary/5"
            onClick={() => openPicker("morning")}
            data-ocid="add-stop-global"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Stop / स्थान जोड़ें
          </Button>
        </div>
      )}

      {/* Trip summary stats */}
      {items.length > 0 && (
        <section className="px-4 pt-4 pb-2">
          <div className="rounded-2xl border border-border bg-card p-4">
            <h3 className="font-display font-bold text-sm text-foreground mb-3">
              Trip Summary / यात्रा सारांश
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  label: "Stops",
                  labelHindi: "पड़ाव",
                  value: totalStops,
                  icon: "📍",
                },
                {
                  label: "Guides",
                  labelHindi: "गाइड",
                  value: guides,
                  icon: "🧭",
                },
                {
                  label: "Volunteers",
                  labelHindi: "सेवक",
                  value: volunteers,
                  icon: "🤝",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center rounded-xl bg-muted/40 py-3 px-2"
                >
                  <span className="text-xl mb-1">{stat.icon}</span>
                  <span className="font-display font-bold text-lg text-primary">
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground text-center leading-tight">
                    {stat.label}
                    <br />
                    {stat.labelHindi}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-3">
              <Button
                className="flex-1 rounded-xl text-sm"
                onClick={handleExport}
                data-ocid="export-btn"
              >
                <ClipboardCopy className="h-4 w-4 mr-2" />
                Export Plan
              </Button>
              <Button
                variant="outline"
                className="flex-1 rounded-xl text-sm"
                onClick={handleShare}
                data-ocid="share-btn"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Place picker modal */}
      <PlacePickerModal
        open={pickerOpen}
        slotId={pickerSlot}
        onClose={() => {
          setPickerOpen(false);
          setPickerSlot(null);
        }}
        onAdd={handleAddPlace}
      />
    </Layout>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/planner",
  component: PlannerPage,
});
