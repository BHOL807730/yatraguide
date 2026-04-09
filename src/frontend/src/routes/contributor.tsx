import { Layout } from "@/components/layout/Layout";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { TipCategory } from "@/types";
import { createRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  LogIn,
  MapPin,
  MessageSquarePlus,
  Navigation2,
  Star,
  ThumbsUp,
  TrendingUp,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Route as rootRoute } from "./__root";

// ─── Types ──────────────────────────────────────────────────────────────────

type SubmitState = Record<string, boolean>;

// ─── Helper: form submit handler factory ─────────────────────────────────────

function makeSubmitHandler(
  key: string,
  setSubmitted: React.Dispatch<React.SetStateAction<SubmitState>>,
  message: string,
  validate?: () => boolean,
) {
  return () => {
    if (validate && !validate()) return;
    setSubmitted((prev) => ({ ...prev, [key]: true }));
    toast.success(message);
    setTimeout(() => setSubmitted((prev) => ({ ...prev, [key]: false })), 4000);
  };
}

// ─── Login CTA ───────────────────────────────────────────────────────────────

function LoginCTA() {
  return (
    <div className="mx-4 mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
        <User className="h-6 w-6 text-primary" />
      </div>
      <h2 className="font-display font-bold text-lg text-foreground mb-1">
        Join as a Contributor
      </h2>
      <p className="text-xs text-muted-foreground mb-1">योगदानकर्ता बनें</p>
      <p className="text-sm text-muted-foreground mb-4 mt-2">
        Share local tips, update fares, and help thousands of pilgrims navigate
        Mathura-Vrindavan safely.
      </p>
      <div className="flex flex-col gap-2 mb-4">
        {[
          "📍 Add hyper-local tips",
          "🛺 Update real fare data",
          "🏅 Earn Verified Contributor badge",
          "⭐ Build your trust score",
        ].map((benefit) => (
          <div
            key={benefit}
            className="text-sm text-foreground/80 flex items-center gap-2 justify-center"
          >
            <span>{benefit}</span>
          </div>
        ))}
      </div>
      <Button className="w-full rounded-xl" data-ocid="contributor-login-cta">
        <LogIn className="h-4 w-4 mr-2" />
        Sign In to Contribute / लॉगिन करें
      </Button>
    </div>
  );
}

// ─── Contributor Stats Bar ────────────────────────────────────────────────────

function ContributorStats({
  isLoggedIn,
}: {
  isLoggedIn: boolean;
}) {
  const stats = isLoggedIn
    ? [
        {
          label: "Tips Submitted",
          labelH: "सुझाव",
          value: "7",
          icon: MessageSquarePlus,
        },
        { label: "Tip Upvotes", labelH: "वोट", value: "183", icon: ThumbsUp },
        { label: "Helpful Rating", labelH: "रेटिंग", value: "4.7", icon: Star },
      ]
    : [
        {
          label: "Tips Submitted",
          labelH: "सुझाव",
          value: "—",
          icon: MessageSquarePlus,
        },
        { label: "Tip Upvotes", labelH: "वोट", value: "—", icon: ThumbsUp },
        { label: "Helpful Rating", labelH: "रेटिंग", value: "—", icon: Star },
      ];

  return (
    <div className="mx-4 mt-6 rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="h-4 w-4 text-primary" />
        <p className="font-display font-semibold text-sm text-foreground">
          Your Contribution Stats / आपका योगदान
        </p>
        {isLoggedIn && <TrustBadge variant="verified" size="sm" />}
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1">
            <stat.icon className="h-4 w-4 text-primary/60" />
            <p className="font-display font-bold text-xl text-primary">
              {stat.value}
            </p>
            <p className="text-[10px] text-muted-foreground leading-tight">
              {stat.label}
            </p>
            <p className="text-[10px] text-muted-foreground/70">
              {stat.labelH}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Success Banner ───────────────────────────────────────────────────────────

function SuccessBanner({ message }: { message: string }) {
  return (
    <div className="rounded-2xl bg-green-50 border border-green-200 p-4 flex items-start gap-3">
      <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
      <div>
        <p className="font-body font-semibold text-sm text-green-800">
          Submitted for review!
        </p>
        <p className="text-xs text-green-700 mt-0.5">{message}</p>
      </div>
    </div>
  );
}

// ─── Tab: Add Local Tip ───────────────────────────────────────────────────────

function TipForm() {
  const [tipText, setTipText] = useState("");
  const [tipCategory, setTipCategory] = useState("");
  const [placeRef, setPlaceRef] = useState("");
  const [submitted, setSubmitted] = useState<SubmitState>({});

  const handleSubmit = makeSubmitHandler(
    "tip",
    setSubmitted,
    "Our local verifier will review your tip within 24 hours. / आपका सुझाव 24 घंटे में जांचा जाएगा।",
    () => {
      if (!tipText.trim()) {
        toast.error("Please write your tip first / पहले सुझाव लिखें");
        return false;
      }
      return true;
    },
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl bg-muted/40 border border-border p-3">
        <p className="text-xs text-muted-foreground">
          💡 Share a practical tip about a temple, route, food spot, or hidden
          gem. Tips go live after verification.
        </p>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Place / स्थान (optional)
        </Label>
        <Select value={placeRef} onValueChange={setPlaceRef}>
          <SelectTrigger className="rounded-xl" data-ocid="contrib-tip-place">
            <SelectValue placeholder="Select a place..." />
          </SelectTrigger>
          <SelectContent>
            {[
              "Banke Bihari Temple",
              "ISKCON Temple Vrindavan",
              "Dwarkadhish Temple",
              "Brijwasi Mithai",
              "Govinda's Restaurant",
              "Natraj Lassi",
              "Vishram Ghat",
              "General – Mathura/Vrindavan",
            ].map((p) => (
              <SelectItem key={p} value={p}>
                {p}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Category / श्रेणी
        </Label>
        <Select value={tipCategory} onValueChange={setTipCategory}>
          <SelectTrigger
            className="rounded-xl"
            data-ocid="contrib-tip-category"
          >
            <SelectValue placeholder="Select category..." />
          </SelectTrigger>
          <SelectContent>
            {Object.values(TipCategory).map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Your Tip / सुझाव *
        </Label>
        <Textarea
          value={tipText}
          onChange={(e) => setTipText(e.target.value)}
          placeholder="Share a practical tip about a temple, route, food, or hidden spot..."
          className="rounded-xl resize-none"
          rows={5}
          maxLength={500}
          data-ocid="contrib-tip-text"
        />
        <p className="text-xs text-muted-foreground mt-1">
          {tipText.length}/500 characters
        </p>
      </div>
      {submitted.tip ? (
        <SuccessBanner message="Our local verifier will review your tip within 24 hours." />
      ) : (
        <Button
          variant="default"
          className="rounded-xl"
          onClick={handleSubmit}
          data-ocid="submit-tip"
        >
          <MessageSquarePlus className="h-4 w-4 mr-2" />
          Submit Tip / सुझाव सबमिट करें
        </Button>
      )}
    </div>
  );
}

// ─── Tab: Suggest Fare Update ─────────────────────────────────────────────────

function FareForm() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [mode, setMode] = useState("");
  const [minFare, setMinFare] = useState("");
  const [maxFare, setMaxFare] = useState("");
  const [reasoning, setReasoning] = useState("");
  const [submitted, setSubmitted] = useState<SubmitState>({});

  const handleSubmit = makeSubmitHandler(
    "fare",
    setSubmitted,
    "Fare update submitted for admin review. / किराया अपडेट समीक्षा के लिए भेजा गया।",
    () => {
      if (!from.trim() || !to.trim()) {
        toast.error("From and To locations are required");
        return false;
      }
      return true;
    },
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl bg-muted/40 border border-border p-3">
        <p className="text-xs text-muted-foreground">
          🛺 Help travelers pay fair prices. Share the actual fare you paid
          recently for any route.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs font-semibold text-foreground mb-1.5 block">
            From Zone / से
          </Label>
          <Input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="Mathura Junction"
            className="rounded-xl"
            data-ocid="contrib-fare-from"
          />
        </div>
        <div>
          <Label className="text-xs font-semibold text-foreground mb-1.5 block">
            To Zone / तक
          </Label>
          <Input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="Vrindavan"
            className="rounded-xl"
            data-ocid="contrib-fare-to"
          />
        </div>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Transport Mode / वाहन
        </Label>
        <Select value={mode} onValueChange={setMode}>
          <SelectTrigger className="rounded-xl" data-ocid="contrib-fare-mode">
            <SelectValue placeholder="Select mode..." />
          </SelectTrigger>
          <SelectContent>
            {["E-Rickshaw", "Auto", "Tempo/Vikram", "Car", "Walk", "Train"].map(
              (m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ),
            )}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs font-semibold text-foreground mb-1.5 block">
            Min Fare ₹ / न्यूनतम
          </Label>
          <Input
            type="number"
            value={minFare}
            onChange={(e) => setMinFare(e.target.value)}
            placeholder="20"
            className="rounded-xl"
            data-ocid="contrib-fare-min"
          />
        </div>
        <div>
          <Label className="text-xs font-semibold text-foreground mb-1.5 block">
            Max Fare ₹ / अधिकतम
          </Label>
          <Input
            type="number"
            value={maxFare}
            onChange={(e) => setMaxFare(e.target.value)}
            placeholder="50"
            className="rounded-xl"
            data-ocid="contrib-fare-max"
          />
        </div>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Reasoning / कारण (optional)
        </Label>
        <Textarea
          value={reasoning}
          onChange={(e) => setReasoning(e.target.value)}
          placeholder="E.g. Walking is faster due to barricading near toll booth..."
          className="rounded-xl resize-none"
          rows={3}
          data-ocid="contrib-fare-reasoning"
        />
      </div>
      {submitted.fare ? (
        <SuccessBanner message="Fare update submitted for admin review." />
      ) : (
        <Button
          variant="default"
          className="rounded-xl"
          onClick={handleSubmit}
          data-ocid="submit-fare"
        >
          <Navigation2 className="h-4 w-4 mr-2" />
          Submit Fare Update / किराया अपडेट करें
        </Button>
      )}
    </div>
  );
}

// ─── Tab: Report Crowd/Closure ────────────────────────────────────────────────

function CrowdForm() {
  const [location, setLocation] = useState("");
  const [reportType, setReportType] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState<SubmitState>({});

  const handleSubmit = makeSubmitHandler(
    "crowd",
    setSubmitted,
    "Report submitted. Our team will verify and publish the alert. / रिपोर्ट भेजी गई।",
    () => {
      if (!location.trim()) {
        toast.error("Please enter the location / स्थान डालें");
        return false;
      }
      return true;
    },
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl bg-muted/40 border border-border p-3">
        <p className="text-xs text-muted-foreground">
          ⚠️ Report live crowd situations, road closures, or timing changes for
          the benefit of other pilgrims.
        </p>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Location / स्थान *
        </Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Banke Bihari Temple, Mathura Highway"
            className="rounded-xl pl-9"
            data-ocid="contrib-crowd-location"
          />
        </div>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Report Type / प्रकार
        </Label>
        <Select value={reportType} onValueChange={setReportType}>
          <SelectTrigger className="rounded-xl" data-ocid="contrib-crowd-type">
            <SelectValue placeholder="Select type..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="high-crowd">
              🔴 High Crowd Alert / भारी भीड़
            </SelectItem>
            <SelectItem value="road-closed">
              🚧 Road/Gate Closed / रास्ता बंद
            </SelectItem>
            <SelectItem value="timing-change">
              🕐 Timing Change / समय बदलाव
            </SelectItem>
            <SelectItem value="weather">
              🌧️ Weather Caution / मौसम चेतावनी
            </SelectItem>
            <SelectItem value="safety">
              🛡️ Safety Advisory / सुरक्षा सलाह
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Details / विवरण
        </Label>
        <Textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Describe the situation in detail so travelers can plan accordingly..."
          className="rounded-xl resize-none"
          rows={4}
          data-ocid="contrib-crowd-details"
        />
      </div>
      {submitted.crowd ? (
        <SuccessBanner message="Report submitted. Our team will verify and publish the alert." />
      ) : (
        <Button
          variant="default"
          className="rounded-xl"
          onClick={handleSubmit}
          data-ocid="submit-crowd-report"
        >
          <AlertTriangle className="h-4 w-4 mr-2" />
          Submit Report / रिपोर्ट भेजें
        </Button>
      )}
    </div>
  );
}

// ─── Tab: Set Availability ────────────────────────────────────────────────────

function AvailabilityForm() {
  const [chatAvailable, setChatAvailable] = useState(false);
  const [fromTime, setFromTime] = useState("07:00");
  const [toTime, setToTime] = useState("20:00");
  const [languages, setLanguages] = useState("");
  const [areas, setAreas] = useState("");
  const [submitted, setSubmitted] = useState<SubmitState>({});

  const handleSubmit = makeSubmitHandler(
    "avail",
    setSubmitted,
    "Availability updated! Travelers can now see and contact you. / उपलब्धता अपडेट की गई।",
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl bg-muted/40 border border-border p-3">
        <p className="text-xs text-muted-foreground">
          🤝 Set your availability to help travelers. When available, pilgrims
          can reach out to you for guidance.
        </p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Available for Chat / चैट उपलब्धता
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Toggle to accept messages from travelers
            </p>
          </div>
          <Switch
            checked={chatAvailable}
            onCheckedChange={setChatAvailable}
            data-ocid="contrib-chat-toggle"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs font-semibold text-foreground mb-1.5 block">
            <Clock className="inline h-3.5 w-3.5 mr-1" />
            From Time / से
          </Label>
          <Input
            type="time"
            value={fromTime}
            onChange={(e) => setFromTime(e.target.value)}
            className="rounded-xl"
            data-ocid="contrib-avail-from"
          />
        </div>
        <div>
          <Label className="text-xs font-semibold text-foreground mb-1.5 block">
            <Clock className="inline h-3.5 w-3.5 mr-1" />
            To Time / तक
          </Label>
          <Input
            type="time"
            value={toTime}
            onChange={(e) => setToTime(e.target.value)}
            className="rounded-xl"
            data-ocid="contrib-avail-to"
          />
        </div>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Languages / भाषाएँ
        </Label>
        <Input
          value={languages}
          onChange={(e) => setLanguages(e.target.value)}
          placeholder="Hindi, English, Bengali..."
          className="rounded-xl"
          data-ocid="contrib-languages"
        />
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Area Coverage / क्षेत्र
        </Label>
        <Input
          value={areas}
          onChange={(e) => setAreas(e.target.value)}
          placeholder="Vrindavan, Mathura, Govardhan..."
          className="rounded-xl"
          data-ocid="contrib-areas"
        />
      </div>
      {submitted.avail ? (
        <SuccessBanner message="Availability updated! Travelers can now see and contact you." />
      ) : (
        <Button
          variant="default"
          className="rounded-xl"
          onClick={handleSubmit}
          data-ocid="submit-availability"
        >
          <CheckCircle2 className="h-4 w-4 mr-2" />
          Update Availability / उपलब्धता अपडेट करें
        </Button>
      )}
    </div>
  );
}

// ─── Tab: Mark Darshan ────────────────────────────────────────────────────────

function DarshanForm() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [destination, setDestination] = useState("");
  const [purpose, setPurpose] = useState("");
  const [accepting, setAccepting] = useState(true);
  const [submitted, setSubmitted] = useState<SubmitState>({});

  const handleSubmit = makeSubmitHandler(
    "darshan",
    setSubmitted,
    "Your darshan plan is live! Travelers can now request to join you. / आपकी दर्शन योजना प्रकाशित हुई।",
    () => {
      if (!destination.trim() || !date) {
        toast.error("Please fill destination and date / गंतव्य और तारीख डालें");
        return false;
      }
      return true;
    },
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl bg-muted/40 border border-border p-3">
        <p className="text-xs text-muted-foreground">
          🛕 Going for darshan? Let fellow pilgrims join you as companions —
          safe group travel for all.
        </p>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Destination / गंतव्य *
        </Label>
        <Select value={destination} onValueChange={setDestination}>
          <SelectTrigger
            className="rounded-xl"
            data-ocid="contrib-darshan-dest"
          >
            <SelectValue placeholder="Select temple / destination..." />
          </SelectTrigger>
          <SelectContent>
            {[
              "Banke Bihari Temple, Vrindavan",
              "ISKCON Temple, Vrindavan",
              "Dwarkadhish Temple, Mathura",
              "Prem Mandir, Vrindavan",
              "Vishram Ghat, Mathura",
              "Govardhan Parikrama",
              "Nandgaon",
              "Barsana",
            ].map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs font-semibold text-foreground mb-1.5 block">
            <Calendar className="inline h-3.5 w-3.5 mr-1" />
            Date / तारीख *
          </Label>
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl"
            data-ocid="contrib-darshan-date"
          />
        </div>
        <div>
          <Label className="text-xs font-semibold text-foreground mb-1.5 block">
            <Clock className="inline h-3.5 w-3.5 mr-1" />
            Time / समय
          </Label>
          <Input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="rounded-xl"
            data-ocid="contrib-darshan-time"
          />
        </div>
      </div>
      <div>
        <Label className="text-xs font-semibold text-foreground mb-1.5 block">
          Purpose / उद्देश्य
        </Label>
        <Select value={purpose} onValueChange={setPurpose}>
          <SelectTrigger
            className="rounded-xl"
            data-ocid="contrib-darshan-purpose"
          >
            <SelectValue placeholder="Select purpose..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="darshan">🛕 Darshan / दर्शन</SelectItem>
            <SelectItem value="market">🛍️ Market Visit / बाज़ार</SelectItem>
            <SelectItem value="yatra">🚶 Parikrama / यात्रा</SelectItem>
            <SelectItem value="aarti">🪔 Aarti Attendance / आरती</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Accepting Companions / साथी स्वीकार करें
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Allow other pilgrims to join your trip
            </p>
          </div>
          <Switch
            checked={accepting}
            onCheckedChange={setAccepting}
            data-ocid="contrib-accepting-companions"
          />
        </div>
      </div>
      {submitted.darshan ? (
        <SuccessBanner message="Your darshan plan is live! Travelers can now request to join you." />
      ) : (
        <Button
          variant="default"
          className="rounded-xl"
          onClick={handleSubmit}
          data-ocid="submit-darshan"
        >
          <Calendar className="h-4 w-4 mr-2" />
          Mark Darshan Plan / दर्शन योजना दर्ज करें
        </Button>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

function ContributorPage() {
  // Demo: simulate login state toggle
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const header = (
    <div className="px-4 py-3">
      <div className="flex items-center gap-2 mb-0.5">
        <h1 className="font-display font-bold text-xl text-foreground">
          Contribute <span className="text-primary text-lg">/ योगदान करें</span>
        </h1>
        {isLoggedIn && <TrustBadge variant="verified" size="sm" />}
      </div>
      <p className="text-xs text-muted-foreground">
        Share local knowledge · Help pilgrims · स्थानीय ज्ञान साझा करें
      </p>
    </div>
  );

  return (
    <Layout header={header}>
      {/* Demo toggle */}
      <div className="px-4 pt-3 pb-0">
        <button
          type="button"
          onClick={() => setIsLoggedIn((v) => !v)}
          className="flex items-center gap-2 text-xs text-primary border border-primary/30 rounded-xl px-3 py-1.5 bg-primary/5 hover:bg-primary/10 transition-smooth"
          data-ocid="contributor-demo-toggle"
        >
          <User className="h-3.5 w-3.5" />
          {isLoggedIn ? "✓ Logged In (Demo)" : "Preview as Contributor (Demo)"}
        </button>
      </div>

      {!isLoggedIn ? (
        <>
          <LoginCTA />
          <ContributorStats isLoggedIn={false} />
        </>
      ) : (
        <>
          <ContributorStats isLoggedIn={true} />

          <div className="px-4 mt-5">
            <Tabs defaultValue="tip" data-ocid="contributor-tabs">
              <TabsList className="w-full rounded-xl mb-4 h-auto flex-wrap gap-1 p-1">
                <TabsTrigger
                  value="tip"
                  className="flex-1 text-xs rounded-lg py-2"
                  data-ocid="contrib-tab-tip"
                >
                  💡 Tip
                </TabsTrigger>
                <TabsTrigger
                  value="fare"
                  className="flex-1 text-xs rounded-lg py-2"
                  data-ocid="contrib-tab-fare"
                >
                  🛺 Fare
                </TabsTrigger>
                <TabsTrigger
                  value="crowd"
                  className="flex-1 text-xs rounded-lg py-2"
                  data-ocid="contrib-tab-crowd"
                >
                  ⚠️ Report
                </TabsTrigger>
                <TabsTrigger
                  value="avail"
                  className="flex-1 text-xs rounded-lg py-2"
                  data-ocid="contrib-tab-avail"
                >
                  🕐 Available
                </TabsTrigger>
                <TabsTrigger
                  value="darshan"
                  className="flex-1 text-xs rounded-lg py-2"
                  data-ocid="contrib-tab-darshan"
                >
                  🛕 Darshan
                </TabsTrigger>
              </TabsList>

              <TabsContent value="tip" className="mt-0">
                <TipForm />
              </TabsContent>
              <TabsContent value="fare" className="mt-0">
                <FareForm />
              </TabsContent>
              <TabsContent value="crowd" className="mt-0">
                <CrowdForm />
              </TabsContent>
              <TabsContent value="avail" className="mt-0">
                <AvailabilityForm />
              </TabsContent>
              <TabsContent value="darshan" className="mt-0">
                <DarshanForm />
              </TabsContent>
            </Tabs>
          </div>
        </>
      )}

      {/* Bottom spacer */}
      <div className="h-8" />
    </Layout>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contributor",
  component: ContributorPage,
});
