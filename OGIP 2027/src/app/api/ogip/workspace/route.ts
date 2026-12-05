import { readJson, withApiSession } from "@/lib/api";
import { listUserNotifications } from "@/services/notification.service";
import {
  getParticipantWorkspace,
  upsertUserProfile,
} from "@/services/ogip.service";
import { upsertProfileSchema } from "@/validators/ogip";

export function GET(request: Request) {
  return withApiSession(request, async (session) => {
    const [workspace, recentNotifications] = await Promise.all([
      getParticipantWorkspace(session.user.id),
      listUserNotifications(session.user.id),
    ]);
    return Response.json({
      data: {
        ...workspace,
        notifications: recentNotifications,
      },
    });
  });
}

export function PUT(request: Request) {
  return withApiSession(request, async (session) => {
    const body = upsertProfileSchema.parse(await readJson(request));
    const profile = await upsertUserProfile(session.user.id, body.phone);
    return Response.json({ data: profile });
  });
}
