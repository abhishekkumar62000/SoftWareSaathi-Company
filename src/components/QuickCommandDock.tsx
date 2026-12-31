"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Building2,
  Home,
  Layers,
  PhoneCall,
  Rocket,
} from "lucide-react";

const dockItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Layers },
  { label: "Industries", href: "/industries", icon: Building2 },
  { label: "Clients", href: "/clients", icon: Briefcase },
  { label: "Youth", href: "/young-entrepreneurs-bihar", icon: Rocket },
  { label: "Quote", href: "/contact", icon: PhoneCall, highlight: true },
];

export function QuickCommandDock() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <nav
      aria-label="Quick navigation dock"
      className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-24px)] sm:max-w-none"
    >
      <div className="p-[1.5px] rounded-full bg-gradient-to-r from-[#FF9933]/75 via-white/50 to-[#138808]/75 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.95)]">
        <div className="flex items-center gap-1 rounded-full bg-[#060914]/92 backdrop-blur-2xl px-2 py-1.5">
          {dockItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition whitespace-nowrap ${
                  item.highlight
                    ? "bg-gradient-to-r from-[#FF9933] via-white to-[#22c55e] text-[#050712] hover:opacity-95"
                    : isActive
                    ? "bg-white/15 text-white"
                    : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
