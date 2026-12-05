import { z } from "zod";
import { readJson, withApiSession } from "@/lib/api";
import { saveTeamMembers } from "@/services/ogip.service";
import {
  updateDraftMembersSchema,
  updateTeamMembersSchema,
} from "@/validators/ogip";

const envelopeSchema = z
  .object({
    saveAsDraft: z.boolean().optional().default(false),
    members: z.array(z.unknown()),
  })
  .strict();

export function PUT(request: Request) {
  return withApiSession(request, async (session) => {
    const raw = await readJson(request);
    const envelope = envelopeSchema.parse(raw);
    if (envelope.saveAsDraft) {
      const parsed = updateDraftMembersSchema.parse({
        members: envelope.members,
      });
      const workspace = await saveTeamMembers(session.user.id, parsed, true);
      return Response.json({ data: workspace });
    }
    const parsed = updateTeamMembersSchema.parse(raw);
    const workspace = await saveTeamMembers(session.user.id, parsed, false);
    return Response.json({ data: workspace });
  });
}
