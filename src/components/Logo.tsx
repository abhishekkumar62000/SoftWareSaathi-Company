import React from "react";

interface LogoProps {
  variant?: "full" | "icon";
  theme?: "dark" | "light";
  className?: string;
}

export function Logo({
  variant = "full",
  theme = "dark",
  className = "",
}: LogoProps) {
  const textColor = theme === "dark" ? "text-white" : "text-slate-900";
  const subTextColor = theme === "dark" ? "text-zinc-400" : "text-slate-600";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white shadow-[0_0_20px_-6px_rgba(99,102,241,0.55)]">
        <img
          src="/images/logo.webp"
          alt="Software Saathi Logo"
          className="h-full w-full object-cover"
        />
      </div>

      {variant === "full" && (
        <div className="flex flex-col leading-none">
          <span className={`font-display text-lg font-bold tracking-tight ${textColor}`}>
            Software <span className="text-gradient-accent">Saathi</span>
          </span>
          <span
            className={`text-[10px] font-medium tracking-[0.14em] uppercase mt-0.5 ${subTextColor}`}
          >
            By TechSeva IT Solutions
          </span>
        </div>
      )}
    </div>
  );
}
