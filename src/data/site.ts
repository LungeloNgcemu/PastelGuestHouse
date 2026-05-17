export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  location: string;
  /** International format, digits only — used for the WhatsApp link. */
  whatsappNumber: string;
  /** Display phone number for tel: links and Contact page. */
  phoneDisplay: string;
  phoneTel: string;
  email: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    province: string;
    country: string;
    postcode: string;
  };
  /** Direct-booking URL. */
  bookingUrl: string;
  /** Promo featured next to every Book Now CTA. */
  directDiscountPct: number;
  /** Check-in window (24h "HH:MM"). */
  arrival: string;
  /** Check-out time (24h "HH:MM"). */
  departure: string;
  /** Year the property was established. */
  established: number;
  social: {
    booking?: string;
    facebook?: string;
    instagram?: string;
  };
}

export const site: SiteConfig = {
  name: "Pastel Guest House",
  shortName: "Pastel",
  tagline: "A 1903 colonial on the Berea ridge, looking out to the bay.",
  location: "Musgrave, Berea, Durban",

  whatsappNumber: "27837000189",
  phoneDisplay: "083 700 0189",
  phoneTel: "+27837000189",
  email: "stay@pastelguesthouse.co.za",

  address: {
    line1: "Musgrave, Berea",
    line2: "",
    city: "Durban",
    province: "KwaZulu-Natal",
    country: "South Africa",
    postcode: "4001",
  },

  bookingUrl: "https://wa.me/27837000189",
  directDiscountPct: 10,
  arrival: "14:00",
  departure: "10:00",
  established: 1903,

  social: {
    facebook: "https://web.facebook.com/pastel.guesthouse/",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Pre-filled WhatsApp message. */
export const whatsappHref = (() => {
  const text = encodeURIComponent(
    "Hi Pastel Guest House — I'd like to enquire about a stay.",
  );
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
})();
