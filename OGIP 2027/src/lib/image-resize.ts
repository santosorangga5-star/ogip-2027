"use client";

const MAX_DIMENSION = 1600;
const TARGET_MAX_BYTES = 4.5 * 1024 * 1024;

/**
 * Automatically resizes and compresses large JPEG/PNG/WebP images in the browser
 * so participants uploading camera photos never hit the 5 MB limit.
 * PDF files are returned untouched.
 */
export async function prepareUploadFile(file: File): Promise<{
  file: File;
  wasResized: boolean;
}> {
  if (file.type === "application/pdf") {
    return { file, wasResized: false };
  }
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    return { file, wasResized: false };
  }
  // Keep small images untouched if already compact
  if (file.size <= 900 * 1024) {
    return { file, wasResized: false };
  }

  try {
    const bitmap = await createImageBitmap(file);
    const { width, height } = bitmap;
    const scale = Math.min(1, MAX_DIMENSION / Math.max(width, height));
    const targetW = Math.max(1, Math.round(width * scale));
    const targetH = Math.max(1, Math.round(height * scale));

    if (scale === 1 && file.size <= TARGET_MAX_BYTES) {
      bitmap.close();
      return { file, wasResized: false };
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return { file, wasResized: false };
    }
    ctx.drawImage(bitmap, 0, 0, targetW, targetH);
    bitmap.close();

    const outType = file.type === "image/png" ? "image/webp" : file.type;
    const ext = outType === "image/webp" ? ".webp" : ".jpg";

    const blob = await new Promise<Blob | null>((resolveBlob) =>
      canvas.toBlob(resolveBlob, outType, 0.84),
    );
    if (!blob || blob.size >= file.size) {
      return { file, wasResized: false };
    }

    const baseName = file.name.replace(/\.[^.]+$/, "");
    const resized = new File([blob], `${baseName}${ext}`, {
      type: outType,
      lastModified: Date.now(),
    });
    return { file: resized, wasResized: true };
  } catch {
    return { file, wasResized: false };
  }
}
