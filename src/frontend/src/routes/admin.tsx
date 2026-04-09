import { Layout } from "@/components/layout/Layout";
import { FreshnessStamp } from "@/components/ui/FreshnessStamp";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  SAMPLE_ALERTS,
  SAMPLE_FARE_RULES,
  SAMPLE_HELPERS,
  SAMPLE_TEMPLES,
  SAMPLE_TIPS,
  TEMPLE_SCHEDULES,
} from "@/data/sample";
import { createRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart2,
  Bell,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Edit2,
  Flag,
  MessageSquare,
  Pencil,
  Plus,
  Shield,
  Trash2,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Route as rootRoute } from "./__root";

// ─── Types ───────────────────────────────────────────────────────────────────

type FareRow = {
  id: bigint;
  fromZone: string;
  toZone: string;
  minFare: bigint;
  maxFare: bigint;
  suggestedMode: string;
  lastUpdated: bigint;
};

type TempleEditState = Record<string, boolean>;

// ─── Access Guard ─────────────────────────────────────────────────────────────

function AccessGuard({ onUnlock }: { onUnlock: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
        <Shield className="h-8 w-8 text-destructive" />
      </div>
      <h2 className="font-display font-bold text-xl text-foreground mb-1">
        Admin Access Only
      </h2>
      <p className="text-primary font-body text-base mb-1">Admin पहुंच</p>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        This section is restricted to authorized administrators of Vraj Marg.
        Please log in with an admin account to proceed.
      </p>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <Button
          variant="default"
          className="rounded-xl"
          data-ocid="admin-login-btn"
        >
          Sign In as Admin
        </Button>
        <Button
          variant="outline"
          className="rounded-xl"
          onClick={onUnlock}
          data-ocid="admin-preview-btn"
        >
          👁️ Preview as Admin (Demo)
        </Button>
      </div>
    </div>
  );
}

// ─── Tab: Pending Tips ────────────────────────────────────────────────────────

function PendingTipsTab() {
  const [approved, setApproved] = useState<bigint[]>([]);
  const [rejected, setRejected] = useState<bigint[]>([]);
  const pending = SAMPLE_TIPS.filter(
    (t) =>
      !t.isVerified && !approved.includes(t.id) && !rejected.includes(t.id),
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-foreground">
          Pending Review / समीक्षा हेतु
        </p>
        <Badge variant="secondary" className="text-xs">
          {pending.length} pending
        </Badge>
      </div>
      {pending.length === 0 && (
        <div className="rounded-2xl border border-border bg-card p-6 text-center">
          <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
          <p className="text-sm font-body font-semibold text-foreground">
            All caught up!
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            No tips pending review.
          </p>
        </div>
      )}
      {pending.map((tip) => (
        <div
          key={String(tip.id)}
          className="rounded-2xl border border-border bg-card p-4"
          data-ocid={`admin-tip-${tip.id}`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <Badge variant="secondary" className="text-xs shrink-0">
              {tip.category}
            </Badge>
            <FreshnessStamp timestamp={tip.timestamp} />
          </div>
          <p className="text-sm text-foreground mb-2 line-clamp-3">
            {tip.text}
          </p>
          <p className="text-xs text-muted-foreground mb-3">
            — {tip.authorName ?? "Anonymous"}
          </p>
          <div className="flex gap-2">
            <Button
              variant="default"
              size="sm"
              className="flex-1 rounded-xl bg-green-600 hover:bg-green-700"
              onClick={() => {
                setApproved((prev) => [...prev, tip.id]);
                toast.success(`Tip from ${tip.authorName} approved!`);
              }}
              data-ocid={`approve-tip-${tip.id}`}
            >
              <CheckCircle className="h-4 w-4 mr-1.5" />
              Approve
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 rounded-xl border-red-200 text-red-600 hover:bg-red-50"
              onClick={() => {
                setRejected((prev) => [...prev, tip.id]);
                toast.error(`Tip from ${tip.authorName} rejected`);
              }}
              data-ocid={`reject-tip-${tip.id}`}
            >
              <XCircle className="h-4 w-4 mr-1.5" />
              Reject
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Tab: Helper Approval ─────────────────────────────────────────────────────

function HelperApprovalTab() {
  const [verified, setVerified] = useState<bigint[]>([]);
  const [rejected, setRejected] = useState<bigint[]>([]);
  const unverified = SAMPLE_HELPERS.filter(
    (h) =>
      !h.isVerified && !verified.includes(h.id) && !rejected.includes(h.id),
  );
  const alreadyVerified = SAMPLE_HELPERS.filter((h) => h.isVerified);

  return (
    <div className="flex flex-col gap-3">
      {unverified.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-foreground">
              Awaiting Approval
            </p>
            <Badge variant="secondary" className="text-xs">
              {unverified.length} pending
            </Badge>
          </div>
          {unverified.map((helper) => (
            <div
              key={String(helper.id)}
              className="rounded-2xl border border-orange-200 bg-orange-50/50 p-4"
              data-ocid={`admin-helper-unverified-${helper.id}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">
                  {helper.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body font-semibold text-sm text-foreground">
                    {helper.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {helper.area} · {helper.languages.join(", ")}
                  </p>
                </div>
                <Badge variant="outline" className="text-xs shrink-0">
                  {helper.isPaid ? "Paid" : "Volunteer"}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-1 mb-3">
                {helper.services.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] bg-muted rounded-full px-2 py-0.5 text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="default"
                  size="sm"
                  className="flex-1 rounded-xl bg-green-600 hover:bg-green-700"
                  onClick={() => {
                    setVerified((prev) => [...prev, helper.id]);
                    toast.success(`${helper.name} verified as helper!`);
                  }}
                  data-ocid={`verify-helper-${helper.id}`}
                >
                  <CheckCircle className="h-4 w-4 mr-1.5" />
                  Approve Helper
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-xl border-red-200 text-red-600 hover:bg-red-50"
                  onClick={() => {
                    setRejected((prev) => [...prev, helper.id]);
                    toast.error(`${helper.name} rejected`);
                  }}
                  data-ocid={`reject-helper-${helper.id}`}
                >
                  <XCircle className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </>
      )}

      <div className="flex items-center justify-between mt-2">
        <p className="text-xs font-semibold text-foreground">
          Verified Helpers / सत्यापित
        </p>
        <Badge variant="secondary" className="text-xs">
          {alreadyVerified.length + verified.length} verified
        </Badge>
      </div>
      {alreadyVerified.map((helper) => (
        <div
          key={String(helper.id)}
          className="rounded-2xl border border-border bg-card p-3"
          data-ocid={`admin-helper-${helper.id}`}
        >
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
              {helper.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <p className="font-body font-semibold text-sm text-foreground">
                  {helper.name}
                </p>
                <TrustBadge variant="verified" size="sm" />
              </div>
              <p className="text-xs text-muted-foreground truncate">
                {helper.area} · ⭐ {helper.rating}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Tab: Temple Schedules ────────────────────────────────────────────────────

function TempleSchedulesTab() {
  const [editing, setEditing] = useState<TempleEditState>({});

  const toggleEdit = (id: string) => {
    setEditing((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-semibold text-foreground">
        Temple Schedules / मंदिर समय-सारणी
      </p>
      {SAMPLE_TEMPLES.map((temple) => {
        const schedule = TEMPLE_SCHEDULES[String(temple.id)];
        const isEditing = editing[String(temple.id)];
        return (
          <div
            key={String(temple.id)}
            className="rounded-2xl border border-border bg-card overflow-hidden"
            data-ocid={`admin-temple-${temple.id}`}
          >
            <div className="flex items-center justify-between p-4">
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-sm text-foreground truncate">
                  {temple.name}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {schedule?.aartiTimes?.length ?? 0} aarti times ·{" "}
                  {schedule?.darshanTimes?.length ?? 0} darshan slots
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl ml-2 shrink-0"
                onClick={() => toggleEdit(String(temple.id))}
                data-ocid={`edit-temple-${temple.id}`}
              >
                {isEditing ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <Pencil className="h-4 w-4" />
                )}
                <span className="ml-1.5 text-xs">
                  {isEditing ? "Close" : "Edit"}
                </span>
              </Button>
            </div>

            {isEditing && schedule && (
              <div className="px-4 pb-4 border-t border-border pt-4 flex flex-col gap-3">
                <div>
                  <Label className="text-xs font-semibold mb-1.5 block">
                    Aarti Times / आरती समय
                  </Label>
                  <Textarea
                    defaultValue={schedule.aartiTimes.join("\n")}
                    className="rounded-xl resize-none text-xs"
                    rows={3}
                    data-ocid={`temple-aarti-input-${temple.id}`}
                  />
                </div>
                <div>
                  <Label className="text-xs font-semibold mb-1.5 block">
                    Darshan Times / दर्शन समय
                  </Label>
                  <Textarea
                    defaultValue={schedule.darshanTimes.join("\n")}
                    className="rounded-xl resize-none text-xs"
                    rows={2}
                    data-ocid={`temple-darshan-input-${temple.id}`}
                  />
                </div>
                <div>
                  <Label className="text-xs font-semibold mb-1.5 block">
                    Dress Code / वेशभूषा
                  </Label>
                  <Input
                    defaultValue={schedule.dresscode}
                    className="rounded-xl text-xs"
                    data-ocid={`temple-dress-input-${temple.id}`}
                  />
                </div>
                <Button
                  size="sm"
                  className="rounded-xl w-full"
                  onClick={() => {
                    toggleEdit(String(temple.id));
                    toast.success(`${temple.name} schedule updated!`);
                  }}
                  data-ocid={`save-temple-${temple.id}`}
                >
                  <Edit2 className="h-3.5 w-3.5 mr-1.5" />
                  Save Schedule / सहेजें
                </Button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Tab: Alerts Management ───────────────────────────────────────────────────

function AlertsTab() {
  const [showForm, setShowForm] = useState(false);
  const [deactivated, setDeactivated] = useState<bigint[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [newSeverity, setNewSeverity] = useState("");
  const [newType, setNewType] = useState("");

  const active = SAMPLE_ALERTS.filter(
    (a) => a.isActive && !deactivated.includes(a.id),
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-foreground">
          Active Alerts / सक्रिय सूचनाएं
        </p>
        <Button
          variant="default"
          size="sm"
          className="rounded-xl text-xs"
          onClick={() => setShowForm((v) => !v)}
          data-ocid="create-alert"
        >
          <Plus className="h-3.5 w-3.5 mr-1" />
          {showForm ? "Cancel" : "New Alert"}
        </Button>
      </div>

      {showForm && (
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 flex flex-col gap-3">
          <p className="text-xs font-semibold text-foreground">
            Publish New Alert / नई सूचना प्रकाशित करें
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs font-semibold mb-1 block">Type</Label>
              <Select value={newType} onValueChange={setNewType}>
                <SelectTrigger
                  className="rounded-xl"
                  data-ocid="new-alert-type"
                >
                  <SelectValue placeholder="Type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="crowd">🔴 Crowd</SelectItem>
                  <SelectItem value="closure">🚧 Closure</SelectItem>
                  <SelectItem value="timing">🕐 Timing</SelectItem>
                  <SelectItem value="weather">🌧️ Weather</SelectItem>
                  <SelectItem value="safety">🛡️ Safety</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-semibold mb-1 block">
                Severity
              </Label>
              <Select value={newSeverity} onValueChange={setNewSeverity}>
                <SelectTrigger
                  className="rounded-xl"
                  data-ocid="new-alert-severity"
                >
                  <SelectValue placeholder="Severity..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="info">ℹ️ Info</SelectItem>
                  <SelectItem value="warning">⚠️ Warning</SelectItem>
                  <SelectItem value="critical">🚨 Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label className="text-xs font-semibold mb-1 block">Message</Label>
            <Textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Alert message for travelers..."
              className="rounded-xl resize-none text-xs"
              rows={3}
              data-ocid="new-alert-message"
            />
          </div>
          <Button
            size="sm"
            className="rounded-xl w-full"
            onClick={() => {
              if (!newMessage.trim()) {
                toast.error("Please enter a message");
                return;
              }
              toast.success("Alert published! / सूचना प्रकाशित हुई");
              setShowForm(false);
              setNewMessage("");
            }}
            data-ocid="publish-alert"
          >
            <Bell className="h-4 w-4 mr-1.5" />
            Publish Alert / प्रकाशित करें
          </Button>
        </div>
      )}

      {active.map((alert) => (
        <div
          key={String(alert.id)}
          className="rounded-2xl border border-border bg-card p-4"
          data-ocid={`admin-alert-${alert.id}`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <Badge
                variant={
                  String(alert.severity) === "critical"
                    ? "destructive"
                    : "secondary"
                }
                className="text-xs"
              >
                {String(alert.severity).toUpperCase()}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {String(alert.alertType)}
              </Badge>
            </div>
            <FreshnessStamp timestamp={alert.timestamp} />
          </div>
          <p className="text-sm text-foreground mb-3 line-clamp-2">
            {alert.message}
          </p>
          <Button
            variant="outline"
            size="sm"
            className="w-full rounded-xl border-red-200 text-red-600 hover:bg-red-50"
            onClick={() => {
              setDeactivated((prev) => [...prev, alert.id]);
              toast.success("Alert deactivated");
            }}
            data-ocid={`deactivate-alert-${alert.id}`}
          >
            <XCircle className="h-4 w-4 mr-1.5" />
            Deactivate Alert
          </Button>
        </div>
      ))}
    </div>
  );
}

// ─── Tab: Fare Rules ──────────────────────────────────────────────────────────

function FareRulesTab() {
  const [fareRows, setFareRows] = useState<FareRow[]>(SAMPLE_FARE_RULES);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editMin, setEditMin] = useState("");
  const [editMax, setEditMax] = useState("");

  const startEdit = (row: FareRow) => {
    setEditingId(row.id);
    setEditMin(String(row.minFare));
    setEditMax(String(row.maxFare));
  };

  const saveEdit = (id: bigint) => {
    setFareRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              minFare: BigInt(editMin || "0"),
              maxFare: BigInt(editMax || "0"),
              lastUpdated: BigInt(Date.now()),
            }
          : r,
      ),
    );
    setEditingId(null);
    toast.success("Fare rule updated!");
  };

  const deleteRow = (id: bigint) => {
    setFareRows((prev) => prev.filter((r) => r.id !== id));
    toast.success("Fare rule removed");
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-foreground">
          Fare Rules / किराया नियम
        </p>
        <Badge variant="secondary" className="text-xs">
          {fareRows.length} routes
        </Badge>
      </div>
      {fareRows.map((row) => (
        <div
          key={String(row.id)}
          className="rounded-2xl border border-border bg-card p-3"
          data-ocid={`admin-fare-${row.id}`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-foreground">
                {row.fromZone}
              </p>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                → {row.toZone}
              </p>
            </div>
            <Badge variant="outline" className="text-[10px] shrink-0">
              {row.suggestedMode}
            </Badge>
          </div>

          {editingId === row.id ? (
            <div className="flex flex-col gap-2 mt-2">
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  value={editMin}
                  onChange={(e) => setEditMin(e.target.value)}
                  placeholder="Min ₹"
                  className="rounded-xl text-xs h-8"
                  data-ocid={`fare-min-input-${row.id}`}
                />
                <Input
                  type="number"
                  value={editMax}
                  onChange={(e) => setEditMax(e.target.value)}
                  placeholder="Max ₹"
                  className="rounded-xl text-xs h-8"
                  data-ocid={`fare-max-input-${row.id}`}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1 rounded-xl h-7 text-xs"
                  onClick={() => saveEdit(row.id)}
                  data-ocid={`save-fare-${row.id}`}
                >
                  Save
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-xl h-7 text-xs"
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs font-semibold text-primary">
                ₹{String(row.minFare)} – ₹{String(row.maxFare)}
              </span>
              <span className="flex-1" />
              <FreshnessStamp timestamp={row.lastUpdated} />
              <button
                type="button"
                onClick={() => startEdit(row)}
                className="p-1 rounded-lg hover:bg-muted transition-smooth"
                data-ocid={`edit-fare-${row.id}`}
                aria-label="Edit fare"
              >
                <Edit2 className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
              <button
                type="button"
                onClick={() => deleteRow(row.id)}
                className="p-1 rounded-lg hover:bg-red-50 transition-smooth"
                data-ocid={`delete-fare-${row.id}`}
                aria-label="Delete fare"
              >
                <Trash2 className="h-3.5 w-3.5 text-red-500" />
              </button>
            </div>
          )}
        </div>
      ))}
      <Button
        variant="outline"
        className="w-full rounded-xl border-dashed"
        onClick={() => toast.info("Add fare rule form coming soon")}
        data-ocid="add-fare-rule"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Fare Rule / नया किराया
      </Button>
    </div>
  );
}

// ─── Tab: Complaints ──────────────────────────────────────────────────────────

const MOCK_COMPLAINTS = [
  {
    id: 1,
    reporter: "Ramesh K.",
    target: "Auto driver near Vrindavan Bus Stand",
    targetType: "Transport",
    reason:
      "Overcharged ₹200 for a ₹30 route, refused to use meter, became aggressive when questioned.",
    status: "open",
    severity: "high",
    time: BigInt(Date.now() - 3600000),
  },
  {
    id: 2,
    reporter: "Sunita M.",
    target: "Chadha Sweets stall",
    targetType: "Place",
    reason:
      "Sold stale Pedas that were at least 3 days old. Packaging showed fresh date. Possible food safety issue.",
    status: "open",
    severity: "medium",
    time: BigInt(Date.now() - 7200000),
  },
  {
    id: 3,
    reporter: "Anil P.",
    target: "Unverified helper profile #5",
    targetType: "Helper",
    reason:
      "Person claiming to be a guide demanded ₹500 upfront, then disappeared without providing any service.",
    status: "escalated",
    severity: "high",
    time: BigInt(Date.now() - 14400000),
  },
];

function ComplaintsTab() {
  const [statuses, setStatuses] = useState<Record<number, string>>({});

  const getStatus = (id: number, defaultStatus: string) =>
    statuses[id] ?? defaultStatus;

  const severityColor = (severity: string) => {
    if (severity === "high") return "border-red-200 bg-red-50/50";
    if (severity === "medium") return "border-orange-200 bg-orange-50/50";
    return "border-border bg-card";
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-foreground">
          Complaints / शिकायतें
        </p>
        <Badge variant="destructive" className="text-xs">
          {
            MOCK_COMPLAINTS.filter(
              (c) => (statuses[c.id] ?? c.status) === "open",
            ).length
          }{" "}
          open
        </Badge>
      </div>
      {MOCK_COMPLAINTS.map((complaint) => {
        const status = getStatus(complaint.id, complaint.status);
        return (
          <div
            key={complaint.id}
            className={`rounded-2xl border p-4 ${severityColor(complaint.severity)}`}
            data-ocid={`admin-complaint-${complaint.id}`}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Flag className="h-3.5 w-3.5 text-red-500" />
                  <p className="text-xs font-semibold text-foreground">
                    {complaint.target}
                  </p>
                  <Badge variant="outline" className="text-[10px]">
                    {complaint.targetType}
                  </Badge>
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  Reported by: {complaint.reporter}
                </p>
              </div>
              <Badge
                variant={
                  status === "resolved"
                    ? "secondary"
                    : status === "escalated"
                      ? "destructive"
                      : "outline"
                }
                className="text-[10px] shrink-0"
              >
                {status.toUpperCase()}
              </Badge>
            </div>
            <p className="text-xs text-foreground/80 mb-3 line-clamp-2">
              {complaint.reason}
            </p>
            <div className="flex items-center justify-between">
              <FreshnessStamp timestamp={complaint.time} />
              {status === "open" && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl text-xs h-7 border-green-200 text-green-700 hover:bg-green-50"
                    onClick={() => {
                      setStatuses((prev) => ({
                        ...prev,
                        [complaint.id]: "resolved",
                      }));
                      toast.success("Complaint resolved");
                    }}
                    data-ocid={`resolve-complaint-${complaint.id}`}
                  >
                    <CheckCircle className="h-3.5 w-3.5 mr-1" />
                    Resolve
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl text-xs h-7 border-red-200 text-red-600 hover:bg-red-50"
                    onClick={() => {
                      setStatuses((prev) => ({
                        ...prev,
                        [complaint.id]: "escalated",
                      }));
                      toast.error("Complaint escalated to admin team");
                    }}
                    data-ocid={`escalate-complaint-${complaint.id}`}
                  >
                    <ChevronUp className="h-3.5 w-3.5 mr-1" />
                    Escalate
                  </Button>
                </div>
              )}
              {status === "resolved" && (
                <span className="text-xs text-green-600 font-semibold flex items-center gap-1">
                  <CheckCircle className="h-3.5 w-3.5" /> Resolved
                </span>
              )}
              {status === "escalated" && (
                <span className="text-xs text-red-600 font-semibold flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" /> Escalated
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Tab: Analytics ───────────────────────────────────────────────────────────

const TOP_SEARCHES = [
  { place: "Banke Bihari Temple", count: 2847 },
  { place: "ISKCON Vrindavan", count: 1923 },
  { place: "Dwarkadhish Temple", count: 1654 },
  { place: "Brijwasi Mithai", count: 1102 },
  { place: "Vishram Ghat", count: 987 },
];

function AnalyticsTab() {
  const stats = [
    {
      label: "Top Searched",
      labelH: "सर्वाधिक खोजा",
      value: "Banke Bihari",
      icon: TrendingUp,
      color: "text-primary",
      bg: "bg-primary/5",
    },
    {
      label: "Active Alerts",
      labelH: "सक्रिय सूचनाएं",
      value: String(SAMPLE_ALERTS.length),
      icon: Bell,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      label: "Helper Response",
      labelH: "सहायक प्रतिक्रिया",
      value: "87%",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Total Tips",
      labelH: "कुल सुझाव",
      value: String(SAMPLE_TIPS.length),
      icon: MessageSquare,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Crowd Reports",
      labelH: "भीड़ रिपोर्ट",
      value: "43",
      icon: AlertTriangle,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Helpers Active",
      labelH: "सक्रिय सहायक",
      value: String(SAMPLE_HELPERS.filter((h) => h.isVerified).length),
      icon: CheckCircle,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Stat cards grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`rounded-2xl border border-border ${stat.bg} p-4`}
            data-ocid={`analytics-stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
              <p className={`font-display font-bold text-2xl ${stat.color}`}>
                {stat.value}
              </p>
            </div>
            <p className="text-xs font-semibold text-foreground">
              {stat.label}
            </p>
            <p className="text-[10px] text-muted-foreground">{stat.labelH}</p>
          </div>
        ))}
      </div>

      {/* Top searched places */}
      <div className="rounded-2xl border border-border bg-card p-4">
        <p className="font-body font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
          <BarChart2 className="h-4 w-4 text-primary" />
          Top Searched Places / शीर्ष खोज
        </p>
        {TOP_SEARCHES.map((item, i) => {
          const maxCount = TOP_SEARCHES[0].count;
          const pct = Math.round((item.count / maxCount) * 100);
          return (
            <div
              key={item.place}
              className="flex items-center gap-3 py-2 border-b border-border last:border-0"
              data-ocid={`analytics-search-${i + 1}`}
            >
              <span className="text-xs font-bold text-muted-foreground w-4 shrink-0">
                {i + 1}.
              </span>
              <span className="text-sm text-foreground flex-1 min-w-0 truncate">
                {item.place}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <div className="h-1.5 w-16 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-smooth"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground w-10 text-right">
                  {item.count.toLocaleString()}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Helper performance */}
      <div className="rounded-2xl border border-border bg-card p-4">
        <p className="font-body font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          Helper Response Rate / प्रतिक्रिया दर
        </p>
        <div className="text-center py-2">
          <p className="font-display font-bold text-4xl text-primary">87%</p>
          <p className="text-xs text-muted-foreground mt-1">
            Average response rate this week
          </p>
          <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full w-[87%]" />
          </div>
        </div>
      </div>

      {/* Weekly trend */}
      <div className="rounded-2xl border border-border bg-card p-4">
        <p className="font-body font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          Peak Visitor Hours / व्यस्त समय
        </p>
        {[
          { time: "5–7 AM", label: "Morning Aarti", level: 90 },
          { time: "9–11 AM", label: "Morning Darshan", level: 75 },
          { time: "12–2 PM", label: "Midday (closed)", level: 20 },
          { time: "5–7 PM", label: "Evening Aarti", level: 95 },
          { time: "8–9 PM", label: "Evening Closing", level: 60 },
        ].map((row) => (
          <div
            key={row.time}
            className="flex items-center gap-3 py-1.5"
            data-ocid={`analytics-peak-${row.time}`}
          >
            <span className="text-[10px] text-muted-foreground w-14 shrink-0">
              {row.time}
            </span>
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${row.level > 80 ? "bg-red-500" : row.level > 50 ? "bg-primary" : "bg-muted-foreground/30"}`}
                style={{ width: `${row.level}%` }}
              />
            </div>
            <span className="text-[10px] text-foreground/70 w-28 shrink-0">
              {row.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────────────────────

function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false);

  const header = (
    <div className="px-4 py-3 flex items-center gap-2">
      <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
        <Shield className="h-5 w-5 text-primary" />
      </div>
      <div>
        <h1 className="font-display font-bold text-xl text-foreground">
          Admin Dashboard <span className="text-primary text-lg">/ प्रबंधन</span>
        </h1>
        <p className="text-xs text-muted-foreground">
          Vraj Marg · Content & Safety Control
        </p>
      </div>
    </div>
  );

  if (!isAdmin) {
    return (
      <Layout header={header}>
        <AccessGuard onUnlock={() => setIsAdmin(true)} />
      </Layout>
    );
  }

  return (
    <Layout header={header}>
      {/* Preview banner + stats */}
      <div className="px-4 pt-3 pb-0 flex items-center gap-2">
        <div className="flex-1 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2 flex items-center gap-2">
          <Shield className="h-4 w-4 text-primary shrink-0" />
          <span className="text-xs text-primary font-semibold">
            Admin Mode Active — Vraj Marg Dashboard
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsAdmin(false)}
          className="text-xs text-muted-foreground border border-border rounded-xl px-3 py-2 hover:bg-muted transition-smooth shrink-0"
          data-ocid="exit-admin-preview"
        >
          Exit
        </button>
      </div>

      {/* Quick stats row */}
      <div className="px-4 pt-3 grid grid-cols-3 gap-2 mb-4">
        {[
          {
            label: "Alerts",
            value: String(SAMPLE_ALERTS.length),
            emoji: "🚨",
            color: "text-red-600",
          },
          {
            label: "Helpers",
            value: String(SAMPLE_HELPERS.length),
            emoji: "🧭",
            color: "text-blue-600",
          },
          {
            label: "Tips",
            value: String(SAMPLE_TIPS.length),
            emoji: "💡",
            color: "text-green-600",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card p-3 text-center"
            data-ocid={`admin-stat-${stat.label.toLowerCase()}`}
          >
            <span className="text-xl">{stat.emoji}</span>
            <p className={`font-display font-bold text-xl mt-1 ${stat.color}`}>
              {stat.value}
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Main tab navigation */}
      <Tabs defaultValue="tips" className="px-4" data-ocid="admin-tabs">
        <div className="overflow-x-auto pb-1 -mx-4 px-4">
          <TabsList className="inline-flex w-auto min-w-full rounded-xl mb-4 gap-0.5 p-1">
            <TabsTrigger
              value="tips"
              className="text-xs px-3 rounded-lg whitespace-nowrap"
              data-ocid="admin-tab-tips"
            >
              💡 Tips
            </TabsTrigger>
            <TabsTrigger
              value="helpers"
              className="text-xs px-3 rounded-lg whitespace-nowrap"
              data-ocid="admin-tab-helpers"
            >
              🧭 Helpers
            </TabsTrigger>
            <TabsTrigger
              value="temples"
              className="text-xs px-3 rounded-lg whitespace-nowrap"
              data-ocid="admin-tab-temples"
            >
              🛕 Schedules
            </TabsTrigger>
            <TabsTrigger
              value="alerts"
              className="text-xs px-3 rounded-lg whitespace-nowrap"
              data-ocid="admin-tab-alerts"
            >
              🔔 Alerts
            </TabsTrigger>
            <TabsTrigger
              value="fare"
              className="text-xs px-3 rounded-lg whitespace-nowrap"
              data-ocid="admin-tab-fare"
            >
              🛺 Fares
            </TabsTrigger>
            <TabsTrigger
              value="complaints"
              className="text-xs px-3 rounded-lg whitespace-nowrap"
              data-ocid="admin-tab-complaints"
            >
              🚩 Reports
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="text-xs px-3 rounded-lg whitespace-nowrap"
              data-ocid="admin-tab-analytics"
            >
              📊 Analytics
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="tips" className="mt-0">
          <PendingTipsTab />
        </TabsContent>
        <TabsContent value="helpers" className="mt-0">
          <HelperApprovalTab />
        </TabsContent>
        <TabsContent value="temples" className="mt-0">
          <TempleSchedulesTab />
        </TabsContent>
        <TabsContent value="alerts" className="mt-0">
          <AlertsTab />
        </TabsContent>
        <TabsContent value="fare" className="mt-0">
          <FareRulesTab />
        </TabsContent>
        <TabsContent value="complaints" className="mt-0">
          <ComplaintsTab />
        </TabsContent>
        <TabsContent value="analytics" className="mt-0">
          <AnalyticsTab />
        </TabsContent>
      </Tabs>

      <div className="h-8" />
    </Layout>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});
