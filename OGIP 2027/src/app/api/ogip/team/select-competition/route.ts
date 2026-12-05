import { readJson, withApiSession } from "@/lib/api";
import { selectCompetitionForLeader } from "@/services/ogip.service";
import { selectCompetitionSchema } from "@/validators/ogip";

export function POST(request: Request) {
  return withApiSession(request, async (session) => {
    const body = selectCompetitionSchema.parse(await readJson(request));
    const workspace = await selectCompetitionForLeader(
      session.user.id,
      body.competitionId,
    );
    return Response.json({ data: workspace }, { status: 201 });
  });
}
