import type { Metadata } from "next";
import { AdminPortal } from "@/components/ogip/admin-portal";
import { requirePermission } from "@/lib/session";
import { listAnyNotifications } from "@/services/notification.service";
import {
  listAnySettingsBundle,
  listAnyTeams,
} from "@/services/ogip.service";

export const metadata: Metadata = { title: "Dashboard Panitia OGIP 2027" };

export default async function AdminPage() {
  await requirePermission({ ogip: ["manage"] });
  const [teams, settings, notifications] = await Promise.all([
    listAnyTeams({}),
    listAnySettingsBundle(),
    listAnyNotifications({}),
  ]);

  const serialized = JSON.parse(
    JSON.stringify({
      teams,
      settings,
      notifications,
    }),
  );

  return <AdminPortal initialData={serialized} />;
}
