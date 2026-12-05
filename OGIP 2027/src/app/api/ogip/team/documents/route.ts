import { ApiError, readJson, withApiSession } from "@/lib/api";
import {
  finalizeOrSaveDocumentsForLeader,
  getParticipantWorkspace,
  uploadMemberDocumentForLeader,
} from "@/services/ogip.service";
import { saveUploadedFile } from "@/services/storage.service";
import {
  docTypeSchema,
  submitDocumentsActionSchema,
  uuidSchema,
} from "@/validators/ogip";

export function POST(request: Request) {
  return withApiSession(request, async (session) => {
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      throw new ApiError(400, "INVALID_FORM_DATA", "Kirim form multipart yang valid.");
    }

    const teamMemberId = uuidSchema.parse(String(formData.get("teamMemberId") || ""));
    const docType = docTypeSchema.parse(String(formData.get("docType") || ""));
    const file = formData.get("file");
    if (!(file instanceof File)) {
      throw new ApiError(422, "MISSING_FILE", "Pilih berkas gambar terlebih dahulu.");
    }

    const current = await getParticipantWorkspace(session.user.id);
    if (!current.team) {
      throw new ApiError(404, "TEAM_NOT_FOUND", "Pilih cabang lomba terlebih dahulu.");
    }

    const uploaded = await saveUploadedFile({
      file,
      teamId: current.team.id,
      folder: "docs",
      allowPdf: false,
    });

    const workspace = await uploadMemberDocumentForLeader({
      userId: session.user.id,
      teamMemberId,
      docType,
      uploaded,
    });

    return Response.json({ data: workspace }, { status: 201 });
  });
}

export function PATCH(request: Request) {
  return withApiSession(request, async (session) => {
    const body = submitDocumentsActionSchema.parse(await readJson(request));
    const workspace = await finalizeOrSaveDocumentsForLeader(
      session.user.id,
      body.action,
    );
    return Response.json({ data: workspace });
  });
}
