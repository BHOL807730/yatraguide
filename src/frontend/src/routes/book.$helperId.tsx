import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SAMPLE_HELPERS } from "@/data/sample";
import { Link, createRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Share2,
  Star,
} from "lucide-react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Duration fee config ──────────────────────────────────────────────────────
const DURATIONS = [
  { id: "1hr", label: "1 Hour", labelH: "1 घंटा", fee: 200 },
  { id: "halfday", label: "Half Day", labelH: "आधा दिन", fee: 450 },
  { id: "temple", label: "Temple Only", labelH: "सिर्फ मंदिर", fee: 150 },
  { id: "market", label: "Market Walk", labelH: "बाजार भ्रमण", fee: 350 },
];

const PURPOSES = [
  { value: "temple", label: "Temple Visit / मंदिर दर्शन" },
  { value: "market", label: "Market Help / बाजार सहायता" },
  { value: "food", label: "Food Walk / खाने की यात्रा" },
  { value: "route", label: "Route Support / रास्ता सहायता" },
  { value: "family", label: "Family Support / परिवार सहायता" },
];

type BookingFormState = {
  date: string;
  time: string;
  purpose: string;
  duration: string;
  meetingPoint: string;
  specialRequests: string;
};

type BookingConfirmation = BookingFormState & {
  helperName: string;
  fee: number;
  bookingId: string;
};

// ─── Confirmation Screen ──────────────────────────────────────────────────────
function ConfirmationScreen({
  booking,
  onBack,
}: {
  booking: BookingConfirmation;
  onBack: () => void;
}) {
  const duration = DURATIONS.find((d) => d.id === booking.duration);
  const purpose = PURPOSES.find((p) => p.value === booking.purpose);

  return (
    <div className="flex flex-col items-center px-4 pt-8 pb-24 min-h-screen bg-background">
      {/* Success icon */}
      <div className="h-20 w-20 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mb-4">
        <CheckCircle2 className="h-10 w-10 text-green-600" />
      </div>

      <h2 className="font-display font-bold text-2xl text-foreground mb-1">
        Booking Confirmed!
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        बुकिंग की पुष्टि हो गई है ✅
      </p>

      {/* Booking summary card */}
      <div className="mb-5 rounded-2xl border border-border bg-card w-full p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs text-muted-foreground font-medium">
            Booking ID / बुकिंग ID
          </span>
          <span className="font-mono text-xs font-bold text-primary bg-primary/10 rounded-full px-2.5 py-1">
            {booking.bookingId}
          </span>
        </div>

        {/* Helper */}
        <div className="flex items-center gap-3 pb-4 border-b border-border mb-4">
          <div className="h-12 w-12 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-display font-bold text-lg shrink-0">
            {booking.helperName.charAt(0)}
          </div>
          <div>
            <p className="font-body font-semibold text-sm text-foreground">
              {booking.helperName}
            </p>
            <p className="text-xs text-muted-foreground">
              Your companion guide
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <Calendar className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">
                Date & Time / तारीख और समय
              </p>
              <p className="text-sm font-medium text-foreground">
                {booking.date} at {booking.time}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">
                Meeting Point / मिलने का स्थान
              </p>
              <p className="text-sm font-medium text-foreground">
                {booking.meetingPoint || "To be confirmed"}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">
                Purpose & Duration / उद्देश्य
              </p>
              <p className="text-sm font-medium text-foreground">
                {purpose?.label} · {duration?.label}
              </p>
            </div>
          </div>
        </div>

        {/* Fee */}
        <div className="mt-4 rounded-xl bg-primary/5 border border-primary/20 px-4 py-3 flex items-center justify-between">
          <span className="text-sm text-foreground font-medium">
            Total Fee / कुल शुल्क
          </span>
          <span className="font-display font-bold text-xl text-primary">
            ₹{booking.fee}
          </span>
        </div>
      </div>

      {/* Share button */}
      <Button
        variant="outline"
        className="w-full rounded-xl border-primary/30 text-primary hover:bg-primary/5 mb-3"
        data-ocid="share-confirmation"
      >
        <Share2 className="h-4 w-4 mr-2" />
        Share Confirmation / पुष्टि साझा करें
      </Button>

      <Button
        variant="ghost"
        onClick={onBack}
        className="w-full rounded-xl text-muted-foreground"
        data-ocid="back-to-home"
      >
        Back to Home / वापस जाएं
      </Button>
    </div>
  );
}

// ─── Booking Page ─────────────────────────────────────────────────────────────
function BookPage() {
  const { helperId } = Route.useParams();
  const helper = SAMPLE_HELPERS.find((h) => String(h.id) === helperId);

  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState<BookingFormState>({
    date: today,
    time: "09:00",
    purpose: "temple",
    duration: "1hr",
    meetingPoint: "",
    specialRequests: "",
  });
  const [confirmed, setConfirmed] = useState<BookingConfirmation | null>(null);

  const selectedDuration = DURATIONS.find((d) => d.id === form.duration)!;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!helper) return;
    setConfirmed({
      ...form,
      helperName: helper.name,
      fee: selectedDuration.fee,
      bookingId: `BK${Date.now().toString(36).toUpperCase().slice(-6)}`,
    });
  }

  if (confirmed) {
    return (
      <ConfirmationScreen
        booking={confirmed}
        onBack={() => setConfirmed(null)}
      />
    );
  }

  if (!helper) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-background">
        <p className="text-4xl mb-3">😕</p>
        <p className="font-body font-semibold text-foreground mb-1">
          Guide not found
        </p>
        <p className="text-sm text-muted-foreground mb-4">
          This helper profile could not be found.
        </p>
        <Link to="/assist">
          <Button variant="default" className="rounded-xl">
            Back to Assist Hub
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="max-w-screen-sm mx-auto px-4 py-3 flex items-center gap-3">
          <Link
            to="/assist"
            className="p-1.5 rounded-full hover:bg-muted transition-smooth"
            aria-label="Go back"
            data-ocid="back-button"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-bold text-base text-foreground leading-tight truncate">
              Book Companion / साथी बुक करें
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-screen-sm mx-auto w-full pb-8">
        {/* Helper profile summary */}
        <div className="mx-4 mt-4 rounded-2xl border border-border bg-card p-4 shadow-sm mb-5">
          <div className="flex items-start gap-3">
            <div className="h-14 w-14 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-display font-bold text-xl shrink-0">
              {helper.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap mb-1">
                <p className="font-body font-semibold text-sm text-foreground">
                  {helper.name}
                </p>
                {helper.isVerified && (
                  <TrustBadge variant="verified" size="sm" />
                )}
              </div>
              <div className="flex items-center gap-1 mb-1">
                <Star className="h-3.5 w-3.5 fill-yellow-400 stroke-yellow-400 shrink-0" />
                <span className="text-sm font-semibold text-foreground">
                  {helper.rating.toFixed(1)}
                </span>
                <span className="text-xs text-muted-foreground">
                  · {helper.area}
                </span>
              </div>
              <p className="text-xs text-muted-foreground truncate">
                {helper.languages.join(" · ")}
              </p>
            </div>
            <Badge
              variant="outline"
              className="shrink-0 text-xs border-primary/30 text-primary"
            >
              {helper.isPaid ? "Paid" : "Free"}
            </Badge>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {helper.services.slice(0, 4).map((s) => (
              <span
                key={s}
                className="text-xs bg-muted rounded-full px-2.5 py-1 text-foreground"
              >
                {s}
              </span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            🕐 {helper.availability}
          </p>
        </div>

        {/* Booking form */}
        <form onSubmit={handleSubmit} className="px-4 space-y-5">
          {/* Date + Time */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label
                htmlFor="date-input"
                className="text-sm font-medium text-foreground"
              >
                Date / तारीख
              </Label>
              <Input
                id="date-input"
                type="date"
                value={form.date}
                min={today}
                onChange={(e) =>
                  setForm((p) => ({ ...p, date: e.target.value }))
                }
                className="rounded-xl"
                required
                data-ocid="date-picker"
              />
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="time-input"
                className="text-sm font-medium text-foreground"
              >
                Time / समय
              </Label>
              <Input
                id="time-input"
                type="time"
                value={form.time}
                onChange={(e) =>
                  setForm((p) => ({ ...p, time: e.target.value }))
                }
                className="rounded-xl"
                required
                data-ocid="time-picker"
              />
            </div>
          </div>

          {/* Purpose */}
          <div className="space-y-1.5">
            <Label
              htmlFor="purpose-select"
              className="text-sm font-medium text-foreground"
            >
              Purpose / उद्देश्य
            </Label>
            <select
              id="purpose-select"
              value={form.purpose}
              onChange={(e) =>
                setForm((p) => ({ ...p, purpose: e.target.value }))
              }
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              data-ocid="purpose-select"
            >
              {PURPOSES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Duration / अवधि
            </Label>
            <div
              className="grid grid-cols-2 gap-2"
              data-ocid="duration-selector"
            >
              {DURATIONS.map((d) => {
                const isSelected = form.duration === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, duration: d.id }))}
                    aria-pressed={isSelected}
                    data-ocid={`duration-${d.id}`}
                    className={`rounded-xl border p-3 text-left transition-smooth ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    <p
                      className={`text-sm font-semibold ${isSelected ? "text-primary" : "text-foreground"}`}
                    >
                      {d.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{d.labelH}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fee card */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium text-foreground">
                Estimated Fee / अनुमानित शुल्क
              </p>
              <p className="font-display font-bold text-2xl text-primary">
                ₹{selectedDuration.fee}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              For {selectedDuration.label} · {selectedDuration.labelH}
            </p>
          </div>

          {/* Meeting point */}
          <div className="space-y-1.5">
            <Label
              htmlFor="meeting-point"
              className="text-sm font-medium text-foreground"
            >
              Meeting Point / मिलने का स्थान
            </Label>
            <Input
              id="meeting-point"
              type="text"
              value={form.meetingPoint}
              onChange={(e) =>
                setForm((p) => ({ ...p, meetingPoint: e.target.value }))
              }
              placeholder="e.g. Banke Bihari Temple main gate"
              className="rounded-xl"
              data-ocid="meeting-point-input"
            />
          </div>

          {/* Special requests */}
          <div className="space-y-1.5">
            <Label
              htmlFor="special-requests"
              className="text-sm font-medium text-foreground"
            >
              Special Requests / विशेष अनुरोध{" "}
              <span className="text-muted-foreground font-normal text-xs">
                (optional)
              </span>
            </Label>
            <Textarea
              id="special-requests"
              value={form.specialRequests}
              onChange={(e) =>
                setForm((p) => ({ ...p, specialRequests: e.target.value }))
              }
              placeholder="Elderly traveller, wheelchair needed, language preference..."
              rows={3}
              className="rounded-xl resize-none"
              data-ocid="special-requests-input"
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full rounded-xl h-12 text-base font-semibold"
            data-ocid="book-now-submit"
          >
            Book Now / अभी बुक करें
          </Button>

          <p className="text-center text-xs text-muted-foreground pb-2">
            🔒 Your booking is secure. Payment on meeting.
          </p>
        </form>
      </main>
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/book/$helperId",
  component: BookPage,
});
