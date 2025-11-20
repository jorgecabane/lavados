"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${siteConfig.social.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg hover:bg-[#20BA5A] transition-colors hover:scale-110"
      aria-label="Contáctanos por WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </Link>
  );
}

