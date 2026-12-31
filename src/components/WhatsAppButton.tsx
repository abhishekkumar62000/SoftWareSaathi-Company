"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Software Saathi on WhatsApp"
      className="group fixed bottom-[74px] right-3.5 sm:bottom-5 sm:right-5 z-40 inline-flex h-11 sm:h-12 items-center gap-0 hover:gap-2 rounded-full bg-emerald-500 px-3 sm:px-3.5 hover:px-4 text-sm font-semibold text-white shadow-xl shadow-emerald-500/30 transition-all duration-300 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-[#050508]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100">
        WhatsApp Us
      </span>
    </a>
  );
}
