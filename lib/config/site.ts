export const SITE_CONFIG = {
  name: "Safari Dune Tours",
  tagline: "Discover the Magic of the Arabian Desert",
  legalName: "Safari Dune Tours",
  title: "Safari Dune Tours | Dubai Desert Safari & Adventure Tours",
  description:
    "Explore Dubai desert safari experiences with Safari Dune Tours. Discover desert adventures, dune bashing, camel rides, sunset experiences and easy booking support.",
  url: "https://safaridunetours.com",
  ogImage: "https://safaridunetours.com/images/og-image.jpg",
  logo: "/images/logo.png",
  logoEmblem: "/images/logo-emblem.png",
  
  // Brand Color Palette
  colors: {
    primaryDark: "#17120D",
    gold: "#C89B3C",
    champagne: "#E8C48A",
    cream: "#FBF7F0",
  },
  
  // Centralized Business Contact
  contact: {
    phone: "+971569137131",
    whatsapp: "+971569137131",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "infoaboutsafaridunetour@gmail.com",
    address: "Dubai, United Arab Emirates",
    supportHours: "Open Daily: 08:00 AM – 11:00 PM (GST)",
    googleMapsUrl: "https://maps.google.com/?q=Dubai+Desert+Safari",
  },

  // Trust band under the homepage hero. Any value left as null is hidden on the live site
  // (in development it shows "TODO" so the gap is visible). Fill with real, verifiable figures only.
  trust: {
    googleRating: null as number | null, // TODO: current Google rating, e.g. 4.9
    googleReviewCount: null as number | null, // TODO: number of Google reviews
    tripadvisorReviewCount: null as number | null, // TODO: number of TripAdvisor reviews
    guestsServed: null as number | null, // TODO: real number of guests served
    yearsOperating: null as number | null, // TODO: years the business has operated
    licenseNumber: null as string | null, // TODO: DTCM / DED tour operator license number
    freeCancellationHours: 24,
    // Logo assets for the trust band, e.g. "/images/logos/google.svg". Empty slots until supplied.
    logos: {
      google: null as string | null, // TODO: Google logo asset
      tripadvisor: null as string | null, // TODO: TripAdvisor logo asset
    },
  },

  // Only these packages show a discount badge and strikethrough price; every other
  // card shows a single clean price. Keep this to 2-3 slugs.
  promotions: {
    // Show a "Save X%" badge and the crossed-out price only from this discount upward;
    // smaller discounts read as cheap, so those cards show one clean price.
    discountBadgeMinPercent: 30,
  },

  social: {
    instagram: "https://www.instagram.com/safaridunetour/",
    facebook: "https://www.facebook.com/profile.php?id=61597225893442",
    tripadvisor: "https://tripadvisor.com",
  },

  // WhatsApp prefilled message templates
  whatsappTemplates: {
    general: "Hello Safari Dune Tours, I would like to know more about your desert safari packages and availability.",
    freeQuote: "Hello Safari Dune Tours, I would like to get a free quote for a Dubai desert safari.",
    packageInquiry: (packageName: string) =>
      `Hello Safari Dune Tours, I am interested in booking the "${packageName}". Could you share today's availability and details?`,
    bookingConfirmation: (reference: string, packageName: string) =>
      `Hello Safari Dune Tours, I have submitted a booking request for "${packageName}" with reference code: ${reference}. Looking forward to confirming my tour.`,
    customTour: "Hello Safari Dune Tours, I would like to request a private VIP custom desert safari experience.",
  },

  // Navigation Links
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Packages", href: "/packages" },
    { label: "Activities", href: "/activities" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reviews", href: "/reviews" },
    { label: "FAQ", href: "/faq" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};
