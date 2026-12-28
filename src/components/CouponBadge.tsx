"use client";

import React, { useState } from "react";
import { Check, Copy, Ticket } from "lucide-react";

export function CouponBadge({ code = "MINDSET30" }: { code?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="group inline-flex items-center gap-3 rounded-2xl border border-dashed border-amber-400/60 bg-amber-500/12 px-5 py-3 text-left transition hover:bg-amber-500/20"
    >
      <Ticket className="h-5 w-5 text-amber-300 shrink-0" />
      <div className="leading-tight">
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-200/80">
          Young Entrepreneur Offer Code
        </div>
        <div className="font-mono text-lg font-bold tracking-wider text-white">
          {code}
        </div>
      </div>
      <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-400/35 px-3 py-1 text-[11px] font-semibold text-amber-200">
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copy
          </>
        )}
      </span>
    </button>
  );
}
