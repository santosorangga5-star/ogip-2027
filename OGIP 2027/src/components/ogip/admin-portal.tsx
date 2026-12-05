"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  Download,
  ExternalLink,
  LoaderCircle,
  Plus,
  Trash2,
} from "lucide-react";
import { StatusBadge } from "@/components/ogip/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DOCUMENT_TYPES, formatFee } from "@/lib/ogip-constants";
import { cn } from "@/lib/utils";

type TeamSummaryRow = {
  id: string;
  teamName: string;
  institution: string;
  category: string;
  memberCount: number;
  documentsStatus: string;
  paymentStatus: string;
  submittedAt: string | null;
  updatedAt: string;
  competitionId: string;
  competitionName: string;
  leaderName: string;
  leaderEmail: string;
  leaderPhone: string | null;
};

type CompetitionSettingRow = {
  id: string;
  slug: string;
  name: string;
  description: string;
  feeIdr: number;
  feeUsd: number;
  sharedPriceGroup: boolean;
  twibbonGuideUrl: string;
  communityGroupUrl: string;
  isActive: boolean;
};

type AnnouncementRow = {
  id: string;
  competitionId: string | null;
  title: string;
  body: string;
  isPinned: boolean;
  publishedAt: string;
};

type ScheduleRow = {
  id: string;
  competitionId: string | null;
  title: string;
  description: string | null;
  startAt: string;
  endAt: string | null;
};

type NotificationRow = {
  id: string;
  teamId: string | null;
  teamName: string | null;
  leaderName: string;
  channel: string;
  event: string;
  recipient: string;
  subject: string;
  message: string;
  status: string;
  errorNote: string | null;
  createdAt: string;
};

type TeamDetail = {
  id: string;
  teamName: string;
  institution: string;
  category: "national" | "international";
  memberCount: number;
  documentsStatus: string;
  documentsNote: string | null;
  paymentStatus: string;
  paymentNote: string | null;
  leaderName: string;
  leaderEmail: string;
  leaderPhone: string;
  competition: CompetitionSettingRow;
  members: Array<{
    id: string;
    position: number;
    isLeader: boolean;
    fullName: string;
    email: string;
    phone: string;
    documents: Array<{
      id: string;
      docType: string;
      fileUrl: string;
      fileName: string;
      status: string;
      adminNote: string | null;
    }>;
  }>;
  payment: {
    id: string;
    expectedAmount: number;
    paidAmount: number;
    currency: "IDR" | "USD";
    senderName: string;
    senderBank: string;
    paidDate: string;
    proofFileUrl: string;
    proofFileName: string;
    status: string;
    adminNote: string | null;
  } | null;
  logs: Array<{
    id: string;
    targetType: string;
    action: string;
    note: string | null;
    createdAt: string;
    adminName: string;
  }>;
};

export function AdminPortal({
  initialData,
}: {
  initialData: {
    teams: TeamSummaryRow[];
    settings: {
      competitions: CompetitionSettingRow[];
      announcements: AnnouncementRow[];
      schedules: ScheduleRow[];
    };
    notifications: NotificationRow[];
  };
}) {
  const [tab, setTab] = useState<"teams" | "settings" | "notifications">(
    "teams",
  );
  const [teams, setTeams] = useState<TeamSummaryRow[]>(initialData.teams);
  const [settings, setSettings] = useState(initialData.settings);
  const [notifications, setNotifications] = useState(initialData.notifications);

  // Filters
  const [filterComp, setFilterComp] = useState("");
  const [filterDocs, setFilterDocs] = useState("");
  const [filterPay, setFilterPay] = useState("");

  // Selected team detail
  const [selectedTeam, setSelectedTeam] = useState<TeamDetail | null>(null);
  const [docNote, setDocNote] = useState("");
  const [payNote, setPayNote] = useState("");
  const [perDocNotes, setPerDocNotes] = useState<Record<string, string>>({});
  const [reassignCompId, setReassignCompId] = useState("");

  // Settings drafts
  const [compDrafts, setCompDrafts] = useState<
    Record<string, CompetitionSettingRow>
  >(() =>
    Object.fromEntries(initialData.settings.competitions.map((c) => [c.id, c])),
  );
  const [sharedIdr, setSharedIdr] = useState("250000");
  const [sharedUsd, setSharedUsd] = useState("25");

  // New announcement / schedule
  const [annTitle, setAnnTitle] = useState("");
  const [annBody, setAnnBody] = useState("");
  const [annCompId, setAnnCompId] = useState("");
  const [annPinned, setAnnPinned] = useState(false);

  const [schTitle, setSchTitle] = useState("");
  const [schDesc, setSchDesc] = useState("");
  const [schCompId, setSchCompId] = useState("");
  const [schStart, setSchStart] = useState("");
  const [schEnd, setSchEnd] = useState("");

  // Notification filter
  const [notifStatus, setNotifStatus] = useState("");

  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: "ok" | "error";
    text: string;
  } | null>(null);

  function buildFilterQuery() {
    const p = new URLSearchParams();
    if (filterComp) p.set("competitionId", filterComp);
    if (filterDocs) p.set("documentsStatus", filterDocs);
    if (filterPay) p.set("paymentStatus", filterPay);
    return p.toString();
  }

  async function refreshTeams() {
    const q = buildFilterQuery();
    const res = await fetch(`/api/admin/ogip/teams${q ? `?${q}` : ""}`);
    const json = await res.json();
    if (res.ok) setTeams(json.data);
  }

  async function refreshNotifications(statusVal = notifStatus) {
    const p = new URLSearchParams();
    if (statusVal) p.set("status", statusVal);
    const res = await fetch(
      `/api/admin/ogip/notifications${p.toString() ? `?${p.toString()}` : ""}`,
    );
    const json = await res.json();
    if (res.ok) setNotifications(json.data);
  }

  async function openTeamDetail(teamId: string) {
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/ogip/teams/${teamId}`);
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          tone: "error",
          text: json.error?.message || "Gagal memuat detail tim.",
        });
        return;
      }
      setSelectedTeam(json.data);
      setReassignCompId(json.data.competition.id);
      setDocNote("");
      setPayNote("");
    } finally {
      setBusy(false);
    }
  }

  async function handleTeamAction(
    kind:
      | "verify_document"
      | "verify_team_documents"
      | "verify_payment"
      | "change_competition",
    payload: unknown,
  ) {
    if (!selectedTeam || busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/ogip/teams/${selectedTeam.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, payload }),
      });
      const json = await res.json();
      if (!res.ok) {
        const detailMsg = json.error?.details?.[0]?.message;
        setFeedback({
          tone: "error",
          text:
            detailMsg ||
            json.error?.message ||
            "Tindakan verifikasi gagal disimpan.",
        });
        return;
      }
      setSelectedTeam(json.data);
      await Promise.all([refreshTeams(), refreshNotifications()]);
      setFeedback({
        tone: "ok",
        text: "Keputusan verifikasi berhasil disimpan dan kabar otomatis telah dikirim.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleExportCsv() {
    if (teams.length === 0) {
      setFeedback({
        tone: "error",
        text: "Tidak ada data peserta yang sesuai dengan filter aktif untuk diekspor.",
      });
      return;
    }
    const q = buildFilterQuery();
    const res = await fetch(`/api/admin/ogip/teams/export${q ? `?${q}` : ""}`);
    if (!res.ok) {
      setFeedback({
        tone: "error",
        text: "Gagal mengunduh berkas ekspor peserta.",
      });
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `peserta-ogip-2027-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function handleSaveCompetition(compId: string) {
    const draft = compDrafts[compId];
    if (!draft || busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/ogip/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          competitionId: compId,
          payload: {
            feeIdr: Number(draft.feeIdr),
            feeUsd: Number(draft.feeUsd),
            sharedPriceGroup: draft.sharedPriceGroup,
            communityGroupUrl: draft.communityGroupUrl,
            twibbonGuideUrl: draft.twibbonGuideUrl,
            isActive: draft.isActive,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          tone: "error",
          text:
            json.error?.details?.[0]?.message ||
            json.error?.message ||
            "Gagal menyimpan pengaturan cabang lomba.",
        });
        return;
      }
      setSettings(json.data);
      setCompDrafts(
        Object.fromEntries(
          json.data.competitions.map((c: CompetitionSettingRow) => [c.id, c]),
        ),
      );
      setFeedback({
        tone: "ok",
        text: `Pengaturan cabang ${draft.name} berhasil diperbarui.`,
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleBulkSharedPrice() {
    if (busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/ogip/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "bulk_shared_price",
          payload: {
            feeIdr: Number(sharedIdr),
            feeUsd: Number(sharedUsd),
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          tone: "error",
          text: json.error?.message || "Gagal menerapkan harga sama.",
        });
        return;
      }
      setSettings(json.data);
      setCompDrafts(
        Object.fromEntries(
          json.data.competitions.map((c: CompetitionSettingRow) => [c.id, c]),
        ),
      );
      setFeedback({
        tone: "ok",
        text: "Harga berhasil disamakan pada seluruh cabang yang ditandai Harga Sama.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function handlePublishAnnouncement() {
    if (busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/ogip/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "announcement",
          payload: {
            title: annTitle,
            body: annBody,
            competitionId: annCompId || null,
            isPinned: annPinned,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          tone: "error",
          text:
            json.error?.details?.[0]?.message ||
            json.error?.message ||
            "Gagal menerbitkan pengumuman.",
        });
        return;
      }
      setSettings(json.data);
      setAnnTitle("");
      setAnnBody("");
      setAnnPinned(false);
      setFeedback({ tone: "ok", text: "Pengumuman berhasil diterbitkan." });
    } finally {
      setBusy(false);
    }
  }

  async function handleCreateSchedule() {
    if (busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/ogip/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "schedule",
          payload: {
            title: schTitle,
            description: schDesc,
            competitionId: schCompId || null,
            startAt: schStart,
            endAt: schEnd,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          tone: "error",
          text:
            json.error?.details?.[0]?.message ||
            json.error?.message ||
            "Gagal menambah jadwal lomba.",
        });
        return;
      }
      setSettings(json.data);
      setSchTitle("");
      setSchDesc("");
      setSchStart("");
      setSchEnd("");
      setFeedback({ tone: "ok", text: "Jadwal tahapan berhasil ditambahkan." });
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteItem(
    kind: "announcement" | "schedule",
    id: string,
  ) {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/ogip/settings", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, id }),
      });
      const json = await res.json();
      if (res.ok) setSettings(json.data);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-6">
        <div>
          <p className="font-mono text-xs text-muted-foreground">
            Panel panitia · OGIP 2027
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Verifikasi peserta dan pengaturan kompetisi
          </h1>
        </div>

        <div className="flex flex-wrap gap-2 rounded-lg border bg-card p-1">
          <button
            type="button"
            onClick={() => setTab("teams")}
            className={cn(
              "min-h-11 rounded-md px-4 text-sm font-medium transition-colors",
              tab === "teams"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Verifikasi tim ({teams.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("settings")}
            className={cn(
              "min-h-11 rounded-md px-4 text-sm font-medium transition-colors",
              tab === "settings"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Pengaturan lomba
          </button>
          <button
            type="button"
            onClick={() => setTab("notifications")}
            className={cn(
              "min-h-11 rounded-md px-4 text-sm font-medium transition-colors",
              tab === "notifications"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Log notifikasi
          </button>
        </div>
      </div>

      {feedback && (
        <div
          role={feedback.tone === "error" ? "alert" : "status"}
          className={cn(
            "flex items-start gap-3 rounded-lg border p-4 text-sm",
            feedback.tone === "error"
              ? "border-destructive/30 bg-destructive/5 text-destructive"
              : "bg-card text-foreground",
          )}
        >
          {feedback.tone === "error" ? (
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          ) : (
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 1: DAFTAR TIM, FILTER, EKSPOR, & VERIFIKASI                       */}
      {/* ===================================================================== */}
      {tab === "teams" && (
        <div className="space-y-6">
          {/* Filter & CSV Export bar */}
          <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border bg-card p-5">
            <div className="grid flex-1 gap-3 sm:grid-cols-3">
              <div className="space-y-1">
                <Label htmlFor="f-comp">Filter cabang lomba</Label>
                <select
                  id="f-comp"
                  value={filterComp}
                  onChange={(e) => setFilterComp(e.target.value)}
                  className="min-h-11 w-full rounded-md border bg-background px-3 text-sm"
                >
                  <option value="">Semua cabang lomba</option>
                  {settings.competitions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="f-docs">Status berkas</Label>
                <select
                  id="f-docs"
                  value={filterDocs}
                  onChange={(e) => setFilterDocs(e.target.value)}
                  className="min-h-11 w-full rounded-md border bg-background px-3 text-sm"
                >
                  <option value="">Semua status berkas</option>
                  <option value="draft">Draft</option>
                  <option value="menunggu_verifikasi">
                    Menunggu Verifikasi
                  </option>
                  <option value="perlu_revisi">Perlu Revisi</option>
                  <option value="terverifikasi">Terverifikasi</option>
                </select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="f-pay">Status pembayaran</Label>
                <select
                  id="f-pay"
                  value={filterPay}
                  onChange={(e) => setFilterPay(e.target.value)}
                  className="min-h-11 w-full rounded-md border bg-background px-3 text-sm"
                >
                  <option value="">Semua status pembayaran</option>
                  <option value="draft">Draft</option>
                  <option value="menunggu_verifikasi">
                    Menunggu Verifikasi
                  </option>
                  <option value="perlu_revisi">Perlu Revisi</option>
                  <option value="lunas">Lunas</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={refreshTeams}
                className="min-h-11"
              >
                Terapkan filter
              </Button>
              <Button
                type="button"
                onClick={handleExportCsv}
                className="min-h-11"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>Ekspor CSV / Excel</span>
              </Button>
            </div>
          </div>

          {/* Team list table */}
          <div className="overflow-x-auto rounded-xl border bg-card">
            {teams.length === 0 ? (
              <p className="p-8 text-center text-sm text-muted-foreground">
                Belum ada tim peserta yang sesuai dengan filter saat ini.
              </p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-muted/40 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Nama tim & ketua</th>
                    <th className="px-4 py-3 font-medium">Cabang lomba</th>
                    <th className="px-4 py-3 font-medium">Institusi</th>
                    <th className="px-4 py-3 font-medium">Status berkas</th>
                    <th className="px-4 py-3 font-medium">Status pembayaran</th>
                    <th className="px-4 py-3 text-right font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {teams.map((t) => (
                    <tr key={t.id} className="hover:bg-muted/20">
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-foreground">
                          {t.teamName || "(Belum mengisi nama tim)"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t.leaderName} · {t.leaderEmail}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        {t.competitionName}
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        {t.institution || "-"} ({t.memberCount} org)
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={t.documentsStatus} />
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={t.paymentStatus} />
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => openTeamDetail(t.id)}
                          className="min-h-11"
                        >
                          Periksa detail
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Selected team verification drawer/panel */}
          {selectedTeam && (
            <section className="space-y-6 rounded-xl border bg-card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
                <div>
                  <span className="font-mono text-xs text-muted-foreground">
                    Detail pemeriksaan tim
                  </span>
                  <h2 className="mt-1 text-xl font-semibold">
                    {selectedTeam.teamName || "(Nama tim belum diisi)"} —{" "}
                    {selectedTeam.institution || "Institusi belum diisi"}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Ketua: {selectedTeam.leaderName} ({selectedTeam.leaderEmail}{" "}
                    · WA: {selectedTeam.leaderPhone || "-"}) · Kategori:{" "}
                    {selectedTeam.category === "international"
                      ? "International (USD)"
                      : "National (IDR)"}{" "}
                    · {selectedTeam.memberCount} anggota
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setSelectedTeam(null)}
                  className="min-h-11"
                >
                  Tutup detail
                </Button>
              </div>

              {/* Admin-only competition unlock / change */}
              <div className="flex flex-wrap items-end gap-3 rounded-lg border bg-background p-4">
                <div className="min-w-60 flex-1 space-y-1">
                  <Label htmlFor="adm-comp">
                    Cabang lomba terdaftar (hanya panitia yang dapat mengubah)
                  </Label>
                  <select
                    id="adm-comp"
                    value={reassignCompId}
                    onChange={(e) => setReassignCompId(e.target.value)}
                    className="min-h-11 w-full rounded-md border bg-card px-3 text-sm"
                  >
                    {settings.competitions.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  disabled={
                    busy || reassignCompId === selectedTeam.competition.id
                  }
                  onClick={() =>
                    handleTeamAction("change_competition", {
                      competitionId: reassignCompId,
                    })
                  }
                  className="min-h-11"
                >
                  Ubah cabang lomba
                </Button>
              </div>

              {/* Member documents review */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold">
                    Pemeriksaan berkas anggota ({selectedTeam.members.length}{" "}
                    orang)
                  </h3>
                  <StatusBadge status={selectedTeam.documentsStatus} />
                </div>

                {selectedTeam.members.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-lg border bg-background p-4"
                  >
                    <p className="text-sm font-semibold">
                      {member.position}. {member.fullName || "(Belum diisi)"}{" "}
                      {member.isLeader ? "(Ketua)" : ""} — {member.email} ·{" "}
                      {member.phone}
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                      {DOCUMENT_TYPES.map((dt) => {
                        const doc = member.documents.find(
                          (d) => d.docType === dt.id,
                        );
                        return (
                          <div
                            key={dt.id}
                            className="flex flex-col justify-between rounded-md border bg-card p-3 text-xs"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-mono text-muted-foreground">
                                  {dt.index}
                                </span>
                                {doc && <StatusBadge status={doc.status} />}
                              </div>
                              <p className="mt-1.5 font-medium">{dt.label}</p>
                              {doc ? (
                                <a
                                  href={doc.fileUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="mt-2 block overflow-hidden rounded border"
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={doc.fileUrl}
                                    alt={dt.label}
                                    className="h-24 w-full object-cover"
                                  />
                                </a>
                              ) : (
                                <p className="mt-3 text-muted-foreground">
                                  Belum diunggah
                                </p>
                              )}
                            </div>

                            {doc && (
                              <div className="mt-3 space-y-2 border-t pt-2">
                                <Input
                                  value={perDocNotes[doc.id] ?? doc.adminNote ?? ""}
                                  onChange={(e) =>
                                    setPerDocNotes((prev) => ({
                                      ...prev,
                                      [doc.id]: e.target.value,
                                    }))
                                  }
                                  placeholder="Catatan revisi berkas"
                                  className="h-9 text-xs"
                                />
                                <div className="grid grid-cols-2 gap-1.5">
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    disabled={busy}
                                    onClick={() =>
                                      handleTeamAction("verify_document", {
                                        documentId: doc.id,
                                        action: "setujui",
                                        note: "",
                                      })
                                    }
                                    className="h-9 text-xs"
                                  >
                                    Setujui
                                  </Button>
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    disabled={busy}
                                    onClick={() =>
                                      handleTeamAction("verify_document", {
                                        documentId: doc.id,
                                        action: "minta_revisi",
                                        note: perDocNotes[doc.id] || "",
                                      })
                                    }
                                    className="h-9 text-xs text-destructive"
                                  >
                                    Revisi
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Team-level document decision */}
                <div className="flex flex-wrap items-end gap-3 rounded-lg border bg-muted/40 p-4">
                  <div className="min-w-64 flex-1 space-y-1">
                    <Label htmlFor="team-doc-note">
                      Catatan verifikasi berkas tim (wajib bila meminta revisi)
                    </Label>
                    <Input
                      id="team-doc-note"
                      value={docNote}
                      onChange={(e) => setDocNote(e.target.value)}
                      placeholder="Contoh: Foto KTM Anggota 2 buram, mohon unggah ulang"
                      className="min-h-11 bg-card"
                    />
                  </div>
                  <Button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      handleTeamAction("verify_team_documents", {
                        action: "setujui",
                        note: "",
                      })
                    }
                    className="min-h-11"
                  >
                    Setujui seluruh berkas
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={busy}
                    onClick={() =>
                      handleTeamAction("verify_team_documents", {
                        action: "minta_revisi",
                        note: docNote,
                      })
                    }
                    className="min-h-11 text-destructive"
                  >
                    Minta revisi berkas
                  </Button>
                </div>
              </div>

              {/* Payment verification */}
              <div className="space-y-4 border-t pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold">
                    Pemeriksaan pembayaran
                  </h3>
                  <StatusBadge status={selectedTeam.paymentStatus} />
                </div>

                {selectedTeam.payment ? (
                  <div className="space-y-4 rounded-lg border bg-background p-5">
                    <div className="grid gap-4 sm:grid-cols-4 text-sm">
                      <div>
                        <span className="block text-xs text-muted-foreground">
                          Nominal seharusnya
                        </span>
                        <span className="font-mono font-semibold tabular-nums">
                          {formatFee(
                            selectedTeam.payment.expectedAmount,
                            selectedTeam.payment.currency,
                          )}
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs text-muted-foreground">
                          Nominal dibayar
                        </span>
                        <span className="font-mono font-semibold text-primary tabular-nums">
                          {formatFee(
                            selectedTeam.payment.paidAmount,
                            selectedTeam.payment.currency,
                          )}
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs text-muted-foreground">
                          Pengirim & bank
                        </span>
                        <span className="font-medium">
                          {selectedTeam.payment.senderName} (
                          {selectedTeam.payment.senderBank})
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs text-muted-foreground">
                          Tanggal & berkas
                        </span>
                        <a
                          href={selectedTeam.payment.proofFileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4"
                        >
                          <span>
                            {selectedTeam.payment.paidDate} · Buka bukti
                          </span>
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-end gap-3 border-t pt-4">
                      <div className="min-w-64 flex-1 space-y-1">
                        <Label htmlFor="pay-rev-note">
                          Catatan pembayaran (wajib bila meminta revisi)
                        </Label>
                        <Input
                          id="pay-rev-note"
                          value={payNote}
                          onChange={(e) => setPayNote(e.target.value)}
                          placeholder="Contoh: Nominal kurang atau bukti transfer tidak terbaca"
                          className="min-h-11 bg-card"
                        />
                      </div>
                      <Button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          handleTeamAction("verify_payment", {
                            action: "setujui",
                            note: "",
                          })
                        }
                        className="min-h-11"
                      >
                        Tandai lunas
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        disabled={busy}
                        onClick={() =>
                          handleTeamAction("verify_payment", {
                            action: "minta_revisi",
                            note: payNote,
                          })
                        }
                        className="min-h-11 text-destructive"
                      >
                        Minta revisi pembayaran
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Tim ini belum mengirimkan bukti pembayaran.
                  </p>
                )}
              </div>

              {/* Verification audit log */}
              <div className="space-y-3 border-t pt-6">
                <h3 className="text-base font-semibold">Riwayat verifikasi</h3>
                {selectedTeam.logs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Belum ada tindakan verifikasi tercatat untuk tim ini.
                  </p>
                ) : (
                  <ul className="divide-y rounded-lg border bg-background px-4">
                    {selectedTeam.logs.map((log) => (
                      <li key={log.id} className="py-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium text-foreground">
                            [{log.targetType.toUpperCase()}]{" "}
                            {log.action === "setujui"
                              ? "Disetujui"
                              : "Diminta revisi"}{" "}
                            oleh {log.adminName}
                          </span>
                          <span className="font-mono text-muted-foreground tabular-nums">
                            {new Date(log.createdAt).toLocaleString("id-ID")}
                          </span>
                        </div>
                        {log.note && (
                          <p className="mt-1 text-muted-foreground">
                            Catatan: {log.note}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: PENGATURAN HARGA IDR/USD, SALIN HARGA, PENGUMUMAN, JADWAL, GRUP */}
      {/* ===================================================================== */}
      {tab === "settings" && (
        <div className="space-y-8">
          {/* Bulk shared price applicator */}
          <section className="rounded-xl border bg-card p-6">
            <h2 className="text-lg font-semibold">
              Kelompok harga sama (salin nominal cepat)
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Terapkan satu nominal National (IDR) dan International (USD)
              sekaligus ke semua cabang yang dicentang sebagai Harga Sama di
              daftar bawah.
            </p>
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <div className="space-y-1">
                <Label htmlFor="sh-idr">Nominal National (IDR)</Label>
                <Input
                  id="sh-idr"
                  type="number"
                  value={sharedIdr}
                  onChange={(e) => setSharedIdr(e.target.value)}
                  className="min-h-11 w-44 font-mono tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="sh-usd">Nominal International (USD)</Label>
                <Input
                  id="sh-usd"
                  type="number"
                  value={sharedUsd}
                  onChange={(e) => setSharedUsd(e.target.value)}
                  className="min-h-11 w-40 font-mono tabular-nums"
                />
              </div>
              <Button
                type="button"
                disabled={busy}
                onClick={handleBulkSharedPrice}
                className="min-h-11"
              >
                {busy && (
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                )}
                Terapkan ke kelompok harga sama
              </Button>
            </div>
          </section>

          {/* Per-competition price & community group settings */}
          <section className="space-y-4 rounded-xl border bg-card p-6">
            <div>
              <h2 className="text-lg font-semibold">
                Biaya IDR & USD serta tautan grup tiap cabang lomba
              </h2>
              <p className="text-sm text-muted-foreground">
                Perubahan langsung tampil pada halaman peserta tanpa mengubah
                kode aplikasi.
              </p>
            </div>

            <div className="space-y-4">
              {settings.competitions.map((comp) => {
                const d = compDrafts[comp.id] || comp;
                return (
                  <div
                    key={comp.id}
                    className={cn(
                      "rounded-lg border p-4",
                      d.sharedPriceGroup ? "border-primary/35 bg-primary/5" : "bg-background",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold">{comp.name}</h3>
                      <div className="flex items-center gap-4 text-xs">
                        <label className="inline-flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={d.sharedPriceGroup}
                            onChange={(e) =>
                              setCompDrafts((prev) => ({
                                ...prev,
                                [comp.id]: {
                                  ...d,
                                  sharedPriceGroup: e.target.checked,
                                },
                              }))
                            }
                            className="size-4 accent-primary"
                          />
                          <span>Kelompok harga sama</span>
                        </label>
                        <label className="inline-flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={d.isActive}
                            onChange={(e) =>
                              setCompDrafts((prev) => ({
                                ...prev,
                                [comp.id]: {
                                  ...d,
                                  isActive: e.target.checked,
                                },
                              }))
                            }
                            className="size-4 accent-primary"
                          />
                          <span>Aktif</span>
                        </label>
                      </div>
                    </div>

                    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="space-y-1">
                        <Label htmlFor={`idr-${comp.id}`}>National (IDR)</Label>
                        <Input
                          id={`idr-${comp.id}`}
                          type="number"
                          value={d.feeIdr}
                          onChange={(e) =>
                            setCompDrafts((prev) => ({
                              ...prev,
                              [comp.id]: {
                                ...d,
                                feeIdr: Number(e.target.value),
                              },
                            }))
                          }
                          className="min-h-11 font-mono tabular-nums"
                        />
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor={`usd-${comp.id}`}>
                          International (USD)
                        </Label>
                        <Input
                          id={`usd-${comp.id}`}
                          type="number"
                          value={d.feeUsd}
                          onChange={(e) =>
                            setCompDrafts((prev) => ({
                              ...prev,
                              [comp.id]: {
                                ...d,
                                feeUsd: Number(e.target.value),
                              },
                            }))
                          }
                          className="min-h-11 font-mono tabular-nums"
                        />
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor={`grp-${comp.id}`}>
                          Tautan grup komunitas (WA/Telegram)
                        </Label>
                        <Input
                          id={`grp-${comp.id}`}
                          value={d.communityGroupUrl}
                          onChange={(e) =>
                            setCompDrafts((prev) => ({
                              ...prev,
                              [comp.id]: {
                                ...d,
                                communityGroupUrl: e.target.value,
                              },
                            }))
                          }
                          placeholder="https://chat.whatsapp.com/..."
                          className="min-h-11"
                        />
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor={`twb-${comp.id}`}>
                          Tautan panduan Twibbon
                        </Label>
                        <Input
                          id={`twb-${comp.id}`}
                          value={d.twibbonGuideUrl}
                          onChange={(e) =>
                            setCompDrafts((prev) => ({
                              ...prev,
                              [comp.id]: {
                                ...d,
                                twibbonGuideUrl: e.target.value,
                              },
                            }))
                          }
                          placeholder="https://..."
                          className="min-h-11"
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-xs text-muted-foreground">
                        {d.communityGroupUrl
                          ? `Berlaku: ${formatFee(d.feeIdr, "IDR")} / ${formatFee(d.feeUsd, "USD")}`
                          : "Tautan grup komunitas belum diisi"}
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        disabled={busy}
                        onClick={() => handleSaveCompetition(comp.id)}
                        className="min-h-11"
                      >
                        Simpan cabang ini
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Publish Announcements & Schedules */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="space-y-4 rounded-xl border bg-card p-6">
              <h2 className="text-lg font-semibold">Terbitkan pengumuman</h2>
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="ann-title">Judul pengumuman</Label>
                  <Input
                    id="ann-title"
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                    placeholder="Judul kabar resmi"
                    className="min-h-11"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="ann-comp">Cakupan cabang</Label>
                  <select
                    id="ann-comp"
                    value={annCompId}
                    onChange={(e) => setAnnCompId(e.target.value)}
                    className="min-h-11 w-full rounded-md border bg-background px-3 text-sm"
                  >
                    <option value="">Semua cabang lomba (Global)</option>
                    {settings.competitions.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="ann-body">Isi pengumuman</Label>
                  <textarea
                    id="ann-body"
                    rows={3}
                    value={annBody}
                    onChange={(e) => setAnnBody(e.target.value)}
                    placeholder="Tulis informasi jelas untuk peserta..."
                    className="w-full rounded-md border bg-background p-3 text-sm"
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={annPinned}
                    onChange={(e) => setAnnPinned(e.target.checked)}
                    className="size-4 accent-primary"
                  />
                  <span>Sematkan sebagai pengumuman penting paling atas</span>
                </label>
                <div>
                  <Button
                    type="button"
                    disabled={busy}
                    onClick={handlePublishAnnouncement}
                    className="min-h-11"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    Terbitkan pengumuman
                  </Button>
                </div>
              </div>

              <div className="divide-y border-t pt-4">
                {settings.announcements.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-start justify-between gap-3 py-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-foreground">
                        {a.isPinned ? "[Penting] " : ""}
                        {a.title}
                      </p>
                      <p className="mt-0.5 text-muted-foreground">{a.body}</p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Hapus pengumuman ${a.title}`}
                      onClick={() => handleDeleteItem("announcement", a.id)}
                    >
                      <Trash2 className="size-4 text-destructive" aria-hidden="true" />
                    </Button>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4 rounded-xl border bg-card p-6">
              <h2 className="text-lg font-semibold">Tambah jadwal tahapan</h2>
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="sch-title">Nama tahapan</Label>
                  <Input
                    id="sch-title"
                    value={schTitle}
                    onChange={(e) => setSchTitle(e.target.value)}
                    placeholder="Contoh: Batas akhir pengumpulan abstrak"
                    className="min-h-11"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="sch-comp">Cakupan cabang</Label>
                  <select
                    id="sch-comp"
                    value={schCompId}
                    onChange={(e) => setSchCompId(e.target.value)}
                    className="min-h-11 w-full rounded-md border bg-background px-3 text-sm"
                  >
                    <option value="">Semua cabang lomba (Umum)</option>
                    {settings.competitions.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="sch-start">Tanggal mulai</Label>
                    <Input
                      id="sch-start"
                      type="date"
                      value={schStart}
                      onChange={(e) => setSchStart(e.target.value)}
                      className="min-h-11 font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="sch-end">Tanggal selesai (opsional)</Label>
                    <Input
                      id="sch-end"
                      type="date"
                      value={schEnd}
                      onChange={(e) => setSchEnd(e.target.value)}
                      className="min-h-11 font-mono"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="sch-desc">Keterangan singkat</Label>
                  <Input
                    id="sch-desc"
                    value={schDesc}
                    onChange={(e) => setSchDesc(e.target.value)}
                    placeholder="Keterangan opsional"
                    className="min-h-11"
                  />
                </div>
                <Button
                  type="button"
                  disabled={busy}
                  onClick={handleCreateSchedule}
                  className="min-h-11"
                >
                  <Plus className="size-4" aria-hidden="true" />
                  Simpan jadwal
                </Button>
              </div>

              <div className="divide-y border-t pt-4">
                {settings.schedules.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-start justify-between gap-3 py-3 text-xs"
                  >
                    <div>
                      <p className="font-mono text-muted-foreground tabular-nums">
                        {new Date(s.startAt).toLocaleDateString("id-ID")}
                      </p>
                      <p className="font-semibold text-foreground">{s.title}</p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Hapus jadwal ${s.title}`}
                      onClick={() => handleDeleteItem("schedule", s.id)}
                    >
                      <Trash2 className="size-4 text-destructive" aria-hidden="true" />
                    </Button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: MONITOR LOG NOTIFIKASI EMAIL & WHATSAPP                        */}
      {/* ===================================================================== */}
      {tab === "notifications" && (
        <section className="space-y-4 rounded-xl border bg-card p-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-4">
            <div>
              <h2 className="text-lg font-semibold">
                Monitor pengiriman kabar status otomatis
              </h2>
              <p className="text-sm text-muted-foreground">
                Catatan pengiriman Email dan WhatsApp setiap kali status berkas
                atau pembayaran berubah.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                aria-label="Filter status pengiriman"
                value={notifStatus}
                onChange={(e) => {
                  setNotifStatus(e.target.value);
                  refreshNotifications(e.target.value);
                }}
                className="min-h-11 rounded-md border bg-background px-3 text-sm"
              >
                <option value="">Semua status kirim</option>
                <option value="terkirim">Terkirim</option>
                <option value="gagal">Gagal</option>
              </select>
            </div>
          </div>

          {notifications.length === 0 ? (
            <p className="py-6 text-sm text-muted-foreground">
              Belum ada log pengiriman notifikasi untuk filter saat ini.
            </p>
          ) : (
            <div className="divide-y">
              {notifications.map((n) => (
                <div key={n.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium">
                      <span className="font-mono uppercase">{n.channel}</span> →{" "}
                      {n.recipient} ({n.leaderName}
                      {n.teamName ? ` · ${n.teamName}` : ""})
                    </span>
                    <span
                      className={cn(
                        "rounded border px-2 py-0.5 font-mono",
                        n.status === "terkirim"
                          ? "border-emerald-700/30 bg-emerald-700/10 text-emerald-800 dark:text-emerald-300"
                          : "border-destructive/30 bg-destructive/10 text-destructive",
                      )}
                    >
                      {n.status} ·{" "}
                      {new Date(n.createdAt).toLocaleString("id-ID")}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium">{n.subject}</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                    {n.message}
                  </p>
                  {n.errorNote && (
                    <p className="mt-1 text-xs text-destructive">
                      Keterangan gagal: {n.errorNote}
                    </p>
                  )}
                  {n.teamId && (
                    <button
                      type="button"
                      onClick={() => {
                        setTab("teams");
                        openTeamDetail(n.teamId!);
                      }}
                      className="mt-2 text-xs font-medium text-primary underline underline-offset-4"
                    >
                      Buka ringkasan tim
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
