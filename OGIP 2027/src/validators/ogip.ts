import { z } from "zod";
import { DOCUMENT_TYPES } from "@/lib/ogip-constants";

const docTypeIds = DOCUMENT_TYPES.map((d) => d.id) as [string, ...string[]];

export const phoneSchema = z
  .string()
  .trim()
  .min(8, "Masukkan nomor WhatsApp minimal 8 digit.")
  .max(24, "Nomor WhatsApp maksimal 24 karakter.")
  .regex(/^[+\d][\d\s()-]{6,23}$/, "Format nomor WhatsApp tidak valid.");

export const upsertProfileSchema = z
  .object({
    phone: phoneSchema,
  })
  .strict();

export const selectCompetitionSchema = z
  .object({
    competitionId: z.string().uuid("Pilih salah satu cabang lomba yang valid."),
  })
  .strict();

export const updateTeamInfoSchema = z
  .object({
    teamName: z
      .string()
      .trim()
      .min(2, "Nama tim wajib diisi (minimal 2 karakter).")
      .max(120, "Nama tim maksimal 120 karakter."),
    institution: z
      .string()
      .trim()
      .min(2, "Asal institusi atau universitas wajib diisi.")
      .max(160, "Nama institusi maksimal 160 karakter."),
    category: z.enum(["national", "international"]),
    memberCount: z.coerce.number().int().min(3).max(5),
    saveAsDraft: z.boolean().optional().default(false),
  })
  .strict();

export const memberItemSchema = z
  .object({
    position: z.number().int().min(1).max(5),
    fullName: z
      .string()
      .trim()
      .min(2, "Nama lengkap anggota wajib diisi.")
      .max(120, "Nama anggota maksimal 120 karakter."),
    email: z
      .string()
      .trim()
      .email("Masukkan alamat email anggota yang valid.")
      .max(254),
    phone: phoneSchema,
  })
  .strict();

export const updateTeamMembersSchema = z
  .object({
    members: z.array(memberItemSchema).min(1).max(5),
    saveAsDraft: z.boolean().optional().default(false),
  })
  .strict();

export const updateDraftMembersSchema = z
  .object({
    members: z
      .array(
        z
          .object({
            position: z.number().int().min(1).max(5),
            fullName: z.string().trim().max(120),
            email: z.string().trim().max(254),
            phone: z.string().trim().max(32),
          })
          .strict(),
      )
      .min(1)
      .max(5),
  })
  .strict();

export const docTypeSchema = z.enum(docTypeIds);
export const uuidSchema = z.string().uuid();

export const submitDocumentsActionSchema = z
  .object({
    action: z.enum(["save_draft", "submit_documents"]),
  })
  .strict();

export const paymentMetaSchema = z
  .object({
    senderName: z
      .string()
      .trim()
      .min(2, "Nama pemilik rekening pengirim wajib diisi.")
      .max(120),
    senderBank: z
      .string()
      .trim()
      .min(2, "Nama bank atau metode pembayaran wajib diisi.")
      .max(80),
    paidDate: z
      .string()
      .trim()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Pilih tanggal transfer yang valid."),
    paidAmount: z.coerce
      .number()
      .int()
      .positive("Masukkan nominal pembayaran yang valid."),
  })
  .strict();

export const adminTeamFilterSchema = z
  .object({
    competitionId: z.string().uuid().optional(),
    documentsStatus: z
      .enum(["draft", "menunggu_verifikasi", "perlu_revisi", "terverifikasi"])
      .optional(),
    paymentStatus: z
      .enum(["draft", "menunggu_verifikasi", "perlu_revisi", "lunas"])
      .optional(),
  })
  .strict();

export const verifyDecisionSchema = z
  .object({
    action: z.enum(["setujui", "minta_revisi"]),
    note: z.string().trim().max(1000).optional().default(""),
  })
  .strict()
  .refine(
    (val) => val.action === "setujui" || val.note.trim().length >= 3,
    {
      message: "Catatan revisi wajib diisi saat meminta perbaikan.",
      path: ["note"],
    },
  );

export const verifyMemberDocSchema = z
  .object({
    documentId: z.string().uuid(),
    action: z.enum(["setujui", "minta_revisi"]),
    note: z.string().trim().max(1000).optional().default(""),
  })
  .strict()
  .refine(
    (val) => val.action === "setujui" || val.note.trim().length >= 3,
    {
      message: "Catatan revisi wajib diisi saat meminta perbaikan berkas.",
      path: ["note"],
    },
  );

export const adminChangeCompetitionSchema = z
  .object({
    competitionId: z.string().uuid(),
  })
  .strict();

export const updateCompetitionSettingSchema = z
  .object({
    feeIdr: z.coerce.number().int().min(1000, "Biaya IDR minimal Rp 1.000.").max(100_000_000),
    feeUsd: z.coerce.number().int().min(1, "Biaya USD minimal USD 1.").max(10_000),
    sharedPriceGroup: z.boolean(),
    communityGroupUrl: z
      .string()
      .trim()
      .max(500)
      .refine(
        (v) => v === "" || /^https?:\/\/.+/.test(v),
        "Tautan grup harus diawali http:// atau https://",
      ),
    twibbonGuideUrl: z
      .string()
      .trim()
      .max(500)
      .refine(
        (v) => v === "" || /^https?:\/\/.+/.test(v),
        "Tautan panduan harus diawali http:// atau https://",
      ),
    isActive: z.boolean(),
  })
  .strict();

export const bulkSharedPriceSchema = z
  .object({
    feeIdr: z.coerce.number().int().min(1000, "Biaya IDR minimal Rp 1.000.").max(100_000_000),
    feeUsd: z.coerce.number().int().min(1, "Biaya USD minimal USD 1.").max(10_000),
  })
  .strict();

export const createAnnouncementSchema = z
  .object({
    title: z.string().trim().min(3, "Judul pengumuman minimal 3 karakter.").max(200),
    body: z.string().trim().min(5, "Isi pengumuman minimal 5 karakter.").max(5000),
    competitionId: z.string().uuid().nullable().optional().default(null),
    isPinned: z.boolean().optional().default(false),
  })
  .strict();

export const createScheduleSchema = z
  .object({
    title: z.string().trim().min(3, "Nama tahapan minimal 3 karakter.").max(200),
    description: z.string().trim().max(1000).optional().default(""),
    competitionId: z.string().uuid().nullable().optional().default(null),
    startAt: z.string().trim().min(10, "Tanggal mulai wajib diisi."),
    endAt: z.string().trim().optional().default(""),
  })
  .strict();

export const notificationFilterSchema = z
  .object({
    status: z.enum(["terkirim", "pending", "gagal"]).optional(),
    channel: z.enum(["email", "whatsapp"]).optional(),
  })
  .strict();

export type UpsertProfileInput = z.infer<typeof upsertProfileSchema>;
export type SelectCompetitionInput = z.infer<typeof selectCompetitionSchema>;
export type UpdateTeamInfoInput = z.infer<typeof updateTeamInfoSchema>;
export type UpdateTeamMembersInput = z.infer<typeof updateTeamMembersSchema>;
export type UpdateDraftMembersInput = z.infer<typeof updateDraftMembersSchema>;
export type PaymentMetaInput = z.infer<typeof paymentMetaSchema>;
export type AdminTeamFilterInput = z.infer<typeof adminTeamFilterSchema>;
export type VerifyDecisionInput = z.infer<typeof verifyDecisionSchema>;
export type VerifyMemberDocInput = z.infer<typeof verifyMemberDocSchema>;
export type UpdateCompetitionSettingInput = z.infer<typeof updateCompetitionSettingSchema>;
export type BulkSharedPriceInput = z.infer<typeof bulkSharedPriceSchema>;
export type CreateAnnouncementInput = z.infer<typeof createAnnouncementSchema>;
export type CreateScheduleInput = z.infer<typeof createScheduleSchema>;
