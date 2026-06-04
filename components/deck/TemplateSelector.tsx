"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { TEMPLATE_GALLERY, type TemplateId } from "@/lib/templates";
import { ChevronRight } from "lucide-react";

interface Props {
  onSelect: (id: TemplateId) => void;
}

// Mini slide preview rendered in CSS — approximates the actual slide look
function SlidePreview({ id }: { id: TemplateId }) {
  if (id === "cover") {
    return (
      <div className="relative w-full aspect-video rounded overflow-hidden bg-[#0D1117] p-3 flex flex-col justify-between select-none">
        {/* Dot radial overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_88%_8%,rgba(255,255,255,0.1)_0%,transparent_55%)]" />
        <div className="relative z-10 space-y-1.5">
          {/* Logo row */}
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full border border-white/80" />
            <span className="text-white text-[7px] font-bold tracking-wide">Overclock accelerator</span>
          </div>
          {/* Divider */}
          <div className="h-px bg-white/20 w-full" />
          {/* Teal label */}
          <p className="text-[7px] font-bold" style={{ color: "#00E5C8" }}>Session 1:</p>
          {/* Title */}
          <p className="text-white text-[10px] font-bold leading-tight">Beyond ChatGPT</p>
          {/* Subtitle */}
          <p className="text-[7px] text-[#888]">Navigating the AI Tool Landscape</p>
        </div>
        {/* Bottom tag */}
        <p className="relative z-10 text-[6px] font-mono" style={{ color: "#00E5C8" }}>[ AI OPERATIONS ]</p>
      </div>
    );
  }

  if (id === "advice") {
    return (
      <div className="relative w-full aspect-video rounded overflow-hidden bg-black flex flex-col items-center justify-center p-3 gap-1 select-none">
        {/* Icon area */}
        <div className="text-white text-2xl mb-0.5">☕</div>
        {/* Teal label */}
        <p className="text-[7px] font-bold" style={{ color: "#00E5C8" }}>Advice #1:</p>
        {/* Main text */}
        <p className="text-white text-[8px] font-bold text-center leading-tight max-w-[80%]">
          Come To Sessions Ready to Engage
        </p>
        {/* Footer */}
        <p className="absolute bottom-2 text-[5px] text-[#444]">© 2025 OVERCLOCK ACCELERATOR</p>
      </div>
    );
  }

  // Blank
  return (
    <div className="w-full aspect-video rounded overflow-hidden bg-[#0A0A0A] border border-dashed border-white/10 flex items-center justify-center select-none">
      <p className="text-[#444] text-[8px]">Kanvas Kosong</p>
    </div>
  );
}

export default function TemplateSelector({ onSelect }: Props) {
  const [hovered, setHovered] = useState<TemplateId | null>(null);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="h-14 border-b border-border flex items-center px-8">
        <span className="text-xs font-semibold tracking-widest uppercase text-foreground">
          Overclock
        </span>
        <span className="ml-3 text-xs text-muted-foreground">— Deck Builder</span>
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-3xl space-y-10">
          {/* Headline */}
          <div className="space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Mulai dari template mana?</h1>
            <p className="text-sm text-muted-foreground">
              Pilih template — kamu bisa ubah semua teks, icon, dan warna setelahnya.
            </p>
          </div>

          {/* Template grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {TEMPLATE_GALLERY.map((tmpl) => (
              <button
                key={tmpl.id}
                className={cn(
                  "group text-left rounded-xl border p-3 transition-all outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  hovered === tmpl.id
                    ? "border-white bg-accent"
                    : "border-border bg-card hover:border-white/40 hover:bg-accent"
                )}
                onMouseEnter={() => setHovered(tmpl.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onSelect(tmpl.id)}
              >
                {/* Slide preview thumbnail */}
                <SlidePreview id={tmpl.id} />

                {/* Info */}
                <div className="mt-3 space-y-1 px-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{tmpl.label}</span>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                      {tmpl.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-snug">{tmpl.desc}</p>
                </div>

                {/* CTA */}
                <div
                  className={cn(
                    "mt-3 flex items-center gap-1 text-xs font-medium transition-colors",
                    hovered === tmpl.id ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  Gunakan template ini
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </button>
            ))}
          </div>

          {/* Tip */}
          <p className="text-center text-xs text-muted-foreground">
            💡 Semua template bisa diubah bebas setelah dipilih — tidak ada yang terkunci.
          </p>
        </div>
      </div>
    </div>
  );
}
