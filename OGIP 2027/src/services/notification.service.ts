import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { notifications, teams, user, userProfiles } from "@/db/schema";
import { env } from "@/lib/env";
import { formatFee } from "@/lib/ogip-constants";

export async function dispatchStatusNotification(params: {
  userId: string;
  teamId: string;
  teamName: string;
  competitionName: string;
  event: "berkas_berubah" | "pembayaran_berubah";
  newStatus: string;
  note?: string | null;
  amount?: number;
  currency?: "IDR" | "USD";
}) {
  const [account] = await db
    .select({
      email: user.email,
      name: user.name,
    })
    .from(user)
    .where(eq(user.id, params.userId))
    .limit(1);

  if (!account) return;

  const [profile] = await db
    .select({ phone: userProfiles.phone })
    .from(userProfiles)
    .where(eq(userProfiles.userId, params.userId))
    .limit(1);

  const summaryUrl = `${env.BETTER_AUTH_URL.replace(/\/$/, "")}/app`;
  const displayTeam = params.teamName || "Tim Anda";

  let subject = "";
  let body = "";

  if (params.event === "berkas_berubah") {
    if (params.newStatus === "terverifikasi") {
      subject = `OGIP 2027 - Berkas tim ${displayTeam} telah terverifikasi`;
      body = `Halo ${account.name}, seluruh berkas pendaftaran tim "${displayTeam}" pada cabang ${params.competitionName} sudah diperiksa dan dinyatakan Terverifikasi. Pantau jadwal dan tautan grup komunitas di: ${summaryUrl}`;
    } else if (params.newStatus === "perlu_revisi") {
      subject = `OGIP 2027 - Berkas tim ${displayTeam} memerlukan revisi`;
      body = `Halo ${account.name}, panitia meminta perbaikan pada berkas tim "${displayTeam}" (${params.competitionName}). Catatan panitia: "${params.note || "Periksa kembali kelengkapan berkas anggota."}". Silakan unggah ulang berkas yang diminta di: ${summaryUrl}`;
    } else {
      subject = `OGIP 2027 - Berkas tim ${displayTeam} menunggu verifikasi`;
      body = `Halo ${account.name}, berkas tim "${displayTeam}" (${params.competitionName}) telah diterima dan sedang menunggu pemeriksaan panitia. Pantau status pendaftaran di: ${summaryUrl}`;
    }
  } else {
    const feeText =
      params.amount && params.currency
        ? ` (${formatFee(params.amount, params.currency)})`
        : "";
    if (params.newStatus === "lunas") {
      subject = `OGIP 2027 - Pembayaran tim ${displayTeam} dinyatakan lunas`;
      body = `Halo ${account.name}, pembayaran pendaftaran tim "${displayTeam}" pada cabang ${params.competitionName}${feeText} telah diverifikasi dan dinyatakan Lunas. Buka halaman ringkasan tim dan grup komunitas di: ${summaryUrl}`;
    } else if (params.newStatus === "perlu_revisi") {
      subject = `OGIP 2027 - Pembayaran tim ${displayTeam} perlu perbaikan`;
      body = `Halo ${account.name}, bukti pembayaran tim "${displayTeam}" (${params.competitionName})${feeText} memerlukan perbaikan. Catatan panitia: "${params.note || "Periksa nominal atau kejelasan bukti transfer."}". Unggah ulang bukti pembayaran di: ${summaryUrl}`;
    } else {
      subject = `OGIP 2027 - Bukti pembayaran tim ${displayTeam} diterima`;
      body = `Halo ${account.name}, bukti pembayaran tim "${displayTeam}" (${params.competitionName})${feeText} telah diterima dan sedang menunggu verifikasi panitia. Pantau status di: ${summaryUrl}`;
    }
  }

  // Channel 1: Email (independent try/catch so failure never blocks WhatsApp)
  let emailStatus: "terkirim" | "gagal" = "terkirim";
  let emailError: string | null = null;
  try {
    const resendKey = process.env.RESEND_API_KEY;
    const resendFrom = process.env.RESEND_FROM_EMAIL;
    if (resendKey && resendFrom) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [account.email],
          subject,
          text: body,
        }),
      });
      if (!res.ok) {
        emailStatus = "gagal";
        emailError = `HTTP ${res.status} dari penyedia email`;
      }
    }
  } catch {
    emailStatus = "gagal";
    emailError = "Koneksi ke layanan email gagal";
  }

  await db.insert(notifications).values({
    userId: params.userId,
    teamId: params.teamId,
    channel: "email",
    event: params.event,
    recipient: account.email,
    subject,
    message: body,
    status: emailStatus,
    errorNote: emailError,
    sentAt: emailStatus === "terkirim" ? new Date() : null,
  });

  // Channel 2: WhatsApp (independent fallback channel)
  const phone = profile?.phone?.trim() || "";
  let waStatus: "terkirim" | "gagal" = phone ? "terkirim" : "gagal";
  let waError: string | null = phone
    ? null
    : "Nomor WhatsApp ketua tim belum tercatat";

  if (phone) {
    try {
      const waWebhook = process.env.WHATSAPP_WEBHOOK_URL;
      const waToken = process.env.WHATSAPP_API_TOKEN;
      if (waWebhook) {
        const res = await fetch(waWebhook, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(waToken ? { Authorization: waToken } : {}),
          },
          body: JSON.stringify({ target: phone, message: body }),
        });
        if (!res.ok) {
          waStatus = "gagal";
          waError = `HTTP ${res.status} dari gateway WhatsApp`;
        }
      }
    } catch {
      waStatus = "gagal";
      waError = "Koneksi ke gateway WhatsApp gagal";
    }
  }

  await db.insert(notifications).values({
    userId: params.userId,
    teamId: params.teamId,
    channel: "whatsapp",
    event: params.event,
    recipient: phone || "-",
    subject,
    message: body,
    status: waStatus,
    errorNote: waError,
    sentAt: waStatus === "terkirim" ? new Date() : null,
  });
}

export async function listUserNotifications(userId: string) {
  return db
    .select({
      id: notifications.id,
      channel: notifications.channel,
      event: notifications.event,
      recipient: notifications.recipient,
      subject: notifications.subject,
      message: notifications.message,
      status: notifications.status,
      sentAt: notifications.sentAt,
      createdAt: notifications.createdAt,
    })
    .from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt))
    .limit(20);
}

export async function listAnyNotifications(filters: {
  status?: "terkirim" | "pending" | "gagal";
  channel?: "email" | "whatsapp";
}) {
  const conditions = [];
  if (filters.status) conditions.push(eq(notifications.status, filters.status));
  if (filters.channel)
    conditions.push(eq(notifications.channel, filters.channel));

  return db
    .select({
      id: notifications.id,
      teamId: notifications.teamId,
      teamName: teams.teamName,
      leaderName: user.name,
      channel: notifications.channel,
      event: notifications.event,
      recipient: notifications.recipient,
      subject: notifications.subject,
      message: notifications.message,
      status: notifications.status,
      errorNote: notifications.errorNote,
      sentAt: notifications.sentAt,
      createdAt: notifications.createdAt,
    })
    .from(notifications)
    .innerJoin(user, eq(user.id, notifications.userId))
    .leftJoin(teams, eq(teams.id, notifications.teamId))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(notifications.createdAt))
    .limit(100);
}
