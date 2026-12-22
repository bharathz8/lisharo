"use client";

import { useState, useRef } from "react";
import { Upload, FileCheck, Trash2, ShieldCheck } from "lucide-react";

const ALLOWED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".tif", ".tiff", ".ai", ".psd", ".cdr"];
const MAX_SIZE_BYTES = 100 * 1024 * 1024; // 100MB

export default function UploadArtworkPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [status, setStatus] = useState<"idle" | "uploading" | "uploaded" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [orderRef, setOrderRef] = useState("");
  const [notes, setNotes] = useState("");
  const [uploadResult, setUploadResult] = useState<{ fileKey: string; signedNote: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    setErrorMsg("");
    setStatus("idle");
    setUploadResult(null);

    const ext = "." + (file.name.split(".").pop()?.toLowerCase() || "");
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setErrorMsg(`Unsupported format (${ext}). Accepted: ${ALLOWED_EXTENSIONS.join(", ")}`);
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setErrorMsg("File exceeds maximum size of 100 MB.");
      return;
    }

    setSelectedFile(file);
    if (file.type === "image/png" || file.type === "image/jpeg") {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setStatus("uploading");
    setProgress(25);
    setErrorMsg("");

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("orderRef", orderRef);
      formData.append("notes", notes);

      setProgress(65);
      const res = await fetch("/api/artwork/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }
      setProgress(100);
      setStatus("uploaded");
      setUploadResult({ fileKey: data.fileKey, signedNote: data.securityNote });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Upload failed");
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setProgress(0);
    setStatus("idle");
    setUploadResult(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Upload Dropzone */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3">
            <p className="text-eyebrow text-muted">PRE-PRESS ARTWORK SUBMISSION</p>
            <h1 className="text-section-fluid text-charcoal">
              Upload your <span className="italic text-burgundy">artwork.</span>
            </h1>
            <p className="text-base text-muted">
              Accepted formats: PDF, PNG, JPEG, TIFF, AI, PSD, and CDR (max 100 MB).
              All files are stored in isolated private storage and verified before press.
            </p>
          </div>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files?.[0];
              if (f) handleFileSelect(f);
            }}
            className="bg-porcelain border-2 border-dashed border-border-strong p-10 text-center space-y-4"
          >
            <Upload className="w-8 h-8 text-burgundy mx-auto" strokeWidth={1.5} />
            <div>
              <p className="font-serif text-2xl text-charcoal">
                Drag and drop your print-ready file here
              </p>
              <p className="font-mono text-xs text-muted mt-1">
                PDF/X-1a, AI, PSD, CDR, TIFF, PNG, JPEG
              </p>
            </div>
            <label className="inline-block px-6 py-3 bg-charcoal text-porcelain font-display text-xs uppercase tracking-wider cursor-pointer hover:bg-burgundy transition-colors">
              <span>Browse Files</span>
              <input
                ref={inputRef}
                type="file"
                accept={ALLOWED_EXTENSIONS.join(",")}
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFileSelect(f);
                }}
              />
            </label>
          </div>

          {errorMsg && (
            <div className="p-4 bg-porcelain border border-burgundy font-mono text-xs text-burgundy">
              {errorMsg}
            </div>
          )}

          {selectedFile && (
            <div className="bg-porcelain border border-border-subtle p-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <FileCheck className="w-5 h-5 text-burgundy shrink-0" />
                  <div>
                    <p className="font-display text-sm font-medium text-charcoal">
                      {selectedFile.name}
                    </p>
                    <p className="font-mono text-xs text-muted">
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearFile}
                  aria-label="Remove selected file"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-burgundy"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>

              {previewUrl && (
                <div className="border border-border-subtle p-3 bg-ivory max-w-xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt="Safe raster preview of uploaded artwork"
                    className="w-full h-auto object-contain max-h-48"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-eyebrow text-muted block mb-1">
                    Order or Quote Reference (Optional)
                  </label>
                  <input
                    placeholder="e.g. LSH-2026-0042"
                    value={orderRef}
                    onChange={(e) => setOrderRef(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
                <div>
                  <label className="text-eyebrow text-muted block mb-1">
                    Finishing / Foil Instructions
                  </label>
                  <input
                    placeholder="e.g. Foil layer on page 2"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
              </div>

              {status === "uploading" && (
                <div className="w-full h-1.5 bg-ivory overflow-hidden">
                  <div
                    className="h-full bg-burgundy transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              {status === "uploaded" && uploadResult ? (
                <div className="p-4 bg-ivory border border-burgundy space-y-1 text-xs">
                  <p className="font-mono text-burgundy font-medium">
                    Artwork uploaded to isolated pre-press quarantine.
                  </p>
                  <p className="font-mono text-muted">Key: {uploadResult.fileKey}</p>
                  <p className="text-muted">{uploadResult.signedNote}</p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={status === "uploading"}
                  className="px-7 py-3.5 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider hover:bg-burgundy-hover transition-colors disabled:opacity-60"
                >
                  {status === "uploading" ? "Validating & Uploading..." : "Submit Artwork Securely"}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right: Bleed & Pre-Press Guidelines */}
        <aside id="guidelines" className="lg:col-span-5 bg-porcelain border border-border-subtle p-8 space-y-6 h-fit">
          <div className="flex items-center gap-2 text-burgundy">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-eyebrow">PRE-PRESS ARTWORK GUIDELINES</h2>
          </div>

          <ul className="space-y-4 text-sm text-charcoal/85">
            <li className="pb-3 border-b border-border-subtle">
              <strong className="font-display block text-charcoal">3 mm Bleed & Safe Zone</strong>
              Extend background artwork 3 mm beyond trim lines; keep text at least 4 mm inside the edge.
            </li>
            <li className="pb-3 border-b border-border-subtle">
              <strong className="font-display block text-charcoal">300 DPI Resolution</strong>
              Raster images must be at least 300 DPI at 100% final print size.
            </li>
            <li className="pb-3 border-b border-border-subtle">
              <strong className="font-display block text-charcoal">CMYK & Spot Plates</strong>
              Convert RGB colours to CMYK. Provide Foil, Emboss, and Spot UV as separate 100% K vector layers.
            </li>
            <li>
              <strong className="font-display block text-charcoal">Private Isolated Storage</strong>
              Customer files are never publicly accessible and undergo malware scanning before staff download.
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

