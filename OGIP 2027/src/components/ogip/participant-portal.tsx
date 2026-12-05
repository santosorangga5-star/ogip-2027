"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  FileText,
  LoaderCircle,
  Lock,
  Pin,
  Save,
  Upload,
  Users,
} from "lucide-react";
import { StatusBadge } from "@/components/ogip/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { prepareUploadFile } from "@/lib/image-resize";
import {
  DOCUMENT_TYPES,
  formatFee,
  OGIP_LINKS,
  PAYMENT_ACCOUNTS,
  REGISTRATION_STEPS,
  statusMeta,
} from "@/lib/ogip-constants";
import { cn } from "@/lib/utils";

type CompetitionItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  feeIdr: number;
  feeUsd: number;
  twibbonGuideUrl: string;
  communityGroupUrl?: string;
  sortOrder: number;
};

type MemberDoc = {
  id: string;
  docType: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  status: string;
  adminNote: string | null;
  uploadedAt: string;
};

type MemberItem = {
  id: string;
  position: number;
  isLeader: boolean;
  fullName: string;
  email: string;
  phone: string;
  documents: MemberDoc[];
};

type PaymentItem = {
  id: string;
  expectedAmount: number;
  paidAmount: number;
  currency: "IDR" | "USD";
  senderName: string;
  senderBank: string;
  paidDate: string;
  proofFileUrl: string;
  proofFileName: string;
  proofMimeType: string;
  status: string;
  adminNote: string | null;
};

type TeamData = {
  id: string;
  competitionId: string;
  teamName: string;
  institution: string;
  category: "national" | "international";
  memberCount: number;
  currentStep: number;
  documentsStatus: string;
  documentsNote: string | null;
  paymentStatus: string;
  paymentNote: string | null;
  submittedAt: string | null;
  competition: CompetitionItem | null;
  members: MemberItem[];
  payment: PaymentItem | null;
};

type WorkspaceBundle = {
  profile: { id: string; name: string; email: string; phone: string };
  competitions: CompetitionItem[];
  team: TeamData | null;
  announcements: Array<{
    id: string;
    competitionId: string | null;
    title: string;
    body: string;
    isPinned: boolean;
    publishedAt: string;
  }>;
  schedules: Array<{
    id: string;
    competitionId: string | null;
    title: string;
    description: string | null;
    startAt: string;
    endAt: string | null;
  }>;
  notifications: Array<{
    id: string;
    channel: string;
    event: string;
    subject: string;
    message: string;
    status: string;
    createdAt: string;
  }>;
};

function computeInitialStep(team: TeamData | null): number {
  if (!team) return 1;
  return Math.min(5, Math.max(2, team.currentStep));
}

export function ParticipantPortal({
  initialData,
}: {
  initialData: WorkspaceBundle;
}) {
  const [data, setData] = useState<WorkspaceBundle>(initialData);
  const [activeTab, setActiveTab] = useState<"wizard" | "status" | "info">(
    initialData.team?.submittedAt ? "status" : "wizard",
  );
  const [activeStep, setActiveStep] = useState<number>(() =>
    computeInitialStep(initialData.team),
  );

  // Step 01 state
  const [selectedCompId, setSelectedCompId] = useState<string>(
    initialData.team?.competitionId || initialData.competitions[0]?.id || "",
  );
  const [confirmingLock, setConfirmingLock] = useState(false);

  // Step 02 state
  const [teamName, setTeamName] = useState(initialData.team?.teamName || "");
  const [institution, setInstitution] = useState(
    initialData.team?.institution || "",
  );
  const [category, setCategory] = useState<"national" | "international">(
    initialData.team?.category || "national",
  );
  const [memberCount, setMemberCount] = useState<number>(
    initialData.team?.memberCount || 3,
  );
  const [step2Errors, setStep2Errors] = useState<Record<string, string>>({});

  // Step 03 state
  const [memberDrafts, setMemberDrafts] = useState<
    Array<{ position: number; fullName: string; email: string; phone: string }>
  >(() => buildMemberForms(initialData.team, initialData.profile));
  const [step3Errors, setStep3Errors] = useState<Record<string, string>>({});

  // Step 04 upload states
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [resizedNotice, setResizedNotice] = useState<Record<string, boolean>>(
    {},
  );

  // Step 05 payment states
  const [senderName, setSenderName] = useState(
    initialData.team?.payment?.senderName || initialData.profile.name || "",
  );
  const [senderBank, setSenderBank] = useState(
    initialData.team?.payment?.senderBank || "",
  );
  const [paidDate, setPaidDate] = useState(
    initialData.team?.payment?.paidDate ||
      new Date().toISOString().slice(0, 10),
  );
  const [paidAmount, setPaidAmount] = useState<string>(() => {
    if (initialData.team?.payment?.paidAmount) {
      return String(initialData.team.payment.paidAmount);
    }
    if (initialData.team?.competition) {
      return String(
        initialData.team.category === "international"
          ? initialData.team.competition.feeUsd
          : initialData.team.competition.feeIdr,
      );
    }
    return "";
  });
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofResized, setProofResized] = useState(false);
  const [step5Errors, setStep5Errors] = useState<Record<string, string>>({});

  // Shared feedback
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState<{
    tone: "ok" | "error";
    text: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const team = data.team;
  const maxUnlockedStep = team ? Math.max(2, team.currentStep) : 1;

  const docProgress = useMemo(() => {
    if (!team) return { uploaded: 0, total: 15, needsRevision: 0 };
    const total = team.memberCount * DOCUMENT_TYPES.length;
    const allDocs = team.members.flatMap((m) => m.documents);
    const needsRevision = allDocs.filter(
      (d) => d.status === "perlu_revisi",
    ).length;
    return { uploaded: allDocs.length, total, needsRevision };
  }, [team]);

  function syncFromWorkspace(next: WorkspaceBundle) {
    setData((prev) => ({
      ...next,
      notifications: next.notifications ?? prev.notifications,
    }));
    if (next.team) {
      setTeamName(next.team.teamName);
      setInstitution(next.team.institution);
      setCategory(next.team.category);
      setMemberCount(next.team.memberCount);
      setMemberDrafts(buildMemberForms(next.team, next.profile));
      if (next.team.competition && !next.team.payment) {
        setPaidAmount(
          String(
            next.team.category === "international"
              ? next.team.competition.feeUsd
              : next.team.competition.feeIdr,
          ),
        );
      }
    }
  }

  async function copyText(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setBanner({ tone: "error", text: "Gagal menyalin teks ke clipboard." });
    }
  }

  async function handleLockCompetition() {
    if (!selectedCompId || busy) return;
    setBusy(true);
    setBanner(null);
    try {
      const res = await fetch("/api/ogip/team/select-competition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ competitionId: selectedCompId }),
      });
      const json = await res.json();
      if (!res.ok) {
        setBanner({
          tone: "error",
          text: json.error?.message || "Gagal mengunci cabang lomba.",
        });
        return;
      }
      syncFromWorkspace(json.data);
      setConfirmingLock(false);
      setActiveStep(2);
      setBanner({
        tone: "ok",
        text: "Cabang lomba berhasil dikunci. Silakan lengkapi informasi tim.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveStep2(saveAsDraft: boolean) {
    const errs: Record<string, string> = {};
    if (teamName.trim().length < 2) {
      errs.teamName = "Nama tim wajib diisi minimal 2 karakter.";
    }
    if (institution.trim().length < 2) {
      errs.institution = "Asal institusi atau universitas wajib diisi.";
    }
    setStep2Errors(errs);
    if (Object.keys(errs).length > 0) return;

    setBusy(true);
    setBanner(null);
    try {
      const res = await fetch("/api/ogip/team/info", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teamName: teamName.trim(),
          institution: institution.trim(),
          category,
          memberCount,
          saveAsDraft,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setBanner({
          tone: "error",
          text: json.error?.message || "Gagal menyimpan informasi tim.",
        });
        return;
      }
      syncFromWorkspace(json.data);
      if (saveAsDraft) {
        setBanner({
          tone: "ok",
          text: "Draft informasi tim berhasil disimpan.",
        });
      } else {
        setActiveStep(3);
        setBanner({
          tone: "ok",
          text: "Informasi tim tersimpan. Lanjutkan pengisian data anggota.",
        });
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveStep3(saveAsDraft: boolean) {
    if (!team) return;
    const activeRows = memberDrafts.slice(0, team.memberCount);
    if (!saveAsDraft) {
      const errs: Record<string, string> = {};
      for (const m of activeRows) {
        if (m.fullName.trim().length < 2) {
          errs[`name-${m.position}`] = "Nama lengkap wajib diisi.";
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email.trim())) {
          errs[`email-${m.position}`] = "Format email anggota tidak valid.";
        }
        if (!/^[+\d][\d\s()-]{6,23}$/.test(m.phone.trim())) {
          errs[`phone-${m.position}`] = "Nomor WhatsApp anggota tidak valid.";
        }
      }
      setStep3Errors(errs);
      if (Object.keys(errs).length > 0) return;
    }

    setBusy(true);
    setBanner(null);
    try {
      const res = await fetch("/api/ogip/team/members", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          saveAsDraft,
          members: activeRows,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setBanner({
          tone: "error",
          text: json.error?.message || "Gagal menyimpan data anggota tim.",
        });
        return;
      }
      syncFromWorkspace(json.data);
      if (saveAsDraft) {
        setBanner({
          tone: "ok",
          text: "Draft data anggota berhasil disimpan.",
        });
      } else {
        setActiveStep(4);
        setBanner({
          tone: "ok",
          text: "Data anggota lengkap. Silakan unggah 5 berkas wajib per anggota.",
        });
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleUploadMemberDoc(
    teamMemberId: string,
    docType: string,
    rawFile: File | undefined,
  ) {
    if (!rawFile || uploadingSlot) return;
    const slotKey = `${teamMemberId}:${docType}`;
    setUploadingSlot(slotKey);
    setBanner(null);
    try {
      const { file, wasResized } = await prepareUploadFile(rawFile);
      const formData = new FormData();
      formData.set("teamMemberId", teamMemberId);
      formData.set("docType", docType);
      formData.set("file", file);

      const res = await fetch("/api/ogip/team/documents", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        setBanner({
          tone: "error",
          text: json.error?.message || "Gagal mengunggah berkas.",
        });
        return;
      }
      syncFromWorkspace(json.data);
      setResizedNotice((prev) => ({ ...prev, [slotKey]: wasResized }));
    } finally {
      setUploadingSlot(null);
    }
  }

  async function handleDocumentsAction(
    action: "save_draft" | "submit_documents",
  ) {
    if (busy) return;
    setBusy(true);
    setBanner(null);
    try {
      const res = await fetch("/api/ogip/team/documents", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const json = await res.json();
      if (!res.ok) {
        setBanner({
          tone: "error",
          text: json.error?.message || "Gagal memproses berkas tim.",
        });
        return;
      }
      syncFromWorkspace(json.data);
      if (action === "save_draft") {
        setBanner({
          tone: "ok",
          text: "Draft progres berkas berhasil disimpan. Anda dapat melanjutkan kapan saja.",
        });
      } else {
        setActiveStep(5);
        setBanner({
          tone: "ok",
          text: "Seluruh berkas anggota terkirim untuk diperiksa panitia. Lanjutkan ke pembayaran.",
        });
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleProofFileSelect(rawFile: File | undefined) {
    if (!rawFile) return;
    const { file, wasResized } = await prepareUploadFile(rawFile);
    setProofFile(file);
    setProofResized(wasResized);
    setStep5Errors((prev) => {
      const next = { ...prev };
      delete next.proof;
      return next;
    });
  }

  async function handleSubmitPayment() {
    if (busy || !team) return;
    const errs: Record<string, string> = {};
    if (senderName.trim().length < 2) {
      errs.senderName = "Nama pemilik rekening pengirim wajib diisi.";
    }
    if (senderBank.trim().length < 2) {
      errs.senderBank = "Nama bank atau metode pembayaran wajib diisi.";
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(paidDate)) {
      errs.paidDate = "Pilih tanggal transfer yang valid.";
    }
    const parsedAmount = Number(paidAmount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      errs.paidAmount = "Masukkan nominal pembayaran yang valid.";
    }
    if (!proofFile) {
      errs.proof =
        team.paymentStatus === "perlu_revisi"
          ? "Pilih berkas bukti pembayaran pengganti sebelum mengirim ulang."
          : "Unggah berkas bukti pembayaran (JPG, PNG, WebP, atau PDF maks. 5 MB).";
    }
    setStep5Errors(errs);
    if (Object.keys(errs).length > 0) return;

    setBusy(true);
    setBanner(null);
    try {
      const formData = new FormData();
      formData.set("senderName", senderName.trim());
      formData.set("senderBank", senderBank.trim());
      formData.set("paidDate", paidDate);
      formData.set("paidAmount", String(Math.round(parsedAmount)));
      if (proofFile) formData.set("proof", proofFile);

      const res = await fetch("/api/ogip/team/payment", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        setBanner({
          tone: "error",
          text: json.error?.message || "Gagal mengirim bukti pembayaran.",
        });
        return;
      }
      syncFromWorkspace(json.data);
      setProofFile(null);
      setActiveTab("status");
      setBanner({
        tone: "ok",
        text: "Bukti pembayaran terkirim dan sedang menunggu verifikasi panitia.",
      });
    } finally {
      setBusy(false);
    }
  }

  const paymentAccount =
    team?.category === "international"
      ? PAYMENT_ACCOUNTS.international
      : PAYMENT_ACCOUNTS.national;

  const expectedFee = team?.competition
    ? team.category === "international"
      ? team.competition.feeUsd
      : team.competition.feeIdr
    : 0;

  return (
    <div className="space-y-8">
      {/* Top workspace header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-6">
        <div>
          <p className="font-mono text-xs text-muted-foreground tabular-nums">
            {team?.competition
              ? `Cabang terkunci · ${team.competition.name}`
              : "Langkah awal · Pilih cabang lomba"}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            {team?.teamName?.trim() ? team.teamName : `Tim ${data.profile.name}`}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Ketua tim: {data.profile.name} ({data.profile.email}
            {data.profile.phone ? ` · ${data.profile.phone}` : ""})
          </p>
        </div>

        {/* Navigation tabs */}
        <div
          role="tablist"
          aria-label="Menu ruang kerja peserta"
          className="flex flex-wrap gap-2 rounded-lg border bg-card p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "wizard"}
            onClick={() => setActiveTab("wizard")}
            className={cn(
              "min-h-11 rounded-md px-4 text-sm font-medium transition-colors",
              activeTab === "wizard"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Pendaftaran 5 langkah
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "status"}
            onClick={() => setActiveTab("status")}
            className={cn(
              "min-h-11 rounded-md px-4 text-sm font-medium transition-colors",
              activeTab === "status"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Status & grup
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "info"}
            onClick={() => setActiveTab("info")}
            className={cn(
              "min-h-11 rounded-md px-4 text-sm font-medium transition-colors",
              activeTab === "info"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Pengumuman & jadwal
          </button>
        </div>
      </div>

      {/* Dual-track status strip always visible when team exists */}
      {team && (
        <section
          aria-label="Ringkasan dua jalur verifikasi"
          className="grid gap-4 md:grid-cols-2"
        >
          <div className="rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-muted-foreground">
                Status berkas anggota
              </span>
              <StatusBadge status={team.documentsStatus} />
            </div>
            <p className="mt-2 text-sm leading-6 text-foreground">
              {statusMeta(team.documentsStatus).summary}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs text-muted-foreground">
              <span className="font-mono tabular-nums">
                Kelengkapan: {docProgress.uploaded}/{docProgress.total} berkas
              </span>
              {team.documentsStatus === "perlu_revisi" && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("wizard");
                    setActiveStep(4);
                  }}
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Perbaiki berkas
                </button>
              )}
            </div>
          </div>

          <div className="rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-muted-foreground">
                Status pembayaran
              </span>
              <StatusBadge status={team.paymentStatus} />
            </div>
            <p className="mt-2 text-sm leading-6 text-foreground">
              {statusMeta(team.paymentStatus).summary}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs text-muted-foreground">
              <span className="font-mono tabular-nums">
                Tagihan:{" "}
                {formatFee(
                  expectedFee,
                  team.category === "international" ? "USD" : "IDR",
                )}
              </span>
              {team.paymentStatus === "perlu_revisi" && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("wizard");
                    setActiveStep(5);
                  }}
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Unggah ulang bukti bayar
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {banner && (
        <div
          role={banner.tone === "error" ? "alert" : "status"}
          className={cn(
            "flex items-start gap-3 rounded-lg border p-4 text-sm",
            banner.tone === "error"
              ? "border-destructive/30 bg-destructive/5 text-destructive"
              : "border-border bg-card text-foreground",
          )}
        >
          {banner.tone === "error" ? (
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          ) : (
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          )}
          <span>{banner.text}</span>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 1: 5-STEP SEQUENTIAL WIZARD                                       */}
      {/* ===================================================================== */}
      {activeTab === "wizard" && (
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Left sequential step rail */}
          <nav aria-label="Tahapan pendaftaran" className="space-y-1.5">
            {REGISTRATION_STEPS.map((step) => {
              const unlocked = step.number <= maxUnlockedStep;
              const current = activeStep === step.number;
              const completed = team
                ? step.number === 1 || step.number < maxUnlockedStep
                : false;

              return (
                <button
                  key={step.code}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => unlocked && setActiveStep(step.number)}
                  className={cn(
                    "flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                    current
                      ? "border-foreground bg-card font-medium text-foreground"
                      : unlocked
                        ? "border-transparent bg-transparent text-muted-foreground hover:bg-card hover:text-foreground"
                        : "cursor-not-allowed border-transparent opacity-50",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs tabular-nums">
                      {step.code}
                    </span>
                    <span>{step.title}</span>
                  </span>
                  {!unlocked ? (
                    <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                  ) : completed ? (
                    <Check
                      className="size-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Right active step workspace */}
          <div className="min-w-0">
            {/* STEP 01: PILIH CABANG LOMBA */}
            {activeStep === 1 && (
              <section className="rounded-xl border bg-card p-6 sm:p-8">
                <div className="border-b pb-5">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    01 / Pilih cabang kompetisi
                  </span>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight">
                    Pilih satu cabang perlombaan OGIP 2027
                  </h2>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    Satu akun ketua tim hanya dapat mendaftar pada satu cabang
                    perlombaan. Setelah dikonfirmasi, pilihan akan dikunci
                    permanen.
                  </p>
                </div>

                {team?.competition ? (
                  <div className="mt-6 space-y-5">
                    <div className="rounded-lg border bg-muted/50 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground">
                          <Lock className="size-3.5 text-primary" aria-hidden="true" />
                          <span>Cabang lomba telah dikunci</span>
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          1 akun = 1 tim
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold">
                        {team.competition.name}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {team.competition.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-6 border-t pt-4 text-sm">
                        <div>
                          <span className="text-xs text-muted-foreground">
                            National Team:{" "}
                          </span>
                          <span className="font-mono font-medium tabular-nums">
                            {formatFee(team.competition.feeIdr, "IDR")}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">
                            International Team:{" "}
                          </span>
                          <span className="font-mono font-medium tabular-nums">
                            {formatFee(team.competition.feeUsd, "USD")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Perubahan cabang lomba hanya dapat dilakukan oleh panitia
                      OGIP 2027.
                    </p>
                    <Button
                      type="button"
                      onClick={() => setActiveStep(2)}
                      className="min-h-11"
                    >
                      Lanjut ke langkah 02
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                ) : (
                  <div className="mt-6 space-y-6">
                    <div className="grid gap-3">
                      {data.competitions.map((comp, idx) => {
                        const checked = selectedCompId === comp.id;
                        return (
                          <label
                            key={comp.id}
                            className={cn(
                              "flex cursor-pointer flex-col gap-3 rounded-xl border p-5 transition-colors",
                              checked
                                ? "border-foreground bg-muted/40"
                                : "bg-background hover:bg-muted/30",
                            )}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3">
                                <input
                                  type="radio"
                                  name="competition"
                                  value={comp.id}
                                  checked={checked}
                                  onChange={() => {
                                    setSelectedCompId(comp.id);
                                    setConfirmingLock(false);
                                  }}
                                  className="mt-1 size-4 accent-primary"
                                />
                                <div>
                                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                    0{idx + 1}
                                  </span>
                                  <p className="text-base font-semibold text-foreground">
                                    {comp.name}
                                  </p>
                                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                    {comp.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-6 border-t pt-3 pl-7 text-xs">
                              <span>
                                National:{" "}
                                <strong className="font-mono font-medium text-foreground tabular-nums">
                                  {formatFee(comp.feeIdr, "IDR")}
                                </strong>
                              </span>
                              <span>
                                International:{" "}
                                <strong className="font-mono font-medium text-foreground tabular-nums">
                                  {formatFee(comp.feeUsd, "USD")}
                                </strong>
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>

                    {!confirmingLock ? (
                      <Button
                        type="button"
                        size="lg"
                        disabled={!selectedCompId}
                        onClick={() => setConfirmingLock(true)}
                        className="min-h-11"
                      >
                        Pilih cabang lomba ini
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Button>
                    ) : (
                      <div className="rounded-xl border border-primary/35 bg-primary/5 p-5">
                        <p className="text-sm font-medium text-foreground">
                          Konfirmasi penguncian cabang lomba
                        </p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          Anda memilih{" "}
                          <strong className="text-foreground">
                            {
                              data.competitions.find(
                                (c) => c.id === selectedCompId,
                              )?.name
                            }
                          </strong>
                          . Pilihan ini akan dikunci permanen dan hanya dapat
                          diubah oleh panitia.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <Button
                            type="button"
                            disabled={busy}
                            onClick={handleLockCompetition}
                            className="min-h-11"
                          >
                            {busy && (
                              <LoaderCircle
                                className="size-4 animate-spin"
                                aria-hidden="true"
                              />
                            )}
                            Ya, kunci cabang lomba
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            disabled={busy}
                            onClick={() => setConfirmingLock(false)}
                            className="min-h-11"
                          >
                            Batal
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}

            {/* STEP 02: INFORMASI TIM */}
            {activeStep === 2 && team && (
              <section className="rounded-xl border bg-card p-6 sm:p-8">
                <div className="border-b pb-5">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    02 / Informasi tim
                  </span>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight">
                    Identitas tim dan jumlah anggota
                  </h2>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    Tentukan nama tim, asal institusi, kategori mata uang
                    pendaftaran, serta kuota anggota tim (3, 4, atau 5 orang
                    termasuk ketua).
                  </p>
                </div>

                <div className="mt-6 space-y-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="team-name">Nama tim</Label>
                    <Input
                      id="team-name"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="Contoh: Patra Nusantara"
                      className="min-h-11"
                      aria-invalid={Boolean(step2Errors.teamName)}
                    />
                    {step2Errors.teamName && (
                      <p className="text-xs text-destructive">
                        {step2Errors.teamName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="team-inst">
                      Asal institusi atau universitas
                    </Label>
                    <Input
                      id="team-inst"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="Contoh: UPN Veteran Yogyakarta"
                      className="min-h-11"
                      aria-invalid={Boolean(step2Errors.institution)}
                    />
                    {step2Errors.institution && (
                      <p className="text-xs text-destructive">
                        {step2Errors.institution}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Kategori tim</Label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(["national", "international"] as const).map((cat) => {
                        const active = category === cat;
                        const fee = team.competition
                          ? cat === "international"
                            ? formatFee(team.competition.feeUsd, "USD")
                            : formatFee(team.competition.feeIdr, "IDR")
                          : "";
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setCategory(cat)}
                            className={cn(
                              "flex min-h-11 items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                              active
                                ? "border-foreground bg-muted/50 font-medium"
                                : "bg-background hover:bg-muted/30",
                            )}
                          >
                            <span>
                              {cat === "national"
                                ? "National Team (IDR)"
                                : "International Team (USD)"}
                            </span>
                            <span className="font-mono text-xs tabular-nums">
                              {fee}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Jumlah anggota tim (termasuk ketua tim)</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {[3, 4, 5].map((count) => (
                        <button
                          key={count}
                          type="button"
                          onClick={() => setMemberCount(count)}
                          className={cn(
                            "flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm transition-colors",
                            memberCount === count
                              ? "border-foreground bg-muted/50 font-medium"
                              : "bg-background hover:bg-muted/30",
                          )}
                        >
                          <Users className="size-4 text-muted-foreground" aria-hidden="true" />
                          <span className="font-mono tabular-nums">
                            {count} orang
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={busy}
                      onClick={() => handleSaveStep2(true)}
                      className="min-h-11"
                    >
                      <Save className="size-4" aria-hidden="true" />
                      Simpan draft
                    </Button>
                    <Button
                      type="button"
                      disabled={busy}
                      onClick={() => handleSaveStep2(false)}
                      className="min-h-11"
                    >
                      {busy && (
                        <LoaderCircle
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                      )}
                      Simpan dan lanjut ke anggota
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </section>
            )}

            {/* STEP 03: DATA ANGGOTA TIM */}
            {activeStep === 3 && team && (
              <section className="rounded-xl border bg-card p-6 sm:p-8">
                <div className="border-b pb-5">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    03 / Data anggota tim ({team.memberCount} orang)
                  </span>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight">
                    Data ketua dan anggota tim
                  </h2>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    Data ketua tim pada urutan pertama telah terisi otomatis dari
                    akun Anda. Lengkapi identitas anggota lainnya sesuai kuota{" "}
                    {team.memberCount} orang.
                  </p>
                </div>

                <div className="mt-6 space-y-5">
                  {memberDrafts.slice(0, team.memberCount).map((member) => {
                    const isLeader = member.position === 1;
                    return (
                      <div
                        key={member.position}
                        className="rounded-xl border bg-background p-5"
                      >
                        <div className="mb-4 flex items-center justify-between border-b pb-3">
                          <span className="text-sm font-medium">
                            {isLeader
                              ? "Anggota 1 — Ketua tim (otomatis dari akun)"
                              : `Anggota ${member.position}`}
                          </span>
                          <span className="font-mono text-xs text-muted-foreground tabular-nums">
                            0{member.position} / 0{team.memberCount}
                          </span>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                          <div className="space-y-1.5">
                            <Label htmlFor={`m-name-${member.position}`}>
                              Nama lengkap
                            </Label>
                            <Input
                              id={`m-name-${member.position}`}
                              value={member.fullName}
                              disabled={isLeader}
                              onChange={(e) =>
                                updateMemberField(
                                  setMemberDrafts,
                                  member.position,
                                  "fullName",
                                  e.target.value,
                                )
                              }
                              placeholder="Nama sesuai KTM"
                              className="min-h-11"
                            />
                            {step3Errors[`name-${member.position}`] && (
                              <p className="text-xs text-destructive">
                                {step3Errors[`name-${member.position}`]}
                              </p>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <Label htmlFor={`m-email-${member.position}`}>
                              Email aktif
                            </Label>
                            <Input
                              id={`m-email-${member.position}`}
                              type="email"
                              value={member.email}
                              disabled={isLeader}
                              onChange={(e) =>
                                updateMemberField(
                                  setMemberDrafts,
                                  member.position,
                                  "email",
                                  e.target.value,
                                )
                              }
                              placeholder="email@kampus.ac.id"
                              className="min-h-11"
                            />
                            {step3Errors[`email-${member.position}`] && (
                              <p className="text-xs text-destructive">
                                {step3Errors[`email-${member.position}`]}
                              </p>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <Label htmlFor={`m-phone-${member.position}`}>
                              Nomor WhatsApp
                            </Label>
                            <Input
                              id={`m-phone-${member.position}`}
                              type="tel"
                              value={member.phone}
                              onChange={(e) =>
                                updateMemberField(
                                  setMemberDrafts,
                                  member.position,
                                  "phone",
                                  e.target.value,
                                )
                              }
                              placeholder="081234567890"
                              className="min-h-11 font-mono tabular-nums"
                            />
                            {step3Errors[`phone-${member.position}`] && (
                              <p className="text-xs text-destructive">
                                {step3Errors[`phone-${member.position}`]}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={busy}
                      onClick={() => handleSaveStep3(true)}
                      className="min-h-11"
                    >
                      <Save className="size-4" aria-hidden="true" />
                      Simpan draft anggota
                    </Button>
                    <Button
                      type="button"
                      disabled={busy}
                      onClick={() => handleSaveStep3(false)}
                      className="min-h-11"
                    >
                      {busy && (
                        <LoaderCircle
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                      )}
                      Simpan dan lanjut ke unggah berkas
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </section>
            )}

            {/* STEP 04: UNGGAH 5 BERKAS PER ANGGOTA */}
            {activeStep === 4 && team && (
              <section className="space-y-6">
                <div className="rounded-xl border bg-card p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
                    <div>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        04 / Unggah 5 berkas wajib
                      </span>
                      <h2 className="mt-1 text-xl font-semibold tracking-tight">
                        Berkas persyaratan seluruh anggota tim
                      </h2>
                      <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
                        Setiap anggota wajib mengunggah 5 gambar (JPG, PNG, atau
                        WebP maksimal 5 MB per berkas). Gambar berukuran besar
                        otomatis dikecilkan di browser sebelum diunggah.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/50 px-4 py-3 text-right">
                      <span className="block text-xs text-muted-foreground">
                        Progres berkas tim
                      </span>
                      <span className="font-mono text-lg font-semibold tabular-nums">
                        {docProgress.uploaded}/{docProgress.total}
                      </span>
                    </div>
                  </div>

                  {/* Quick links to Instagram & Twibbon guide */}
                  <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs">
                    <a
                      href={OGIP_LINKS.instagramOgip}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-md border bg-background px-3.5 font-medium hover:bg-muted"
                    >
                      <span>Follow {OGIP_LINKS.instagramOgipHandle}</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
                    </a>
                    <a
                      href={OGIP_LINKS.instagramHmtm}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-md border bg-background px-3.5 font-medium hover:bg-muted"
                    >
                      <span>Follow {OGIP_LINKS.instagramHmtmHandle}</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
                    </a>
                    {team.competition?.twibbonGuideUrl && (
                      <a
                        href={team.competition.twibbonGuideUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md border bg-background px-3.5 font-medium hover:bg-muted"
                      >
                        <span>Buka panduan Twibbon</span>
                        <ExternalLink className="size-3.5 text-muted-foreground" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Member cards with 5 upload slots each */}
                {team.members.map((member) => {
                  const memberUploaded = member.documents.length;
                  return (
                    <div
                      key={member.id}
                      className="rounded-xl border bg-card p-6"
                    >
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b pb-4">
                        <div>
                          <h3 className="text-base font-semibold">
                            {member.isLeader
                              ? `${member.fullName || "Ketua Tim"} (Ketua tim)`
                              : `${member.fullName || `Anggota ${member.position}`}`}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {member.email || "Email belum diisi"}
                          </p>
                        </div>
                        <span className="rounded-md border bg-muted px-2.5 py-1 font-mono text-xs font-medium tabular-nums">
                          {memberUploaded}/{DOCUMENT_TYPES.length} berkas
                        </span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {DOCUMENT_TYPES.map((docMeta) => {
                          const existing = member.documents.find(
                            (d) => d.docType === docMeta.id,
                          );
                          const slotKey = `${member.id}:${docMeta.id}`;
                          const isUploading = uploadingSlot === slotKey;
                          const inputId = `file-${member.id}-${docMeta.id}`;

                          return (
                            <div
                              key={docMeta.id}
                              className={cn(
                                "flex flex-col justify-between rounded-lg border bg-background p-4",
                                existing?.status === "perlu_revisi" &&
                                  "border-destructive/50",
                              )}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                    {docMeta.index}
                                  </span>
                                  {existing ? (
                                    <StatusBadge status={existing.status} />
                                  ) : (
                                    <span className="text-xs text-muted-foreground">
                                      Belum ada
                                    </span>
                                  )}
                                </div>
                                <p className="mt-2 text-sm font-medium">
                                  {docMeta.label}
                                </p>
                                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                  {docMeta.hint}
                                </p>

                                {existing && (
                                  <div className="mt-3 overflow-hidden rounded-md border bg-muted/40">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={existing.fileUrl}
                                      alt={`${docMeta.label} milik ${member.fullName}`}
                                      className="h-32 w-full object-cover"
                                    />
                                    <div className="flex items-center justify-between px-2.5 py-1.5 text-xs text-muted-foreground">
                                      <span className="truncate">
                                        {existing.fileName}
                                      </span>
                                      <span className="shrink-0 font-mono tabular-nums">
                                        {Math.max(
                                          1,
                                          Math.round(existing.fileSize / 1024),
                                        )}{" "}
                                        KB
                                      </span>
                                    </div>
                                  </div>
                                )}

                                {resizedNotice[slotKey] && (
                                  <p className="mt-2 text-xs text-primary">
                                    Ukuran gambar dikecilkan otomatis agar cepat
                                    diunggah.
                                  </p>
                                )}

                                {existing?.adminNote && (
                                  <div className="mt-3 rounded-md border border-destructive/30 bg-destructive/5 p-2.5 text-xs text-destructive">
                                    <strong>Catatan panitia:</strong>{" "}
                                    {existing.adminNote}
                                  </div>
                                )}
                              </div>

                              {team.documentsStatus !== "terverifikasi" && (
                                <div className="mt-4">
                                  <input
                                    id={inputId}
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    className="sr-only"
                                    disabled={Boolean(uploadingSlot)}
                                    onChange={(e) => {
                                      handleUploadMemberDoc(
                                        member.id,
                                        docMeta.id,
                                        e.target.files?.[0],
                                      );
                                      e.currentTarget.value = "";
                                    }}
                                  />
                                  <label
                                    htmlFor={inputId}
                                    className={cn(
                                      "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border px-3 text-xs font-medium transition-colors",
                                      isUploading
                                        ? "cursor-wait bg-muted text-muted-foreground"
                                        : "bg-card text-foreground hover:bg-muted",
                                    )}
                                  >
                                    {isUploading ? (
                                      <LoaderCircle
                                        className="size-3.5 animate-spin"
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <Upload className="size-3.5" aria-hidden="true" />
                                    )}
                                    <span>
                                      {isUploading
                                        ? "Mengunggah"
                                        : existing
                                          ? "Ganti gambar"
                                          : "Pilih gambar"}
                                    </span>
                                  </label>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-5">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={busy}
                    onClick={() => handleDocumentsAction("save_draft")}
                    className="min-h-11"
                  >
                    <Save className="size-4" aria-hidden="true" />
                    Simpan draft berkas
                  </Button>

                  <Button
                    type="button"
                    disabled={
                      busy ||
                      docProgress.uploaded < docProgress.total ||
                      docProgress.needsRevision > 0 ||
                      team.documentsStatus === "menunggu_verifikasi" ||
                      team.documentsStatus === "terverifikasi"
                    }
                    onClick={() => handleDocumentsAction("submit_documents")}
                    className="min-h-11"
                  >
                    {busy && (
                      <LoaderCircle
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                    )}
                    {team.documentsStatus === "perlu_revisi"
                      ? "Kirim ulang perbaikan berkas"
                      : "Kirim berkas dan lanjut ke pembayaran"}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </section>
            )}

            {/* STEP 05: PEMBAYARAN */}
            {activeStep === 5 && team && (
              <section className="space-y-6">
                {/* Moment 2: Official OGIP 2027 Payment Slip */}
                <div className="rounded-xl border bg-card p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
                    <div>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        05 / Tagihan & konfirmasi pembayaran
                      </span>
                      <h2 className="mt-1 text-xl font-semibold tracking-tight">
                        Rincian biaya pendaftaran tim
                      </h2>
                    </div>
                    <StatusBadge status={team.paymentStatus} />
                  </div>

                  <dl className="mt-5 grid gap-4 rounded-lg border bg-muted/40 p-5 sm:grid-cols-3">
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Cabang kompetisi
                      </dt>
                      <dd className="mt-1 text-sm font-medium">
                        {team.competition?.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Kategori & kuota
                      </dt>
                      <dd className="mt-1 text-sm font-medium">
                        {team.category === "international"
                          ? "International Team"
                          : "National Team"}{" "}
                        ({team.memberCount} anggota)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Nominal tagihan
                      </dt>
                      <dd className="mt-1 font-mono text-xl font-semibold text-primary tabular-nums">
                        {formatFee(expectedFee, paymentAccount.currency)}
                      </dd>
                    </div>
                  </dl>

                  {/* Bank account with 1-click copy */}
                  <div className="mt-5 rounded-lg border bg-background p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Tujuan transfer ({paymentAccount.bankName})
                        </p>
                        <p className="mt-1 font-mono text-lg font-semibold tracking-wide tabular-nums">
                          {paymentAccount.accountNumber}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          a.n. {paymentAccount.accountHolder}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          copyText("rekening", paymentAccount.accountNumber)
                        }
                        className="min-h-11"
                      >
                        {copiedKey === "rekening" ? (
                          <Check className="size-4 text-primary" aria-hidden="true" />
                        ) : (
                          <Copy className="size-4" aria-hidden="true" />
                        )}
                        <span>
                          {copiedKey === "rekening"
                            ? "Nomor rekening disalin"
                            : "Salin nomor rekening"}
                        </span>
                      </Button>
                    </div>
                    <p className="mt-3 border-t pt-3 text-xs text-muted-foreground">
                      Format berita transfer:{" "}
                      <span className="font-mono text-foreground">
                        {paymentAccount.noteFormat}
                      </span>
                    </p>
                  </div>

                  {team.payment?.adminNote && (
                    <div className="mt-5 rounded-lg border border-destructive/35 bg-destructive/5 p-4 text-sm text-destructive">
                      <strong>Catatan revisi pembayaran dari panitia:</strong>{" "}
                      {team.payment.adminNote}
                    </div>
                  )}

                  {/* Payment upload form */}
                  {team.paymentStatus !== "lunas" &&
                    team.paymentStatus !== "menunggu_verifikasi" && (
                      <div className="mt-6 space-y-4 border-t pt-6">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <Label htmlFor="pay-sender">
                              Nama pemilik rekening pengirim
                            </Label>
                            <Input
                              id="pay-sender"
                              value={senderName}
                              onChange={(e) => setSenderName(e.target.value)}
                              placeholder="Nama sesuai rekening pengirim"
                              className="min-h-11"
                            />
                            {step5Errors.senderName && (
                              <p className="text-xs text-destructive">
                                {step5Errors.senderName}
                              </p>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <Label htmlFor="pay-bank">
                              Bank asal atau metode pembayaran
                            </Label>
                            <Input
                              id="pay-bank"
                              value={senderBank}
                              onChange={(e) => setSenderBank(e.target.value)}
                              placeholder="Contoh: BCA / Mandiri / Wise"
                              className="min-h-11"
                            />
                            {step5Errors.senderBank && (
                              <p className="text-xs text-destructive">
                                {step5Errors.senderBank}
                              </p>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <Label htmlFor="pay-date">Tanggal transfer</Label>
                            <Input
                              id="pay-date"
                              type="date"
                              value={paidDate}
                              onChange={(e) => setPaidDate(e.target.value)}
                              className="min-h-11 font-mono tabular-nums"
                            />
                            {step5Errors.paidDate && (
                              <p className="text-xs text-destructive">
                                {step5Errors.paidDate}
                              </p>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <Label htmlFor="pay-amount">
                              Nominal dibayar ({paymentAccount.currency})
                            </Label>
                            <Input
                              id="pay-amount"
                              type="number"
                              value={paidAmount}
                              onChange={(e) => setPaidAmount(e.target.value)}
                              className="min-h-11 font-mono tabular-nums"
                            />
                            {step5Errors.paidAmount && (
                              <p className="text-xs text-destructive">
                                {step5Errors.paidAmount}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="pay-proof">
                            Bukti transfer (JPG, PNG, WebP, atau PDF maks. 5 MB)
                          </Label>
                          <div className="rounded-lg border bg-background p-4">
                            <input
                              id="pay-proof"
                              type="file"
                              accept="image/jpeg,image/png,image/webp,application/pdf"
                              className="sr-only"
                              onChange={(e) =>
                                handleProofFileSelect(e.target.files?.[0])
                              }
                            />
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="text-sm">
                                {proofFile ? (
                                  <span className="font-medium text-foreground">
                                    {proofFile.name} (
                                    {Math.max(
                                      1,
                                      Math.round(proofFile.size / 1024),
                                    )}{" "}
                                    KB
                                    {proofResized
                                      ? " · dikecilkan otomatis"
                                      : ""}
                                    )
                                  </span>
                                ) : (
                                  <span className="text-muted-foreground">
                                    Belum ada berkas bukti transfer yang dipilih
                                  </span>
                                )}
                              </div>
                              <label
                                htmlFor="pay-proof"
                                className="inline-flex min-h-11 items-center gap-2 rounded-md border bg-card px-4 text-xs font-medium hover:bg-muted"
                              >
                                <Upload className="size-3.5" aria-hidden="true" />
                                <span>Pilih berkas bukti bayar</span>
                              </label>
                            </div>
                          </div>
                          {step5Errors.proof && (
                            <p className="text-xs text-destructive">
                              {step5Errors.proof}
                            </p>
                          )}
                        </div>

                        <div className="flex justify-end border-t pt-4">
                          <Button
                            type="button"
                            size="lg"
                            disabled={busy}
                            onClick={handleSubmitPayment}
                            className="min-h-11"
                          >
                            {busy && (
                              <LoaderCircle
                                className="size-4 animate-spin"
                                aria-hidden="true"
                              />
                            )}
                            {team.paymentStatus === "perlu_revisi"
                              ? "Kirim ulang bukti pembayaran"
                              : "Kirim bukti pembayaran"}
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </Button>
                        </div>
                      </div>
                    )}
                </div>
              </section>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: RINGKASAN TIM, STATUS GANDA, REVISI & GRUP KOMUNITAS            */}
      {/* ===================================================================== */}
      {activeTab === "status" && (
        <div className="space-y-6">
          {!team ? (
            <div className="rounded-xl border bg-card p-8 text-center">
              <p className="text-base font-medium">
                Tim Anda belum memilih cabang lomba
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Mulai dari Langkah 01 untuk mengunci cabang lomba dan melihat
                ringkasan status serta tautan grup komunitas.
              </p>
              <Button
                type="button"
                onClick={() => {
                  setActiveTab("wizard");
                  setActiveStep(1);
                }}
                className="mt-5 min-h-11"
              >
                Mulai langkah 01
              </Button>
            </div>
          ) : (
            <>
              {/* Community group card — shown only once team is registered */}
              {team.competition?.communityGroupUrl && (
                <section className="rounded-xl border bg-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs text-muted-foreground">
                        Grup komunitas cabang lomba
                      </span>
                      <h2 className="mt-1 text-lg font-semibold">
                        Grup resmi {team.competition.name}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Bergabung ke grup komunitas cabang lomba Anda untuk
                        koordinasi Technical Meeting dan kabar lanjutan.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          copyText(
                            "grup",
                            team.competition?.communityGroupUrl || "",
                          )
                        }
                        className="min-h-11"
                      >
                        {copiedKey === "grup" ? (
                          <Check className="size-4 text-primary" aria-hidden="true" />
                        ) : (
                          <Copy className="size-4" aria-hidden="true" />
                        )}
                        <span>
                          {copiedKey === "grup"
                            ? "Tautan grup disalin"
                            : "Salin tautan"}
                        </span>
                      </Button>
                      <Button asChild className="min-h-11">
                        <a
                          href={team.competition.communityGroupUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>Buka grup</span>
                          <ExternalLink className="size-4" aria-hidden="true" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </section>
              )}

              {/* Detailed inline revision & document status */}
              <section className="rounded-xl border bg-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                  <div>
                    <h2 className="text-lg font-semibold">
                      Rincian anggota dan pemeriksaan berkas
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {team.institution || "Institusi belum diisi"} ·{" "}
                      {team.memberCount} anggota
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setActiveTab("wizard");
                      setActiveStep(4);
                    }}
                    className="min-h-11"
                  >
                    Buka halaman berkas
                  </Button>
                </div>

                {team.documentsNote && (
                  <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                    <strong>Catatan panitia untuk berkas tim:</strong>{" "}
                    {team.documentsNote}
                  </div>
                )}

                <div className="mt-5 divide-y">
                  {team.members.map((m) => (
                    <div key={m.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-medium">
                          {m.position}. {m.fullName || "(Belum diisi)"}{" "}
                          {m.isLeader ? "· Ketua tim" : ""}
                        </p>
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          {m.documents.length}/{DOCUMENT_TYPES.length} berkas
                        </span>
                      </div>
                      {m.documents.some((d) => d.adminNote) && (
                        <ul className="mt-2 space-y-1.5">
                          {m.documents
                            .filter((d) => d.adminNote)
                            .map((d) => (
                              <li
                                key={d.id}
                                className="rounded-md border border-destructive/25 bg-destructive/5 px-3 py-2 text-xs text-destructive"
                              >
                                <strong>
                                  {
                                    DOCUMENT_TYPES.find(
                                      (t) => t.id === d.docType,
                                    )?.label
                                  }
                                  :
                                </strong>{" "}
                                {d.adminNote}
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Payment proof summary */}
              <section className="rounded-xl border bg-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                  <div>
                    <h2 className="text-lg font-semibold">
                      Rincian bukti pembayaran
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Status pembayaran diperiksa terpisah dari berkas anggota
                    </p>
                  </div>
                  <StatusBadge status={team.paymentStatus} />
                </div>

                {team.payment ? (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm">
                    <div className="space-y-1">
                      <p>
                        Pengirim: <strong>{team.payment.senderName}</strong> (
                        {team.payment.senderBank})
                      </p>
                      <p className="font-mono text-xs text-muted-foreground tabular-nums">
                        Tanggal: {team.payment.paidDate} · Nominal:{" "}
                        {formatFee(
                          team.payment.paidAmount,
                          team.payment.currency,
                        )}
                      </p>
                      {team.payment.adminNote && (
                        <p className="mt-2 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive">
                          <strong>Catatan panitia:</strong>{" "}
                          {team.payment.adminNote}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button asChild variant="outline" className="min-h-11">
                        <a
                          href={team.payment.proofFileUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FileText className="size-4" aria-hidden="true" />
                          <span>Lihat bukti bayar</span>
                        </a>
                      </Button>
                      {team.paymentStatus === "perlu_revisi" && (
                        <Button
                          type="button"
                          onClick={() => {
                            setActiveTab("wizard");
                            setActiveStep(5);
                          }}
                          className="min-h-11"
                        >
                          Perbaiki pembayaran
                        </Button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
                    <span>Bukti pembayaran belum dikirim.</span>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={maxUnlockedStep < 5}
                      onClick={() => {
                        setActiveTab("wizard");
                        setActiveStep(5);
                      }}
                      className="min-h-11"
                    >
                      Buka langkah pembayaran
                    </Button>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: PENGUMUMAN, JADWAL LOMBA, & KABAR NOTIFIKASI                    */}
      {/* ===================================================================== */}
      {activeTab === "info" && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Announcements */}
          <section className="rounded-xl border bg-card p-6">
            <div className="flex items-center gap-2 border-b pb-4">
              <Pin className="size-4 text-muted-foreground" aria-hidden="true" />
              <h2 className="text-lg font-semibold">Pengumuman panitia</h2>
            </div>

            {data.announcements.length === 0 ? (
              <p className="mt-6 text-sm text-muted-foreground">
                Belum ada pengumuman dari panitia untuk saat ini.
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {data.announcements.map((ann) => (
                  <article
                    key={ann.id}
                    className={cn(
                      "rounded-lg border p-4",
                      ann.isPinned ? "border-primary/40 bg-primary/5" : "bg-background",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">
                        {ann.isPinned ? "Penting · Disematkan" : "Kabar resmi"}
                        {ann.competitionId ? " · Khusus cabang" : " · Umum"}
                      </span>
                      <span className="font-mono tabular-nums">
                        {new Date(ann.publishedAt).toLocaleDateString("id-ID")}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold">{ann.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {ann.body}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Schedule timeline */}
          <section className="rounded-xl border bg-card p-6">
            <div className="flex items-center gap-2 border-b pb-4">
              <Calendar
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <h2 className="text-lg font-semibold">Jadwal tahapan lomba</h2>
            </div>

            {data.schedules.length === 0 ? (
              <p className="mt-6 text-sm text-muted-foreground">
                Jadwal tahapan lomba belum diterbitkan.
              </p>
            ) : (
              <ol className="mt-4 space-y-4">
                {data.schedules.map((sch, idx) => (
                  <li
                    key={sch.id}
                    className="flex items-start gap-3.5 rounded-lg border bg-background p-4"
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded border bg-muted font-mono text-xs tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="font-mono text-xs text-muted-foreground tabular-nums">
                        {new Date(sch.startAt).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                        {sch.endAt
                          ? ` — ${new Date(sch.endAt).toLocaleDateString(
                              "id-ID",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )}`
                          : ""}
                      </p>
                      <h3 className="mt-1 text-sm font-semibold">
                        {sch.title}
                      </h3>
                      {sch.description && (
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {sch.description}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>

          {/* Automated notifications inbox */}
          <section className="rounded-xl border bg-card p-6 lg:col-span-2">
            <div className="flex items-center gap-2 border-b pb-4">
              <Bell className="size-4 text-muted-foreground" aria-hidden="true" />
              <h2 className="text-lg font-semibold">
                Riwayat kabar status otomatis (Email & WhatsApp)
              </h2>
            </div>

            {data.notifications.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                Belum ada riwayat kabar perubahan status untuk tim Anda.
              </p>
            ) : (
              <div className="mt-4 divide-y">
                {data.notifications.map((n) => (
                  <div key={n.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-mono uppercase">{n.channel}</span>
                      <span className="font-mono tabular-nums">
                        {new Date(n.createdAt).toLocaleString("id-ID")} ·{" "}
                        {n.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium">{n.subject}</p>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                      {n.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function buildMemberForms(
  team: TeamData | null,
  profile: { name: string; email: string; phone: string },
) {
  const count = team?.memberCount || 3;
  const rows: Array<{
    position: number;
    fullName: string;
    email: string;
    phone: string;
  }> = [];
  for (let pos = 1; pos <= 5; pos++) {
    const found = team?.members.find((m) => m.position === pos);
    if (pos === 1) {
      rows.push({
        position: 1,
        fullName: profile.name,
        email: profile.email,
        phone: found?.phone || profile.phone || "",
      });
    } else {
      rows.push({
        position: pos,
        fullName: found?.fullName || "",
        email: found?.email || "",
        phone: found?.phone || "",
      });
    }
  }
  return rows.slice(0, Math.max(count, 5));
}

function updateMemberField(
  setter: React.Dispatch<
    React.SetStateAction<
      Array<{ position: number; fullName: string; email: string; phone: string }>
    >
  >,
  position: number,
  key: "fullName" | "email" | "phone",
  value: string,
) {
  setter((prev) =>
    prev.map((row) =>
      row.position === position ? { ...row, [key]: value } : row,
    ),
  );
}
