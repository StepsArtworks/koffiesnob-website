"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/siteConfig";

export function WhatsAppFloatingButton() {
  const whatsappUrl = getWhatsAppLink(
    "Hi! I'd like to book the coffee trailer for the running club."
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-green-300 md:hidden"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
