import { withApiPermission } from "@/lib/api";
import { exportAnyTeamsCsv } from "@/services/ogip.service";
import { adminTeamFilterSchema } from "@/validators/ogip";

export function GET(request: Request) {
  return withApiPermission(request, { ogip: ["manage"] }, async () => {
    const url = new URL(request.url);
    const filters = adminTeamFilterSchema.parse({
      competitionId: url.searchParams.get("competitionId") || undefined,
      documentsStatus: url.searchParams.get("documentsStatus") || undefined,
      paymentStatus: url.searchParams.get("paymentStatus") || undefined,
    });
    const csv = await exportAnyTeamsCsv(filters);
    const dateSlug = new Date().toISOString().slice(0, 10);
    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="peserta-ogip-2027-${dateSlug}.csv"`,
      },
    });
  });
}
