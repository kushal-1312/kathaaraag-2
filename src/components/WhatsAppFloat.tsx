"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const whatsappNumber = "919341636400";

  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        items-center
        gap-2
        px-4
        py-3
        rounded-full
        bg-green-500
        text-white
        shadow-xl
        hover:scale-105
        transition-all
      "
    >
      <MessageCircle size={22} />
      <span className="hidden md:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}