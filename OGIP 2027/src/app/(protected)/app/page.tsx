import type { Metadata } from "next";
import { ParticipantPortal } from "@/components/ogip/participant-portal";
import { requireSession } from "@/lib/session";
import { listUserNotifications } from "@/services/notification.service";
import { getParticipantWorkspace } from "@/services/ogip.service";

export const metadata: Metadata = { title: "Portal Pendaftaran Tim" };

export default async function AppPage() {
  const { user } = await requireSession();
  const [workspace, recentNotifications] = await Promise.all([
    getParticipantWorkspace(user.id),
    listUserNotifications(user.id),
  ]);

  const serialized = JSON.parse(
    JSON.stringify({
      ...workspace,
      notifications: recentNotifications,
    }),
  );

  return <ParticipantPortal initialData={serialized} />;
}
