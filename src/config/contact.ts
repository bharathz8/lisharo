/**
 * LISHARO Contact & Studio Location Configuration
 * All values below are clearly marked sample placeholders for development.
 * Replace with verified business contact details prior to launch.
 */

export const CONTACT_CONFIG = {
  isPlaceholder: true,
  email: "studio@lisharo.example",
  corporateEmail: "corporate@lisharo.example",
  phone: "+91 80 0000 0000",
  whatsappNumber: "+91 90000 00000",
  address: {
    line1: "LISHARO Print Studio",
    line2: "Industrial & Design District (Address Pending)",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560001",
    country: "India",
  },
  hours: {
    weekdays: "Monday – Saturday, 9:30 AM – 7:00 PM IST",
    sunday: "Closed",
  },
  social: [
    { label: "Instagram", href: "https://instagram.com", handle: "@lisharoprint" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "LISHARO" },
  ],
} as const;

