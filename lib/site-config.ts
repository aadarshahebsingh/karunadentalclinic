export const siteConfig = {
  name: "Karuna Dental Clinic",
  tagline: "Gentle care. Confident smiles.",
  city: "Ranchi",

  contact: {
    phone: "+919983824550",
    whatsapp: "919983824550",
    email: "hello@karunadental.com",
    address: {
      line1: "Sukla Colony, Hinoo",
      line2: "Ranchi, Jharkhand 834002",
      city: "Ranchi",
      state: "Jharkhand",
      pincode: "834002",
      country: "India",
    },
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3663.784562846101!2d85.3129598!3d23.3235334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e10000000000%3A0x0!2sHinoo%2C%20Ranchi%2C%20Jharkhand%20834002!5e0!3m2!1sen!2sin!4v1700000000000",
    googleReviewsUrl: "https://g.page/r/example/review",
  },

  businessHours: {
    weekdays: { open: "10:00", close: "19:00", label: "Mon – Fri: 10:00 AM – 7:00 PM" },
    saturday: { open: "10:00", close: "17:00", label: "Sat: 10:00 AM – 5:00 PM" },
    sunday: { label: "Sun: Closed" },
    closedDays: [0] as number[],
    slotIntervalMinutes: 30,
  },

  trustMetrics: {
    happyPatients: 10000,
    yearsExperience: 15,
    successfulTreatments: 25000,
    googleRating: 4.9,
  },

  hero: {
    eyebrow: "Best Dental Clinic in Ranchi & Hinoo",
    headline: "Where every smile receives gentle, expert care",
    subtext:
      "Experience boutique dental care in a warm, calming environment. From routine checkups to smile transformations — we're here for you.",
    trustBadges: ["15+ Years", "10,000+ Smiles", "4.9★ Google Rating"],
  },

  social: {
    instagram: "https://instagram.com/karunadental",
    facebook: "https://facebook.com/karunadental",
  },
} as const;

export type SiteConfig = typeof siteConfig;
