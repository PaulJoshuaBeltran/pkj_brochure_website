// Replace with your real domain (no trailing slash).
export const SITE_URL = "https://YOUR-DOMAIN.com";
export const SITE_NAME = "PKJ Xeleritas Designs & Prints";
export const SITE_DESCRIPTION =
  "Graphic design and offset printing in Pasig City: brochures, flyers, posters, packaging, office forms, and BIR-accredited invoices and receipts.";

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  image: `${SITE_URL}/data/vector_art/introduction.webp`,
  logo: `${SITE_URL}/data/vector_art/logo.webp`,
  telephone: ["+63-2-7794-2338", "+63-945-408-4106"],
  email: "pkjxeleritas@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Units 6 Paseo Alfonso, Brgy. Sta. Lucia, Ortigas Ave. Ext., Rosario",
    addressLocality: "Pasig City",
    addressRegion: "Metro Manila",
    addressCountry: "PH",
  },
};
