import { readJson, withApiSession } from "@/lib/api";
import { updateTeamInformation } from "@/services/ogip.service";
import { updateTeamInfoSchema } from "@/validators/ogip";

export function PATCH(request: Request) {
  return withApiSession(request, async (session) => {
    const body = updateTeamInfoSchema.parse(await readJson(request));
    const workspace = await updateTeamInformation(session.user.id, body);
    return Response.json({ data: workspace });
  });
}
