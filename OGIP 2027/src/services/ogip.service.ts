import "server-only";
import { and, asc, desc, eq, inArray, isNull, or } from "drizzle-orm";
import { db } from "@/db";
import {
  announcements,
  competitions,
  memberDocuments,
  payments,
  schedules,
  teamMembers,
  teams,
  user,
  userProfiles,
  verificationLogs,
} from "@/db/schema";
import { ApiError } from "@/lib/api";
import { DEFAULT_COMPETITIONS, DOCUMENT_TYPES } from "@/lib/ogip-constants";
import { dispatchStatusNotification } from "@/services/notification.service";
import { removeStoredFile } from "@/services/storage.service";
import type {
  AdminTeamFilterInput,
  BulkSharedPriceInput,
  CreateAnnouncementInput,
  CreateScheduleInput,
  PaymentMetaInput,
  UpdateCompetitionSettingInput,
  UpdateDraftMembersInput,
  UpdateTeamInfoInput,
  UpdateTeamMembersInput,
  VerifyDecisionInput,
  VerifyMemberDocInput,
} from "@/validators/ogip";

let catalogInitialized = false;

export async function ensureOgipCatalog() {
  if (catalogInitialized) return;
  const existing = await db
    .select({ id: competitions.id })
    .from(competitions)
    .limit(1);
  if (existing.length === 0) {
    await db
      .insert(competitions)
      .values(
        DEFAULT_COMPETITIONS.map((item) => ({
          slug: item.slug,
          name: item.name,
          description: item.description,
          feeIdr: item.feeIdr,
          feeUsd: item.feeUsd,
          sharedPriceGroup: item.sharedPriceGroup,
          twibbonGuideUrl: item.twibbonGuideUrl,
          communityGroupUrl: item.communityGroupUrl,
          isActive: true,
          sortOrder: item.sortOrder,
        })),
      )
      .onConflictDoNothing();

    const existingSchedules = await db
      .select({ id: schedules.id })
      .from(schedules)
      .limit(1);
    if (existingSchedules.length === 0) {
      await db.insert(schedules).values([
        {
          title: "Pembukaan Pendaftaran Gelombang Utama OGIP 2027",
          description:
            "Pemilihan cabang lomba, pengisian data anggota tim, dan unggah 5 berkas wajib.",
          startAt: new Date("2027-01-10T01:00:00Z"),
          endAt: new Date("2027-02-20T16:59:00Z"),
        },
        {
          title: "Batas Akhir Verifikasi Berkas & Pelunasan Biaya",
          description:
            "Pastikan seluruh catatan revisi berkas maupun bukti pembayaran telah diperbaiki.",
          startAt: new Date("2027-02-21T01:00:00Z"),
          endAt: new Date("2027-02-28T16:59:00Z"),
        },
        {
          title: "Technical Meeting & Babak Penyisihan",
          description:
            "Pengarahan teknis tiap cabang lomba dan pelaksanaan seleksi tahap awal.",
          startAt: new Date("2027-03-10T01:00:00Z"),
          endAt: new Date("2027-03-25T10:00:00Z"),
        },
        {
          title: "Grand Final & Awarding Night di UPN Veteran Yogyakarta",
          description:
            "Presentasi finalis, CEO Talks, Company Visit, dan malam penganugerahan OGIP 2027.",
          startAt: new Date("2027-04-15T01:00:00Z"),
          endAt: new Date("2027-04-18T15:00:00Z"),
        },
      ]);
    }

    const existingAnnouncements = await db
      .select({ id: announcements.id })
      .from(announcements)
      .limit(1);
    if (existingAnnouncements.length === 0) {
      await db.insert(announcements).values([
        {
          title: "Panduan Resmi Pendaftaran & Berkas OGIP 2027",
          body: "Setiap akun mewakili Ketua Tim untuk 1 cabang lomba yang dikunci permanen setelah dipilih. Siapkan 5 berkas gambar (maks. 5 MB per file) untuk setiap anggota tim sebelum mengirim pendaftaran final.",
          isPinned: true,
        },
      ]);
    }
  }
  catalogInitialized = true;
}

export async function listActiveCompetitions() {
  await ensureOgipCatalog();
  return db
    .select({
      id: competitions.id,
      slug: competitions.slug,
      name: competitions.name,
      description: competitions.description,
      feeIdr: competitions.feeIdr,
      feeUsd: competitions.feeUsd,
      twibbonGuideUrl: competitions.twibbonGuideUrl,
      sortOrder: competitions.sortOrder,
    })
    .from(competitions)
    .where(eq(competitions.isActive, true))
    .orderBy(asc(competitions.sortOrder), asc(competitions.name));
}

export async function getUserProfile(userId: string) {
  const [account] = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
    })
    .from(user)
    .where(eq(user.id, userId))
    .limit(1);
  if (!account) {
    throw new ApiError(404, "USER_NOT_FOUND", "Akun pengguna tidak ditemukan.");
  }
  const [profile] = await db
    .select({ phone: userProfiles.phone })
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);

  return {
    id: account.id,
    name: account.name,
    email: account.email,
    phone: profile?.phone || "",
  };
}

export async function upsertUserProfile(userId: string, phone: string) {
  const trimmed = phone.trim();
  await db
    .insert(userProfiles)
    .values({ userId, phone: trimmed })
    .onConflictDoUpdate({
      target: userProfiles.userId,
      set: { phone: trimmed, updatedAt: new Date() },
    });

  // Keep leader member row synced if team already exists
  const [existingTeam] = await db
    .select({ id: teams.id })
    .from(teams)
    .where(eq(teams.leaderUserId, userId))
    .limit(1);
  if (existingTeam) {
    await db
      .update(teamMembers)
      .set({ phone: trimmed, updatedAt: new Date() })
      .where(
        and(
          eq(teamMembers.teamId, existingTeam.id),
          eq(teamMembers.isLeader, true),
        ),
      );
  }
  return getUserProfile(userId);
}

export async function getParticipantWorkspace(userId: string) {
  await ensureOgipCatalog();
  const profile = await getUserProfile(userId);
  const catalog = await listActiveCompetitions();

  const [team] = await db
    .select()
    .from(teams)
    .where(eq(teams.leaderUserId, userId))
    .limit(1);

  if (!team) {
    const globalAnnouncements = await db
      .select()
      .from(announcements)
      .where(isNull(announcements.competitionId))
      .orderBy(desc(announcements.isPinned), desc(announcements.publishedAt))
      .limit(10);
    const globalSchedules = await db
      .select()
      .from(schedules)
      .where(isNull(schedules.competitionId))
      .orderBy(asc(schedules.startAt))
      .limit(20);

    return {
      profile,
      competitions: catalog,
      team: null,
      announcements: globalAnnouncements,
      schedules: globalSchedules,
    };
  }

  const [comp] = await db
    .select()
    .from(competitions)
    .where(eq(competitions.id, team.competitionId))
    .limit(1);

  const members = await db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.teamId, team.id))
    .orderBy(asc(teamMembers.position));

  const memberIds = members.map((m) => m.id);
  const docs =
    memberIds.length > 0
      ? await db
          .select()
          .from(memberDocuments)
          .where(inArray(memberDocuments.teamMemberId, memberIds))
      : [];

  const [payment] = await db
    .select()
    .from(payments)
    .where(eq(payments.teamId, team.id))
    .limit(1);

  const teamAnnouncements = await db
    .select()
    .from(announcements)
    .where(
      or(
        isNull(announcements.competitionId),
        eq(announcements.competitionId, team.competitionId),
      ),
    )
    .orderBy(desc(announcements.isPinned), desc(announcements.publishedAt))
    .limit(20);

  const teamSchedules = await db
    .select()
    .from(schedules)
    .where(
      or(
        isNull(schedules.competitionId),
        eq(schedules.competitionId, team.competitionId),
      ),
    )
    .orderBy(asc(schedules.startAt))
    .limit(30);

  const activeMembers = members.filter((m) => m.position <= team.memberCount);

  return {
    profile,
    competitions: catalog,
    team: {
      ...team,
      competition: comp
        ? {
            id: comp.id,
            slug: comp.slug,
            name: comp.name,
            description: comp.description,
            feeIdr: comp.feeIdr,
            feeUsd: comp.feeUsd,
            twibbonGuideUrl: comp.twibbonGuideUrl,
            communityGroupUrl: comp.communityGroupUrl,
          }
        : null,
      members: activeMembers.map((member) => ({
        ...member,
        documents: docs.filter((d) => d.teamMemberId === member.id),
      })),
      payment: payment || null,
    },
    announcements: teamAnnouncements,
    schedules: teamSchedules,
  };
}

export async function selectCompetitionForLeader(
  userId: string,
  competitionId: string,
) {
  await ensureOgipCatalog();
  const [existing] = await db
    .select({ id: teams.id })
    .from(teams)
    .where(eq(teams.leaderUserId, userId))
    .limit(1);

  if (existing) {
    throw new ApiError(
      409,
      "COMPETITION_LOCKED",
      "Cabang lomba sudah dikunci untuk akun ini. Hubungi panitia bila perlu perubahan.",
    );
  }

  const [comp] = await db
    .select()
    .from(competitions)
    .where(
      and(eq(competitions.id, competitionId), eq(competitions.isActive, true)),
    )
    .limit(1);

  if (!comp) {
    throw new ApiError(
      404,
      "COMPETITION_NOT_FOUND",
      "Cabang lomba tidak ditemukan atau sedang tidak aktif.",
    );
  }

  const profile = await getUserProfile(userId);

  const [created] = await db
    .insert(teams)
    .values({
      leaderUserId: userId,
      competitionId: comp.id,
      memberCount: 3,
      currentStep: 2,
      documentsStatus: "draft",
      paymentStatus: "draft",
    })
    .returning();

  await db.insert(teamMembers).values([
    {
      teamId: created.id,
      userId,
      position: 1,
      isLeader: true,
      fullName: profile.name,
      email: profile.email,
      phone: profile.phone,
    },
    {
      teamId: created.id,
      position: 2,
      isLeader: false,
      fullName: "",
      email: "",
      phone: "",
    },
    {
      teamId: created.id,
      position: 3,
      isLeader: false,
      fullName: "",
      email: "",
      phone: "",
    },
  ]);

  return getParticipantWorkspace(userId);
}

export async function updateTeamInformation(
  userId: string,
  input: UpdateTeamInfoInput,
) {
  const [team] = await db
    .select()
    .from(teams)
    .where(eq(teams.leaderUserId, userId))
    .limit(1);

  if (!team) {
    throw new ApiError(
      404,
      "TEAM_NOT_FOUND",
      "Pilih cabang lomba pada Langkah 01 terlebih dahulu.",
    );
  }

  if (
    team.documentsStatus === "terverifikasi" &&
    team.paymentStatus === "lunas"
  ) {
    throw new ApiError(
      409,
      "TEAM_FINALIZED",
      "Pendaftaran tim sudah terverifikasi dan lunas.",
    );
  }

  const nextStep = input.saveAsDraft
    ? Math.max(team.currentStep, 2)
    : Math.max(team.currentStep, 3);

  await db
    .update(teams)
    .set({
      teamName: input.teamName,
      institution: input.institution,
      category: input.category,
      memberCount: input.memberCount,
      currentStep: nextStep,
      updatedAt: new Date(),
    })
    .where(and(eq(teams.id, team.id), eq(teams.leaderUserId, userId)));

  // Ensure member slots 1..memberCount exist cleanly
  const existingMembers = await db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.teamId, team.id));

  const existingPositions = new Set(existingMembers.map((m) => m.position));
  for (let pos = 1; pos <= input.memberCount; pos++) {
    if (!existingPositions.has(pos)) {
      await db.insert(teamMembers).values({
        teamId: team.id,
        position: pos,
        isLeader: pos === 1,
        fullName: "",
        email: "",
        phone: "",
      });
    }
  }

  return getParticipantWorkspace(userId);
}

export async function saveTeamMembers(
  userId: string,
  input: UpdateTeamMembersInput | UpdateDraftMembersInput,
  isDraft: boolean,
) {
  const [team] = await db
    .select()
    .from(teams)
    .where(eq(teams.leaderUserId, userId))
    .limit(1);

  if (!team) {
    throw new ApiError(
      404,
      "TEAM_NOT_FOUND",
      "Pilih cabang lomba terlebih dahulu.",
    );
  }

  if (!isDraft && (!team.teamName.trim() || !team.institution.trim())) {
    throw new ApiError(
      422,
      "STEP_LOCKED",
      "Selesaikan Langkah 02 (Informasi Tim) terlebih dahulu.",
    );
  }

  const profile = await getUserProfile(userId);

  for (const item of input.members) {
    if (item.position < 1 || item.position > team.memberCount) continue;
    const isLeader = item.position === 1;
    const fullName = isLeader ? profile.name : item.fullName.trim();
    const email = isLeader ? profile.email : item.email.trim();
    const phone = item.phone.trim() || (isLeader ? profile.phone : "");

    if (isLeader && phone && phone !== profile.phone) {
      await upsertUserProfile(userId, phone);
    }

    await db
      .insert(teamMembers)
      .values({
        teamId: team.id,
        userId: isLeader ? userId : null,
        position: item.position,
        isLeader,
        fullName,
        email,
        phone,
      })
      .onConflictDoUpdate({
        target: [teamMembers.teamId, teamMembers.position],
        set: {
          fullName,
          email,
          phone,
          updatedAt: new Date(),
        },
      });
  }

  if (!isDraft) {
    const updatedMembers = await db
      .select()
      .from(teamMembers)
      .where(eq(teamMembers.teamId, team.id));
    const active = updatedMembers.filter((m) => m.position <= team.memberCount);
    if (
      active.length < team.memberCount ||
      active.some((m) => !m.fullName.trim() || !m.email.trim() || !m.phone.trim())
    ) {
      throw new ApiError(
        422,
        "INCOMPLETE_MEMBERS",
        "Lengkapi Nama Lengkap, Email, dan Nomor WhatsApp seluruh anggota sebelum melanjutkan.",
      );
    }

    await db
      .update(teams)
      .set({
        currentStep: Math.max(team.currentStep, 4),
        updatedAt: new Date(),
      })
      .where(and(eq(teams.id, team.id), eq(teams.leaderUserId, userId)));
  }

  return getParticipantWorkspace(userId);
}

export async function uploadMemberDocumentForLeader(params: {
  userId: string;
  teamMemberId: string;
  docType: string;
  uploaded: {
    storageKey: string;
    fileUrl: string;
    fileName: string;
    fileSize: number;
    mimeType: string;
  };
}) {
  const [team] = await db
    .select()
    .from(teams)
    .where(eq(teams.leaderUserId, params.userId))
    .limit(1);

  if (!team) {
    await removeStoredFile(params.uploaded.storageKey);
    throw new ApiError(404, "TEAM_NOT_FOUND", "Tim tidak ditemukan.");
  }

  if (team.documentsStatus === "terverifikasi") {
    await removeStoredFile(params.uploaded.storageKey);
    throw new ApiError(
      409,
      "DOCUMENTS_VERIFIED",
      "Berkas tim sudah terverifikasi dan tidak dapat diubah.",
    );
  }

  const [member] = await db
    .select()
    .from(teamMembers)
    .where(
      and(
        eq(teamMembers.id, params.teamMemberId),
        eq(teamMembers.teamId, team.id),
      ),
    )
    .limit(1);

  if (!member) {
    await removeStoredFile(params.uploaded.storageKey);
    throw new ApiError(404, "MEMBER_NOT_FOUND", "Anggota tim tidak ditemukan.");
  }

  const [prevDoc] = await db
    .select()
    .from(memberDocuments)
    .where(
      and(
        eq(memberDocuments.teamMemberId, member.id),
        eq(memberDocuments.docType, params.docType),
      ),
    )
    .limit(1);

  await db
    .insert(memberDocuments)
    .values({
      teamMemberId: member.id,
      docType: params.docType,
      fileUrl: params.uploaded.fileUrl,
      storageKey: params.uploaded.storageKey,
      fileName: params.uploaded.fileName,
      fileSize: params.uploaded.fileSize,
      mimeType: params.uploaded.mimeType,
      status: "draft",
      adminNote: null,
      uploadedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: [memberDocuments.teamMemberId, memberDocuments.docType],
      set: {
        fileUrl: params.uploaded.fileUrl,
        storageKey: params.uploaded.storageKey,
        fileName: params.uploaded.fileName,
        fileSize: params.uploaded.fileSize,
        mimeType: params.uploaded.mimeType,
        status: "draft",
        adminNote: null,
        uploadedAt: new Date(),
      },
    });

  if (prevDoc?.storageKey && prevDoc.storageKey !== params.uploaded.storageKey) {
    await removeStoredFile(prevDoc.storageKey);
  }

  return getParticipantWorkspace(params.userId);
}

export async function finalizeOrSaveDocumentsForLeader(
  userId: string,
  action: "save_draft" | "submit_documents",
) {
  const [team] = await db
    .select()
    .from(teams)
    .where(eq(teams.leaderUserId, userId))
    .limit(1);

  if (!team) {
    throw new ApiError(404, "TEAM_NOT_FOUND", "Tim tidak ditemukan.");
  }

  if (action === "save_draft") {
    await db
      .update(teams)
      .set({ updatedAt: new Date() })
      .where(and(eq(teams.id, team.id), eq(teams.leaderUserId, userId)));
    return getParticipantWorkspace(userId);
  }

  if (team.documentsStatus === "menunggu_verifikasi") {
    throw new ApiError(
      409,
      "ALREADY_SUBMITTED",
      "Berkas sedang menunggu pemeriksaan panitia.",
    );
  }

  const members = await db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.teamId, team.id));
  const activeMembers = members.filter((m) => m.position <= team.memberCount);
  if (
    activeMembers.length < team.memberCount ||
    activeMembers.some((m) => !m.fullName.trim())
  ) {
    throw new ApiError(
      422,
      "INCOMPLETE_MEMBERS",
      "Lengkapi data seluruh anggota pada Langkah 03 terlebih dahulu.",
    );
  }

  const memberIds = activeMembers.map((m) => m.id);
  const docs = await db
    .select()
    .from(memberDocuments)
    .where(inArray(memberDocuments.teamMemberId, memberIds));

  const requiredCount = team.memberCount * DOCUMENT_TYPES.length;
  if (docs.length < requiredCount) {
    throw new ApiError(
      422,
      "INCOMPLETE_DOCUMENTS",
      `Masih ada berkas wajib yang belum diunggah (${docs.length}/${requiredCount} berkas).`,
    );
  }

  const stillNeedsRevision = docs.some((d) => d.status === "perlu_revisi");
  if (stillNeedsRevision) {
    throw new ApiError(
      422,
      "REVISION_NOT_REPLACED",
      "Ganti terlebih dahulu berkas yang ditandai Perlu Revisi sebelum mengirim ulang.",
    );
  }

  await db
    .update(memberDocuments)
    .set({ status: "menunggu_verifikasi" })
    .where(
      and(
        inArray(memberDocuments.teamMemberId, memberIds),
        eq(memberDocuments.status, "draft"),
      ),
    );

  await db
    .update(teams)
    .set({
      documentsStatus: "menunggu_verifikasi",
      documentsNote: null,
      currentStep: Math.max(team.currentStep, 5),
      submittedAt: team.submittedAt || new Date(),
      updatedAt: new Date(),
    })
    .where(and(eq(teams.id, team.id), eq(teams.leaderUserId, userId)));

  const [comp] = await db
    .select({ name: competitions.name })
    .from(competitions)
    .where(eq(competitions.id, team.competitionId))
    .limit(1);

  await dispatchStatusNotification({
    userId,
    teamId: team.id,
    teamName: team.teamName,
    competitionName: comp?.name || "OGIP 2027",
    event: "berkas_berubah",
    newStatus: "menunggu_verifikasi",
  });

  return getParticipantWorkspace(userId);
}

export async function submitPaymentForLeader(params: {
  userId: string;
  meta: PaymentMetaInput;
  uploaded: {
    storageKey: string;
    fileUrl: string;
    fileName: string;
    fileSize: number;
    mimeType: string;
  };
}) {
  const [team] = await db
    .select()
    .from(teams)
    .where(eq(teams.leaderUserId, params.userId))
    .limit(1);

  if (!team) {
    await removeStoredFile(params.uploaded.storageKey);
    throw new ApiError(404, "TEAM_NOT_FOUND", "Tim tidak ditemukan.");
  }

  if (team.currentStep < 5 && team.documentsStatus === "draft") {
    await removeStoredFile(params.uploaded.storageKey);
    throw new ApiError(
      422,
      "STEP_LOCKED",
      "Kirim berkas wajib pada Langkah 04 terlebih dahulu sebelum mengirim bukti pembayaran.",
    );
  }

  if (team.paymentStatus === "lunas") {
    await removeStoredFile(params.uploaded.storageKey);
    throw new ApiError(
      409,
      "PAYMENT_ALREADY_VERIFIED",
      "Pembayaran tim sudah dinyatakan lunas.",
    );
  }

  if (team.paymentStatus === "menunggu_verifikasi") {
    await removeStoredFile(params.uploaded.storageKey);
    throw new ApiError(
      409,
      "PAYMENT_PENDING",
      "Bukti pembayaran sedang menunggu pemeriksaan panitia.",
    );
  }

  const [comp] = await db
    .select()
    .from(competitions)
    .where(eq(competitions.id, team.competitionId))
    .limit(1);

  if (!comp) {
    await removeStoredFile(params.uploaded.storageKey);
    throw new ApiError(404, "COMPETITION_NOT_FOUND", "Cabang lomba tidak ditemukan.");
  }

  const currency = team.category === "international" ? "USD" : "IDR";
  const expectedAmount =
    team.category === "international" ? comp.feeUsd : comp.feeIdr;

  const [existingPayment] = await db
    .select()
    .from(payments)
    .where(eq(payments.teamId, team.id))
    .limit(1);

  await db
    .insert(payments)
    .values({
      teamId: team.id,
      expectedAmount,
      paidAmount: params.meta.paidAmount,
      currency,
      senderName: params.meta.senderName,
      senderBank: params.meta.senderBank,
      paidDate: params.meta.paidDate,
      proofFileUrl: params.uploaded.fileUrl,
      proofStorageKey: params.uploaded.storageKey,
      proofFileName: params.uploaded.fileName,
      proofFileSize: params.uploaded.fileSize,
      proofMimeType: params.uploaded.mimeType,
      status: "menunggu_verifikasi",
      adminNote: null,
    })
    .onConflictDoUpdate({
      target: payments.teamId,
      set: {
        expectedAmount,
        paidAmount: params.meta.paidAmount,
        currency,
        senderName: params.meta.senderName,
        senderBank: params.meta.senderBank,
        paidDate: params.meta.paidDate,
        proofFileUrl: params.uploaded.fileUrl,
        proofStorageKey: params.uploaded.storageKey,
        proofFileName: params.uploaded.fileName,
        proofFileSize: params.uploaded.fileSize,
        proofMimeType: params.uploaded.mimeType,
        status: "menunggu_verifikasi",
        adminNote: null,
        updatedAt: new Date(),
      },
    });

  if (
    existingPayment?.proofStorageKey &&
    existingPayment.proofStorageKey !== params.uploaded.storageKey
  ) {
    await removeStoredFile(existingPayment.proofStorageKey);
  }

  await db
    .update(teams)
    .set({
      paymentStatus: "menunggu_verifikasi",
      paymentNote: null,
      submittedAt: team.submittedAt || new Date(),
      updatedAt: new Date(),
    })
    .where(and(eq(teams.id, team.id), eq(teams.leaderUserId, params.userId)));

  await dispatchStatusNotification({
    userId: params.userId,
    teamId: team.id,
    teamName: team.teamName,
    competitionName: comp.name,
    event: "pembayaran_berubah",
    newStatus: "menunggu_verifikasi",
    amount: params.meta.paidAmount,
    currency,
  });

  return getParticipantWorkspace(params.userId);
}

export async function canUserReadTeamFile(
  userId: string,
  teamId: string,
): Promise<boolean> {
  const [owned] = await db
    .select({ id: teams.id })
    .from(teams)
    .where(and(eq(teams.id, teamId), eq(teams.leaderUserId, userId)))
    .limit(1);
  return Boolean(owned);
}

// ============================================================================
// CROSS-ACCOUNT PANITIA / ADMIN FUNCTIONS ("Any" suffix — permission guarded!)
// ============================================================================

export async function listAnyTeams(filters: AdminTeamFilterInput) {
  await ensureOgipCatalog();
  const conditions = [];
  if (filters.competitionId) {
    conditions.push(eq(teams.competitionId, filters.competitionId));
  }
  if (filters.documentsStatus) {
    conditions.push(eq(teams.documentsStatus, filters.documentsStatus));
  }
  if (filters.paymentStatus) {
    conditions.push(eq(teams.paymentStatus, filters.paymentStatus));
  }

  const rows = await db
    .select({
      id: teams.id,
      teamName: teams.teamName,
      institution: teams.institution,
      category: teams.category,
      memberCount: teams.memberCount,
      currentStep: teams.currentStep,
      documentsStatus: teams.documentsStatus,
      paymentStatus: teams.paymentStatus,
      submittedAt: teams.submittedAt,
      updatedAt: teams.updatedAt,
      competitionId: competitions.id,
      competitionName: competitions.name,
      leaderName: user.name,
      leaderEmail: user.email,
      leaderPhone: userProfiles.phone,
    })
    .from(teams)
    .innerJoin(competitions, eq(competitions.id, teams.competitionId))
    .innerJoin(user, eq(user.id, teams.leaderUserId))
    .leftJoin(userProfiles, eq(userProfiles.userId, teams.leaderUserId))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(teams.updatedAt));

  return rows;
}

export async function getAnyTeamDetail(teamId: string) {
  const [row] = await db
    .select({
      team: teams,
      competition: competitions,
      leaderName: user.name,
      leaderEmail: user.email,
      leaderPhone: userProfiles.phone,
    })
    .from(teams)
    .innerJoin(competitions, eq(competitions.id, teams.competitionId))
    .innerJoin(user, eq(user.id, teams.leaderUserId))
    .leftJoin(userProfiles, eq(userProfiles.userId, teams.leaderUserId))
    .where(eq(teams.id, teamId))
    .limit(1);

  if (!row) {
    throw new ApiError(404, "TEAM_NOT_FOUND", "Data tim tidak ditemukan.");
  }

  const members = await db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.teamId, teamId))
    .orderBy(asc(teamMembers.position));

  const memberIds = members.map((m) => m.id);
  const docs =
    memberIds.length > 0
      ? await db
          .select()
          .from(memberDocuments)
          .where(inArray(memberDocuments.teamMemberId, memberIds))
      : [];

  const [payment] = await db
    .select()
    .from(payments)
    .where(eq(payments.teamId, teamId))
    .limit(1);

  const logs = await db
    .select({
      id: verificationLogs.id,
      targetType: verificationLogs.targetType,
      targetId: verificationLogs.targetId,
      action: verificationLogs.action,
      note: verificationLogs.note,
      createdAt: verificationLogs.createdAt,
      adminName: user.name,
    })
    .from(verificationLogs)
    .innerJoin(user, eq(user.id, verificationLogs.adminId))
    .where(eq(verificationLogs.teamId, teamId))
    .orderBy(desc(verificationLogs.createdAt))
    .limit(50);

  return {
    ...row.team,
    leaderName: row.leaderName,
    leaderEmail: row.leaderEmail,
    leaderPhone: row.leaderPhone || "",
    competition: row.competition,
    members: members
      .filter((m) => m.position <= row.team.memberCount)
      .map((member) => ({
        ...member,
        documents: docs.filter((d) => d.teamMemberId === member.id),
      })),
    payment: payment || null,
    logs,
  };
}

export async function verifyAnyMemberDocument(
  adminId: string,
  teamId: string,
  input: VerifyMemberDocInput,
) {
  const detail = await getAnyTeamDetail(teamId);
  const targetDoc = detail.members
    .flatMap((m) => m.documents)
    .find((d) => d.id === input.documentId);

  if (!targetDoc) {
    throw new ApiError(404, "DOC_NOT_FOUND", "Berkas anggota tidak ditemukan.");
  }

  const nextStatus =
    input.action === "setujui" ? "terverifikasi" : "perlu_revisi";
  const note = input.action === "minta_revisi" ? input.note.trim() : null;

  await db
    .update(memberDocuments)
    .set({ status: nextStatus, adminNote: note })
    .where(eq(memberDocuments.id, targetDoc.id));

  await db.insert(verificationLogs).values({
    teamId,
    targetType: "berkas",
    targetId: targetDoc.id,
    action: input.action,
    note,
    adminId,
  });

  if (input.action === "minta_revisi") {
    await db
      .update(teams)
      .set({
        documentsStatus: "perlu_revisi",
        documentsNote: note,
        updatedAt: new Date(),
      })
      .where(eq(teams.id, teamId));

    await dispatchStatusNotification({
      userId: detail.leaderUserId,
      teamId,
      teamName: detail.teamName,
      competitionName: detail.competition.name,
      event: "berkas_berubah",
      newStatus: "perlu_revisi",
      note,
    });
  } else {
    // Check if all required documents are now terverifikasi
    const refreshed = await getAnyTeamDetail(teamId);
    const allDocs = refreshed.members.flatMap((m) => m.documents);
    const requiredTotal = refreshed.memberCount * DOCUMENT_TYPES.length;
    if (
      allDocs.length >= requiredTotal &&
      allDocs.every((d) => d.status === "terverifikasi")
    ) {
      await db
        .update(teams)
        .set({
          documentsStatus: "terverifikasi",
          documentsNote: null,
          updatedAt: new Date(),
        })
        .where(eq(teams.id, teamId));

      await dispatchStatusNotification({
        userId: detail.leaderUserId,
        teamId,
        teamName: detail.teamName,
        competitionName: detail.competition.name,
        event: "berkas_berubah",
        newStatus: "terverifikasi",
      });
    }
  }

  return getAnyTeamDetail(teamId);
}

export async function verifyAnyTeamDocuments(
  adminId: string,
  teamId: string,
  input: VerifyDecisionInput,
) {
  const detail = await getAnyTeamDetail(teamId);
  const memberIds = detail.members.map((m) => m.id);
  const nextStatus =
    input.action === "setujui" ? "terverifikasi" : "perlu_revisi";
  const note = input.action === "minta_revisi" ? input.note.trim() : null;

  if (memberIds.length > 0 && input.action === "setujui") {
    await db
      .update(memberDocuments)
      .set({ status: "terverifikasi", adminNote: null })
      .where(inArray(memberDocuments.teamMemberId, memberIds));
  }

  await db
    .update(teams)
    .set({
      documentsStatus: nextStatus,
      documentsNote: note,
      updatedAt: new Date(),
    })
    .where(eq(teams.id, teamId));

  await db.insert(verificationLogs).values({
    teamId,
    targetType: "berkas",
    targetId: teamId,
    action: input.action,
    note,
    adminId,
  });

  await dispatchStatusNotification({
    userId: detail.leaderUserId,
    teamId,
    teamName: detail.teamName,
    competitionName: detail.competition.name,
    event: "berkas_berubah",
    newStatus: nextStatus,
    note,
  });

  return getAnyTeamDetail(teamId);
}

export async function verifyAnyPayment(
  adminId: string,
  teamId: string,
  input: VerifyDecisionInput,
) {
  const detail = await getAnyTeamDetail(teamId);
  if (!detail.payment) {
    throw new ApiError(
      404,
      "PAYMENT_NOT_FOUND",
      "Tim ini belum mengunggah bukti pembayaran.",
    );
  }

  const nextStatus = input.action === "setujui" ? "lunas" : "perlu_revisi";
  const note = input.action === "minta_revisi" ? input.note.trim() : null;

  await db
    .update(payments)
    .set({
      status: nextStatus,
      adminNote: note,
      verifiedBy: adminId,
      verifiedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(payments.id, detail.payment.id));

  await db
    .update(teams)
    .set({
      paymentStatus: nextStatus,
      paymentNote: note,
      updatedAt: new Date(),
    })
    .where(eq(teams.id, teamId));

  await db.insert(verificationLogs).values({
    teamId,
    targetType: "pembayaran",
    targetId: detail.payment.id,
    action: input.action,
    note,
    adminId,
  });

  await dispatchStatusNotification({
    userId: detail.leaderUserId,
    teamId,
    teamName: detail.teamName,
    competitionName: detail.competition.name,
    event: "pembayaran_berubah",
    newStatus: nextStatus,
    note,
    amount: detail.payment.paidAmount,
    currency: detail.payment.currency === "USD" ? "USD" : "IDR",
  });

  return getAnyTeamDetail(teamId);
}

export async function changeAnyTeamCompetition(
  adminId: string,
  teamId: string,
  competitionId: string,
) {
  const [comp] = await db
    .select()
    .from(competitions)
    .where(eq(competitions.id, competitionId))
    .limit(1);
  if (!comp) {
    throw new ApiError(404, "COMPETITION_NOT_FOUND", "Cabang lomba tidak ditemukan.");
  }

  await db
    .update(teams)
    .set({ competitionId: comp.id, updatedAt: new Date() })
    .where(eq(teams.id, teamId));

  await db.insert(verificationLogs).values({
    teamId,
    targetType: "berkas",
    targetId: teamId,
    action: "setujui",
    note: `Cabang lomba diubah panitia menjadi ${comp.name}`,
    adminId,
  });

  return getAnyTeamDetail(teamId);
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? "");
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function exportAnyTeamsCsv(filters: AdminTeamFilterInput) {
  const rows = await listAnyTeams(filters);
  if (rows.length === 0) {
    throw new ApiError(
      404,
      "EMPTY_EXPORT",
      "Tidak ada data peserta yang sesuai dengan filter aktif.",
    );
  }

  const teamIds = rows.map((r) => r.id);
  const allMembers = await db
    .select()
    .from(teamMembers)
    .where(inArray(teamMembers.teamId, teamIds))
    .orderBy(asc(teamMembers.position));

  const allPayments = await db
    .select()
    .from(payments)
    .where(inArray(payments.teamId, teamIds));

  const headers = [
    "Nama Tim",
    "Cabang Lomba",
    "Institusi",
    "Kategori",
    "Jumlah Anggota",
    "Nama Ketua Tim",
    "Email Ketua Tim",
    "WhatsApp Ketua Tim",
    "Daftar Anggota",
    "Status Berkas",
    "Status Pembayaran",
    "Mata Uang",
    "Nominal Dibayar",
    "Waktu Submit",
  ];

  const lines = [headers.map(escapeCsvCell).join(",")];

  for (const row of rows) {
    const members = allMembers
      .filter((m) => m.teamId === row.id && m.position <= row.memberCount)
      .map((m) => `${m.position}. ${m.fullName} (${m.email || "-"})`)
      .join(" | ");
    const pay = allPayments.find((p) => p.teamId === row.id);

    lines.push(
      [
        row.teamName || "(Belum diisi)",
        row.competitionName,
        row.institution || "-",
        row.category === "international" ? "International" : "National",
        row.memberCount,
        row.leaderName,
        row.leaderEmail,
        row.leaderPhone || "-",
        members,
        row.documentsStatus,
        row.paymentStatus,
        pay?.currency || (row.category === "international" ? "USD" : "IDR"),
        pay?.paidAmount ?? 0,
        row.submittedAt ? row.submittedAt.toISOString() : "-",
      ]
        .map(escapeCsvCell)
        .join(","),
    );
  }

  // UTF-8 BOM so Microsoft Excel opens columns and characters cleanly
  return `\uFEFF${lines.join("\r\n")}`;
}

export async function listAnySettingsBundle() {
  await ensureOgipCatalog();
  const comps = await db
    .select()
    .from(competitions)
    .orderBy(asc(competitions.sortOrder), asc(competitions.name));
  const anns = await db
    .select()
    .from(announcements)
    .orderBy(desc(announcements.isPinned), desc(announcements.publishedAt));
  const scheds = await db
    .select()
    .from(schedules)
    .orderBy(asc(schedules.startAt));

  return {
    competitions: comps,
    announcements: anns,
    schedules: scheds,
  };
}

export async function updateAnyCompetitionSetting(
  adminId: string,
  competitionId: string,
  input: UpdateCompetitionSettingInput,
) {
  const [updated] = await db
    .update(competitions)
    .set({
      feeIdr: input.feeIdr,
      feeUsd: input.feeUsd,
      sharedPriceGroup: input.sharedPriceGroup,
      communityGroupUrl: input.communityGroupUrl,
      twibbonGuideUrl: input.twibbonGuideUrl,
      isActive: input.isActive,
      updatedBy: adminId,
      updatedAt: new Date(),
    })
    .where(eq(competitions.id, competitionId))
    .returning();

  if (!updated) {
    throw new ApiError(404, "COMPETITION_NOT_FOUND", "Cabang lomba tidak ditemukan.");
  }
  return updated;
}

export async function applyAnySharedPrices(
  adminId: string,
  input: BulkSharedPriceInput,
) {
  const updated = await db
    .update(competitions)
    .set({
      feeIdr: input.feeIdr,
      feeUsd: input.feeUsd,
      updatedBy: adminId,
      updatedAt: new Date(),
    })
    .where(eq(competitions.sharedPriceGroup, true))
    .returning({ id: competitions.id });

  if (updated.length === 0) {
    throw new ApiError(
      422,
      "NO_SHARED_GROUP",
      "Belum ada cabang lomba yang ditandai Harga Sama.",
    );
  }
  return listAnySettingsBundle();
}

export async function createAnyAnnouncement(
  adminId: string,
  input: CreateAnnouncementInput,
) {
  const [created] = await db
    .insert(announcements)
    .values({
      title: input.title,
      body: input.body,
      competitionId: input.competitionId || null,
      isPinned: input.isPinned,
      createdBy: adminId,
      publishedAt: new Date(),
    })
    .returning();
  return created;
}

export async function deleteAnyAnnouncement(id: string) {
  await db.delete(announcements).where(eq(announcements.id, id));
}

export async function createAnySchedule(input: CreateScheduleInput) {
  const startAt = new Date(input.startAt);
  if (Number.isNaN(startAt.getTime())) {
    throw new ApiError(422, "INVALID_DATE", "Format tanggal mulai tidak valid.");
  }
  const endAt = input.endAt ? new Date(input.endAt) : null;
  if (endAt && Number.isNaN(endAt.getTime())) {
    throw new ApiError(422, "INVALID_DATE", "Format tanggal selesai tidak valid.");
  }

  const [created] = await db
    .insert(schedules)
    .values({
      title: input.title,
      description: input.description || null,
      competitionId: input.competitionId || null,
      startAt,
      endAt,
    })
    .returning();
  return created;
}

export async function deleteAnySchedule(id: string) {
  await db.delete(schedules).where(eq(schedules.id, id));
}
