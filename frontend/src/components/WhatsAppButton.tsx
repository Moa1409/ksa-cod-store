"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { env } from "@/lib/env";
import { WHATSAPP_NUMBER } from "@/lib/site";

export function WhatsAppButton() {
  const pathname = usePathname();
  const number = env.whatsappNumber || WHATSAPP_NUMBER.replace(/\D+/g, "");
  if (!number) return null;
  if (
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/cod") ||
    pathname?.startsWith("/redirectlamsa") ||
    pathname?.startsWith("/ads")
  ) {
    return null;
  }

  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-20 end-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#3C2A24] text-[#F6F0E6] shadow-soft md:bottom-6"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}
