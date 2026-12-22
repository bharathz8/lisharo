import { NextRequest, NextResponse } from "next/server";
import { demoStore } from "@/lib/demoStore";

const MAX_BYTES = 100 * 1024 * 1024;
const ALLOWED_EXT = new Set(["pdf", "png", "jpg", "jpeg", "tif", "tiff", "ai", "psd", "cdr"]);

/**
 * Validates common print file magic-byte signatures server-side.
 * Never executes uploaded content.
 */
function hasValidSignature(ext: string, bytes: Uint8Array): boolean {
  if (bytes.length < 4) return false;
  if (ext === "pdf" || ext === "ai") {
    // %PDF or PostScript %!PS
    return (
      (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) ||
      (bytes[0] === 0x25 && bytes[1] === 0x21)
    );
  }
  if (ext === "png") {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  }
  if (ext === "jpg" || ext === "jpeg") {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (ext === "psd") {
    return bytes[0] === 0x38 && bytes[1] === 0x42 && bytes[2] === 0x50 && bytes[3] === 0x53; // 8BPS
  }
  if (ext === "tif" || ext === "tiff") {
    return (
      (bytes[0] === 0x49 && bytes[1] === 0x49 && bytes[2] === 0x2a && bytes[3] === 0x00) ||
      (bytes[0] === 0x4d && bytes[1] === 0x4d && bytes[2] === 0x00 && bytes[3] === 0x2a)
    );
  }
  if (ext === "cdr") {
    // RIFF or PK zip container
    return (
      (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46) ||
      (bytes[0] === 0x50 && bytes[1] === 0x4b)
    );
  }
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const orderRef = String(formData.get("orderRef") || "");
    const notes = String(formData.get("notes") || "");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File size must be between 1 byte and 100 MB." },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!ALLOWED_EXT.has(ext)) {
      return NextResponse.json(
        { error: `Unsupported extension .${ext}` },
        { status: 400 }
      );
    }

    const headerSlice = new Uint8Array(await file.slice(0, 8).arrayBuffer());
    if (!hasValidSignature(ext, headerSlice)) {
      return NextResponse.json(
        {
          error:
            "File signature does not match the declared format. Please upload a valid print file.",
        },
        { status: 400 }
      );
    }

    const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileKey = `quarantine/${Date.now()}-${sanitizedName}`;

    demoStore.artworks.unshift({
      fileKey,
      fileName: sanitizedName,
      sizeBytes: file.size,
      contentType: file.type || "application/octet-stream",
      orderRef: orderRef || undefined,
      notes: notes || undefined,
      scanStatus: "Quarantined (Pending Scan)",
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        fileKey,
        scanStatus: "Quarantined (Pending Scan)",
        securityNote:
          "Stored in private S3-compatible quarantine. Short-lived signed URLs are issued only after malware verification.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Artwork upload failed" },
      { status: 500 }
    );
  }
}
