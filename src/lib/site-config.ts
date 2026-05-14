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
