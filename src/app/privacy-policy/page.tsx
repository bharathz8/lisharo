import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { CONTACT_CONFIG } from "@/config/contact";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <header className="space-y-3 border-b border-border-subtle pb-6">
          <p className="text-eyebrow text-muted">LEGAL DRAFT · SUBJECT TO CLIENT REVIEW</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">Privacy Policy</h1>
        </header>
        <div className="space-y-6 text-sm sm:text-base text-charcoal/85 leading-relaxed">
          <p>
            {BRAND.legalName} (&ldquo;LISHARO&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) respects your privacy and
            is committed to protecting personal information and print artwork files
            shared with our Bengaluru studio.
          </p>
          <h2 className="font-serif text-2xl text-charcoal">1. Information We Collect</h2>
          <p>
            We collect contact details (name, email, phone, billing/shipping address,
            and optional GSTIN) solely to process print orders, prepare custom
            quotations, and coordinate delivery.
          </p>
          <h2 className="font-serif text-2xl text-charcoal">2. Artwork Confidentiality</h2>
          <p>
            Uploaded print-ready artwork files are stored in isolated private object
            storage, scanned for security, and accessed strictly by authorized
            pre-press and production staff.
          </p>
          <h2 className="font-serif text-2xl text-charcoal">3. Contact</h2>
          <p>
            For privacy inquiries, write to {CONTACT_CONFIG.email}.
          </p>
        </div>
      </div>
    </div>
  );
}

