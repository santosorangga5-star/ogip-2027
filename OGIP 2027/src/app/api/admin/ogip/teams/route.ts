import { withApiPermission } from "@/lib/api";
import { listAnyTeams } from "@/services/ogip.service";
import { adminTeamFilterSchema } from "@/validators/ogip";

export function GET(request: Request) {
  return withApiPermission(request, { ogip: ["manage"] }, async () => {
    const url = new URL(request.url);
    const filters = adminTeamFilterSchema.parse({
      competitionId: url.searchParams.get("competitionId") || undefined,
      documentsStatus: url.searchParams.get("documentsStatus") || undefined,
      paymentStatus: url.searchParams.get("paymentStatus") || undefined,
    });
    const rows = await listAnyTeams(filters);
    return Response.json({ data: rows });
  });
}
