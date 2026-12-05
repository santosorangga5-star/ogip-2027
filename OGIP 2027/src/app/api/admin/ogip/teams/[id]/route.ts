import { z } from "zod";
import { readJson, withApiPermission } from "@/lib/api";
import {
  changeAnyTeamCompetition,
  getAnyTeamDetail,
  verifyAnyMemberDocument,
  verifyAnyPayment,
  verifyAnyTeamDocuments,
} from "@/services/ogip.service";
import {
  adminChangeCompetitionSchema,
  uuidSchema,
  verifyDecisionSchema,
  verifyMemberDocSchema,
} from "@/validators/ogip";

const patchEnvelopeSchema = z
  .object({
    kind: z.enum([
      "verify_document",
      "verify_team_documents",
      "verify_payment",
      "change_competition",
    ]),
    payload: z.unknown(),
  })
  .strict();

export function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  return withApiPermission(request, { ogip: ["manage"] }, async () => {
    const { id } = await context.params;
    const teamId = uuidSchema.parse(id);
    const detail = await getAnyTeamDetail(teamId);
    return Response.json({ data: detail });
  });
}

export function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  return withApiPermission(request, { ogip: ["manage"] }, async (session) => {
    const { id } = await context.params;
    const teamId = uuidSchema.parse(id);
    const { kind, payload } = patchEnvelopeSchema.parse(
      await readJson(request),
    );

    if (kind === "verify_document") {
      const parsed = verifyMemberDocSchema.parse(payload);
      const updated = await verifyAnyMemberDocument(
        session.user.id,
        teamId,
        parsed,
      );
      return Response.json({ data: updated });
    }

    if (kind === "verify_team_documents") {
      const parsed = verifyDecisionSchema.parse(payload);
      const updated = await verifyAnyTeamDocuments(
        session.user.id,
        teamId,
        parsed,
      );
      return Response.json({ data: updated });
    }

    if (kind === "verify_payment") {
      const parsed = verifyDecisionSchema.parse(payload);
      const updated = await verifyAnyPayment(session.user.id, teamId, parsed);
      return Response.json({ data: updated });
    }

    const parsed = adminChangeCompetitionSchema.parse(payload);
    const updated = await changeAnyTeamCompetition(
      session.user.id,
      teamId,
      parsed.competitionId,
    );
    return Response.json({ data: updated });
  });
}
