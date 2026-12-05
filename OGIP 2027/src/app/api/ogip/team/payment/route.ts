import { ApiError, withApiSession } from "@/lib/api";
import {
  getParticipantWorkspace,
  submitPaymentForLeader,
} from "@/services/ogip.service";
import { saveUploadedFile } from "@/services/storage.service";
import { paymentMetaSchema } from "@/validators/ogip";

export function POST(request: Request) {
  return withApiSession(request, async (session) => {
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      throw new ApiError(400, "INVALID_FORM_DATA", "Kirim form pembayaran yang valid.");
    }

    const meta = paymentMetaSchema.parse({
      senderName: String(formData.get("senderName") || ""),
      senderBank: String(formData.get("senderBank") || ""),
      paidDate: String(formData.get("paidDate") || ""),
      paidAmount: String(formData.get("paidAmount") || ""),
    });

    const file = formData.get("proof");
    if (!(file instanceof File)) {
      throw new ApiError(
        422,
        "MISSING_PROOF",
        "Unggah berkas bukti pembayaran terlebih dahulu.",
      );
    }

    const current = await getParticipantWorkspace(session.user.id);
    if (!current.team) {
      throw new ApiError(404, "TEAM_NOT_FOUND", "Pilih cabang lomba terlebih dahulu.");
    }

    const uploaded = await saveUploadedFile({
      file,
      teamId: current.team.id,
      folder: "payments",
      allowPdf: true,
    });

    const workspace = await submitPaymentForLeader({
      userId: session.user.id,
      meta,
      uploaded,
    });

    return Response.json({ data: workspace }, { status: 201 });
  });
}
