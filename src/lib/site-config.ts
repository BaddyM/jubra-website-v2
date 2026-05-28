export const siteConfig = {
  name: "Jubra Educational Consults",
  shortName: "Jubra",
  tagline: "Quality learning materials from Baby Class to Primary Seven",
  description:
    "Jubra Educational Consults supplies workbooks, exams and holiday packages for learners from Baby Class to Primary Seven across Uganda.",
  whatsappNumber: "256700000000", // International format, no '+', edit me
  phoneDisplay: "+256 700 000 000",
  email: "info@jubraeducation.com",
  address: "Plot 12, Education Avenue, Kampala, Uganda",
  socials: {
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
  },
  currency: "UGX",
};

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-UG", { maximumFractionDigits: 0 }).format(n) + " " + siteConfig.currency;

/**
 * Site settings stores phone/whatsapp values as either a plain string (single
 * number, legacy) or a JSON-encoded array of strings (multiple numbers).
 * This helper normalises both shapes into a string[] so callers can render
 * a list or pick the first entry without caring about the encoding.
 */
export function parsePhoneList(value: string | undefined | null): string[] {
  if (value == null) return [];
  const trimmed = String(value).trim();
  if (trimmed === "") return [];
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((v) => String(v ?? "").trim()).filter((v) => v.length > 0);
      }
    } catch {
      // fall through to single-value handling
    }
  }
  return [trimmed];
}
