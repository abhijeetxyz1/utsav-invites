"use client";

export interface CompressionResult {
  file: File;
  originalBytes: number;
  compressedBytes: number;
  savedPercent: number;
}

/**
 * Compresses an uploaded image in the browser using Canvas before uploading.
 * Targets maxDimension = 1280px and WebP quality 0.82 (fast on slow 4G).
 */
export async function compressImage(
  input: File,
  options?: { maxDimension?: number; quality?: number }
): Promise<CompressionResult> {
  const maxDimension = options?.maxDimension ?? 1280;
  const quality = options?.quality ?? 0.82;

  if (!input.type.startsWith("image/")) {
    return { file: input, originalBytes: input.size, compressedBytes: input.size, savedPercent: 0 };
  }

  const bitmap = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(input);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read image"));
    };
    img.src = url;
  });

  const scale = Math.min(1, maxDimension / Math.max(bitmap.naturalWidth, bitmap.naturalHeight));
  const width = Math.max(1, Math.round(bitmap.naturalWidth * scale));
  const height = Math.max(1, Math.round(bitmap.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return { file: input, originalBytes: input.size, compressedBytes: input.size, savedPercent: 0 };
  }
  ctx.drawImage(bitmap, 0, 0, width, height);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/webp", quality)
  );

  if (!blob || blob.size >= input.size) {
    return { file: input, originalBytes: input.size, compressedBytes: input.size, savedPercent: 0 };
  }

  const baseName = input.name.replace(/\.[^/.]+$/, "");
  const compressedFile = new File([blob], `${baseName}.webp`, { type: "image/webp" });
  const savedPercent = Math.round((1 - compressedFile.size / input.size) * 100);
  return {
    file: compressedFile,
    originalBytes: input.size,
    compressedBytes: compressedFile.size,
    savedPercent,
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
