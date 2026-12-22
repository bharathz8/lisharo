/**
 * LISHARO Navigation Configuration
 * Centralized header, footer, and legal navigation links.
 */

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const HEADER_NAV: NavItem[] = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Our Story", href: "/our-story" },
  { label: "About", href: "/about" },
];

export const FOOTER_COLUMNS = {
  products: [
    { label: "Business Cards", href: "/products?category=business-cards" },
    { label: "Corporate Stationery", href: "/products?category=corporate-stationery" },
    { label: "Brochures & Flyers", href: "/products?category=brochures-and-flyers" },
    { label: "Custom Packaging", href: "/products?category=custom-packaging" },
    { label: "Wedding Invitations", href: "/products?category=wedding-invitations" },
    { label: "Books & Magazines", href: "/products?category=books-and-magazines" },
  ],
  services: [
    { label: "Offset & Digital Printing", href: "/services" },
    { label: "Foil Stamping & Embossing", href: "/services/foil-stamping-and-embossing" },
    { label: "Corporate & Bulk", href: "/corporate" },
    { label: "Industries We Serve", href: "/industries" },
    { label: "Upload Artwork", href: "/upload-artwork" },
    { label: "Request a Quote", href: "/get-quote" },
  ],
  company: [
    { label: "Our Story", href: "/our-story" },
    { label: "About LISHARO", href: "/about" },
    { label: "Infrastructure & Machinery", href: "/infrastructure" },
    { label: "Selected Work", href: "/portfolio" },
    { label: "Insights & Guides", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  support: [
    { label: "Customer Account", href: "/account" },
    { label: "Track Your Order", href: "/account/orders" },
    { label: "Saved Products", href: "/wishlist" },
    { label: "FAQs", href: "/faq" },
    { label: "Artwork Guidelines", href: "/upload-artwork#guidelines" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
} as const;

