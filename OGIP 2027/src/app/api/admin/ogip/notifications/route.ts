import { withApiPermission } from "@/lib/api";
import { listAnyNotifications } from "@/services/notification.service";
import { notificationFilterSchema } from "@/validators/ogip";

export function GET(request: Request) {
  return withApiPermission(request, { ogip: ["manage"] }, async () => {
    const url = new URL(request.url);
    const filters = notificationFilterSchema.parse({
      status: url.searchParams.get("status") || undefined,
      channel: url.searchParams.get("channel") || undefined,
    });
    const rows = await listAnyNotifications(filters);
    return Response.json({ data: rows });
  });
}
