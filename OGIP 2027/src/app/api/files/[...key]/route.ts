import { auth } from "@/lib/auth";
import { ApiError, withApiSession } from "@/lib/api";
import { canUserReadTeamFile } from "@/services/ogip.service";
import { readStoredFile } from "@/services/storage.service";
import { uuidSchema } from "@/validators/ogip";

export function GET(
  request: Request,
  context: { params: Promise<{ key: string[] }> },
) {
  return withApiSession(request, async (session) => {
    const { key } = await context.params;
    if (!Array.isArray(key) || key.length < 3) {
      throw new ApiError(404, "NOT_FOUND", "Berkas tidak ditemukan.");
    }
    const teamId = uuidSchema.parse(key[0]);

    const isOwner = await canUserReadTeamFile(session.user.id, teamId);
    if (!isOwner) {
      const { success: isAdmin } = await auth.api.userHasPermission({
        body: {
          userId: session.user.id,
          permissions: { ogip: ["manage"] },
        },
      });
      if (!isAdmin) {
        throw new ApiError(404, "NOT_FOUND", "Berkas tidak ditemukan.");
      }
    }

    const storageKey = key.join("/");
    const { buffer, mimeType } = await readStoredFile(storageKey);

    return new Response(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Content-Length": String(buffer.byteLength),
        "X-Content-Type-Options": "nosniff",
      },
    });
  });
}
