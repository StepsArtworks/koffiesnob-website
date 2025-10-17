export const siteConfig = {
  brand: "Koffiesnob @ Run Club",
  tagline: "For the love of great coffee.",
  location: "Gauteng, Roodepoort, South Africa",
  whatsappPhoneInternational: "27799825039",
  email: "koffiesnob01@gmail.co.za",
  phoneDisplay: "079 982 5039",
  cappuccinoPriceZAR: 38,
  loyalty: {
    cupsPerCard: 10,
    paidCups: 9,
  },
  socials: {
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
    twitter: "https://twitter.com/",
  },
};

export function formatZAR(amount: number): string {
  return `R ${amount.toFixed(0)}`;
}

export function getWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappPhoneInternational}?text=${encodeURIComponent(message)}`;
}
