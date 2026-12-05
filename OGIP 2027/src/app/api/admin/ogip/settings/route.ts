import { z } from "zod";
import { readJson, withApiPermission } from "@/lib/api";
import {
  applyAnySharedPrices,
  createAnyAnnouncement,
  createAnySchedule,
  deleteAnyAnnouncement,
  deleteAnySchedule,
  listAnySettingsBundle,
  updateAnyCompetitionSetting,
} from "@/services/ogip.service";
import {
  bulkSharedPriceSchema,
  createAnnouncementSchema,
  createScheduleSchema,
  updateCompetitionSettingSchema,
  uuidSchema,
} from "@/validators/ogip";

const postEnvelopeSchema = z
  .object({
    kind: z.enum(["bulk_shared_price", "announcement", "schedule"]),
    payload: z.unknown(),
  })
  .strict();

const patchCompetitionSchema = z
  .object({
    competitionId: z.string().uuid(),
    payload: z.unknown(),
  })
  .strict();

const deleteSchema = z
  .object({
    kind: z.enum(["announcement", "schedule"]),
    id: z.string().uuid(),
  })
  .strict();

export function GET(request: Request) {
  return withApiPermission(request, { ogip: ["manage"] }, async () => {
    const bundle = await listAnySettingsBundle();
    return Response.json({ data: bundle });
  });
}

export function POST(request: Request) {
  return withApiPermission(request, { ogip: ["manage"] }, async (session) => {
    const { kind, payload } = postEnvelopeSchema.parse(await readJson(request));
    if (kind === "bulk_shared_price") {
      const parsed = bulkSharedPriceSchema.parse(payload);
      await applyAnySharedPrices(session.user.id, parsed);
    } else if (kind === "announcement") {
      const parsed = createAnnouncementSchema.parse(payload);
      await createAnyAnnouncement(session.user.id, parsed);
    } else {
      const parsed = createScheduleSchema.parse(payload);
      await createAnySchedule(parsed);
    }
    const bundle = await listAnySettingsBundle();
    return Response.json({ data: bundle }, { status: 201 });
  });
}

export function PATCH(request: Request) {
  return withApiPermission(request, { ogip: ["manage"] }, async (session) => {
    const { competitionId, payload } = patchCompetitionSchema.parse(
      await readJson(request),
    );
    const parsed = updateCompetitionSettingSchema.parse(payload);
    await updateAnyCompetitionSetting(session.user.id, competitionId, parsed);
    const bundle = await listAnySettingsBundle();
    return Response.json({ data: bundle });
  });
}

export function DELETE(request: Request) {
  return withApiPermission(request, { ogip: ["manage"] }, async () => {
    const { kind, id } = deleteSchema.parse(await readJson(request));
    const cleanId = uuidSchema.parse(id);
    if (kind === "announcement") {
      await deleteAnyAnnouncement(cleanId);
    } else {
      await deleteAnySchedule(cleanId);
    }
    const bundle = await listAnySettingsBundle();
    return Response.json({ data: bundle });
  });
}
