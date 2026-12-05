import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, resolve, sep } from "node:path";
import { ApiError } from "@/lib/api";

const UPLOADS_ROOT = resolve(process.cwd(), ".uploads");
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

const IMAGE_MIMES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const PAYMENT_MIMES: Record<string, string> = {
  ...IMAGE_MIMES,
  "application/pdf": ".pdf",
};

function matchesMagicBytes(buf: Buffer, mime: string): boolean {
  if (buf.length < 12) return false;
  if (mime === "image/jpeg") {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mime === "image/png") {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    );
  }
  if (mime === "image/webp") {
    return (
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (mime === "application/pdf") {
    return buf.subarray(0, 4).toString("ascii") === "%PDF";
  }
  return false;
}

function safePathFromKey(storageKey: string): string {
  const cleaned = storageKey.replace(/\\/g, "/").replace(/^\/+/, "");
  if (!cleaned || cleaned.includes("..")) {
    throw new ApiError(400, "INVALID_FILE_KEY", "Path berkas tidak valid.");
  }
  const resolved = resolve(UPLOADS_ROOT, cleaned);
  if (!resolved.startsWith(`${UPLOADS_ROOT}${sep}`)) {
    throw new ApiError(400, "INVALID_FILE_KEY", "Path berkas tidak valid.");
  }
  return resolved;
}

export async function saveUploadedFile(options: {
  file: File;
  teamId: string;
  folder: "docs" | "payments";
  allowPdf?: boolean;
}): Promise<{
  storageKey: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
}> {
  const { file, teamId, folder, allowPdf = false } = options;
  const allowed = allowPdf ? PAYMENT_MIMES : IMAGE_MIMES;
  const ext = allowed[file.type];
  if (!ext) {
    throw new ApiError(
      422,
      "UNSUPPORTED_FILE_TYPE",
      allowPdf
        ? "Format berkas wajib JPG, PNG, WebP, atau PDF."
        : "Format berkas wajib JPG, PNG, atau WebP.",
    );
  }
  if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
    throw new ApiError(
      422,
      "FILE_TOO_LARGE",
      "Ukuran berkas maksimal 5 MB per file.",
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!matchesMagicBytes(buffer, file.type)) {
    throw new ApiError(
      422,
      "CORRUPTED_FILE",
      "Isi berkas tidak sesuai dengan format yang dipilih.",
    );
  }

  const token = randomBytes(10).toString("hex");
  const storageKey = `${teamId}/${folder}/${Date.now()}-${token}${ext}`;
  const fullPath = safePathFromKey(storageKey);
  await mkdir(dirname(fullPath), { recursive: true });
  await writeFile(fullPath, buffer);

  return {
    storageKey,
    fileUrl: `/api/files/${storageKey}`,
    fileName: (file.name || `upload${ext}`).slice(0, 240),
    fileSize: buffer.byteLength,
    mimeType: file.type,
  };
}

export async function removeStoredFile(storageKey: string | null | undefined) {
  if (!storageKey) return;
  try {
    const fullPath = safePathFromKey(storageKey);
    if (existsSync(fullPath)) {
      await unlink(fullPath);
    }
  } catch {
    // Ignore missing/stale file cleanup errors.
  }
}

export async function readStoredFile(storageKey: string): Promise<{
  buffer: Buffer;
  mimeType: string;
}> {
  const fullPath = safePathFromKey(storageKey);
  if (!existsSync(fullPath)) {
    throw new ApiError(404, "NOT_FOUND", "Berkas tidak ditemukan.");
  }
  const buffer = await readFile(fullPath);
  let mimeType = "application/octet-stream";
  if (storageKey.endsWith(".jpg")) mimeType = "image/jpeg";
  else if (storageKey.endsWith(".png")) mimeType = "image/png";
  else if (storageKey.endsWith(".webp")) mimeType = "image/webp";
  else if (storageKey.endsWith(".pdf")) mimeType = "application/pdf";
  return { buffer, mimeType };
}
