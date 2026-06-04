"use client";

import { useState, useEffect } from "react";
import { useDeckStore, type SlideElement } from "@/lib/deck-store";
import { TEXT_PRESETS, TEMPLATE_GALLERY } from "@/lib/templates";
import { mockIcons, mockBackgrounds } from "@/lib/mock-data";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Type, Square, Circle, Search, Upload,
  Download, Trash2, AlertTriangle, RotateCcw, LayoutTemplate,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type PanelMode = "pick-template" | "edit";
type SubView   = "main" | "add-icon" | "bg-library" | "export";

const BRAND_SWATCHES = ["#00E5C8", "#FFFFFF", "#CCCCCC", "#888888", "#444444", "#000000"];

// ── Slide template mini preview ───────────────────────────────────────────────
function TemplateMini({ id, active }: { id: string; active?: boolean }) {
  const base = cn(
    "w-full aspect-video rounded-md overflow-hidden border transition-all",
    active ? "border-white" : "border-border"
  );

  if (id === "cover") return (
    <div className={base} style={{ background: "radial-gradient(ellipse at 85% 5%, rgba(255,255,255,0.1) 0%, transparent 55%), #0D1117" }}>
      <div className="p-1.5 flex flex-col justify-between h-full">
        <div className="space-y-0.5">
          <div className="flex items-center gap-0.5">
            <div className="w-1.5 h-1.5 rounded-full border border-white/60" />
            <span className="text-white text-[5px] font-bold">Overclock</span>
          </div>
          <div className="h-px bg-white/15" />
          <p className="text-[5px] font-bold" style={{ color: "#00E5C8" }}>Session 1:</p>
          <p className="text-white text-[7px] font-bold leading-none">Beyond ChatGPT</p>
          <p className="text-[5px] text-[#555]">Subtitle here</p>
        </div>
        <p className="text-[4px] font-mono" style={{ color: "#00E5C8" }}>[ TAG ]</p>
      </div>
    </div>
  );

  if (id === "advice") return (
    <div className={cn(base, "bg-black flex flex-col items-center justify-center gap-0.5 p-1")}>
      <span className="text-base leading-none">☕</span>
      <p className="text-[5px] font-bold" style={{ color: "#00E5C8" }}>Advice #1:</p>
      <p className="text-white text-[6px] font-bold text-center leading-tight max-w-[80%]">Main Message</p>
    </div>
  );

  return (
    <div className={cn(base, "bg-[#0A0A0A] flex items-center justify-center")}>
      <span className="text-[8px] text-white/20">Blank</span>
    </div>
  );
}

// ── Section label ─────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
      {children}
    </p>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function ConfigPanel() {
  const {
    slides, activeSlideId, activeElementId,
    addElement, updateElement, updateSlide, removeElement,
  } = useDeckStore();

  // Panel-level state
  const [mode, setMode]       = useState<PanelMode>("pick-template");
  const [subView, setSubView] = useState<SubView>("main");
  const [iconSearch, setIconSearch] = useState("");
  const [bgCategory, setBgCategory] = useState("all");
  const [exporting, setExporting]   = useState(false);
  const [exportPct, setExportPct]   = useState(0);
  const [exportFmt, setExportFmt]   = useState<"PDF" | "PPTX">("PDF");

  const activeSlide   = slides.find(s => s.id === activeSlideId);
  const activeElement = activeSlide?.elements.find(el => el.id === activeElementId);

  // When the active slide changes: if it already has content stay in edit,
  // otherwise reset to template pick so every new slide starts fresh.
  useEffect(() => {
    if ((activeSlide?.elements.length ?? 0) > 0) {
      setMode("edit");
    } else {
      setMode("pick-template");
    }
    setSubView("main");
  }, [activeSlideId]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Helpers ────────────────────────────────────────────────────────────────
  const updateEl = (patch: Partial<SlideElement>) => {
    if (!activeSlideId || !activeElementId) return;
    updateElement(activeSlideId, activeElementId, patch);
  };

  const deleteEl = () => {
    if (!activeSlideId || !activeElementId) return;
    removeElement(activeSlideId, activeElementId);
    toast.success("Element removed.");
  };

  const applySlideTemplate = (tmplId: string) => {
    const tmpl = TEMPLATE_GALLERY.find(t => t.id === tmplId);
    if (!tmpl || !activeSlideId) return;
    const [newSlide] = tmpl.makeSlides();
    // Update background + layout
    updateSlide(activeSlideId, { layout: newSlide.layout, background: newSlide.background });
    // Remove existing elements then add template elements
    const state = useDeckStore.getState();
    const cur = state.slides.find(s => s.id === activeSlideId);
    cur?.elements.forEach(el => state.removeElement(activeSlideId, el.id));
    newSlide.elements.forEach(({ id: _id, ...rest }) => state.addElement(activeSlideId, rest));
    setMode("edit");
    setSubView("main");
    toast.success(`"${tmpl.label}" applied.`);
  };

  const addText = (presetId?: string) => {
    if (!activeSlideId) return;
    const p = TEXT_PRESETS.find(x => x.id === presetId);
    addElement(activeSlideId, {
      type: "text", x: 80, y: 200, width: 800, height: 80,
      rotation: 0, opacity: 1, locked: false, zIndex: 10,
      content: p ? `${p.label} text here` : "Your text here",
      fontSize: p?.style.fontSize ?? 32, fontWeight: p?.style.fontWeight ?? "400",
      fontFamily: "var(--font-geist-sans), sans-serif",
      color: p?.style.color ?? "#FFFFFF",
      textAlign: p?.style.textAlign ?? "left",
    });
    toast.success("Text added — click to edit.");
  };

  const addShape = (type: "rectangle" | "circle") => {
    if (!activeSlideId) return;
    addElement(activeSlideId, {
      type: "shape",
      x: 300, y: 240, width: type === "circle" ? 120 : 360, height: type === "circle" ? 120 : 2,
      rotation: 0, opacity: type === "rectangle" ? 0.4 : 1, locked: false, zIndex: 5,
      shapeType: type, fill: "#FFFFFF",
    });
    toast.success(type === "rectangle" ? "Divider added." : "Circle added.");
  };

  const addIconEl = (ic: typeof mockIcons[0]) => {
    if (!activeSlideId) return;
    addElement(activeSlideId, {
      type: "icon", x: 380, y: 120, width: 200, height: 200,
      rotation: 0, opacity: 1, locked: false, zIndex: 5,
      content: ic.svg, color: "#FFFFFF",
    });
    toast.success(`"${ic.title}" added.`);
    setSubView("main");
  };

  const applyBg = (bg: string, label?: string) => {
    if (!activeSlideId) return;
    updateSlide(activeSlideId, { background: bg });
    toast.success(`Background${label ? ` "${label}"` : ""} applied.`);
  };

  const handleExport = () => {
    setExporting(true); setExportPct(0);
    const t = setInterval(() => setExportPct(p => {
      if (p >= 100) { clearInterval(t); setExporting(false); toast.success("Deck exported!"); return 100; }
      return p + 25;
    }), 300);
  };

  const filteredIcons = mockIcons.filter(ic =>
    ic.title.toLowerCase().includes(iconSearch.toLowerCase()) ||
    ic.tags.some(t => t.includes(iconSearch.toLowerCase()))
  );

  const bgCategories = ["all", "dark", "light", "gradient", "textured", "minimal"];
  const filteredBgs  = mockBackgrounds.filter(bg => bgCategory === "all" || bg.category === bgCategory);

  // ══════════════════════════════════════════════════════════════════════════
  // MODE: PICK TEMPLATE — shown only when slide has no template yet
  // ══════════════════════════════════════════════════════════════════════════
  if (mode === "pick-template") {
    return (
      <aside className="w-64 flex flex-col border-l border-border bg-card shrink-0">
        <div className="h-10 flex items-center px-3 border-b border-border">
          <LayoutTemplate className="h-3.5 w-3.5 text-muted-foreground mr-2" />
          <span className="text-xs font-medium">Choose Slide Template</span>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-3">
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Pick a layout for this slide. You can change it anytime.
            </p>

            {/* Template cards */}
            <div className="space-y-2">
              {TEMPLATE_GALLERY.map(tmpl => (
                <button
                  key={tmpl.id}
                  className="w-full group text-left rounded-lg border border-border bg-secondary hover:border-white/40 hover:bg-accent transition-all p-2.5 space-y-2"
                  onClick={() => applySlideTemplate(tmpl.id)}
                >
                  <TemplateMini id={tmpl.id} />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium">{tmpl.label}</p>
                      <p className="text-[10px] text-muted-foreground leading-snug mt-0.5">{tmpl.desc}</p>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0 ml-2" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </ScrollArea>
      </aside>
    );
  }

  // ══════════════════════════════════════════════════════════════════════════
  // EDIT MODE — sub views
  // ══════════════════════════════════════════════════════════════════════════

  // Sub: Icon library (from dashboard Icon Pack)
  if (subView === "add-icon") {
    return (
      <aside className="w-64 flex flex-col border-l border-border bg-card shrink-0">
        <div className="h-10 flex items-center px-3 border-b border-border gap-2 shrink-0">
          <button
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setSubView("main")}
          >
            ← Back
          </button>
          <span className="text-xs font-medium">Icon Library</span>
        </div>
        <div className="p-2 border-b border-border shrink-0">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search icons…"
              className="pl-8 h-7 text-xs bg-input"
              value={iconSearch}
              onChange={e => setIconSearch(e.target.value)}
              autoFocus
            />
          </div>
        </div>
        <ScrollArea className="flex-1 p-2">
          {filteredIcons.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-6">No icons found.</p>
          )}
          <div className="grid grid-cols-5 gap-1">
            {filteredIcons.map(ic => (
              <button
                key={ic.id}
                title={ic.title}
                className="aspect-square rounded border border-border bg-secondary hover:bg-accent transition-colors flex items-center justify-center p-1"
                onClick={() => addIconEl(ic)}
              >
                <span
                  className="w-full h-full text-foreground [&_svg]:w-full [&_svg]:h-full"
                  dangerouslySetInnerHTML={{ __html: ic.svg }}
                />
              </button>
            ))}
          </div>
        </ScrollArea>
      </aside>
    );
  }

  // Sub: Background library (from dashboard Backgrounds)
  if (subView === "bg-library") {
    return (
      <aside className="w-64 flex flex-col border-l border-border bg-card shrink-0">
        <div className="h-10 flex items-center px-3 border-b border-border gap-2 shrink-0">
          <button
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setSubView("main")}
          >
            ← Back
          </button>
          <span className="text-xs font-medium">Background Library</span>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-4">
            {/* Category filter */}
            <div className="flex flex-wrap gap-1">
              {bgCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setBgCategory(cat)}
                  className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] capitalize border transition-colors",
                    bgCategory === cat
                      ? "border-white text-white bg-accent"
                      : "border-border text-muted-foreground hover:border-white/40"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Quick solid colors */}
            <div className="space-y-1.5">
              <SectionLabel>Solid Colors</SectionLabel>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { v: "#000000", l: "Black" },
                  { v: "#0D1117", l: "Navy" },
                  { v: "#0A0A0A", l: "Charcoal" },
                  { v: "#141414", l: "Dark" },
                  { v: "#1A1A2E", l: "Slate" },
                  { v: "#262626", l: "Smoke" },
                  { v: "#F5F5F5", l: "Off-white" },
                  { v: "#FFFFFF", l: "White" },
                ].map(s => (
                  <button
                    key={s.v}
                    title={s.l}
                    className="aspect-square rounded border border-border hover:ring-1 hover:ring-ring transition-all flex items-end p-0.5"
                    style={{ background: s.v }}
                    onClick={() => { applyBg(s.v, s.l); setSubView("main"); }}
                  >
                    <span className="text-[6px] text-white/40 leading-none">{s.l}</span>
                  </button>
                ))}
              </div>
            </div>

            <Separator />

            {/* Library backgrounds */}
            <div className="space-y-1.5">
              <SectionLabel>From Library ({filteredBgs.length})</SectionLabel>
              <div className="grid grid-cols-2 gap-1.5">
                {filteredBgs.map(bg => (
                  <button
                    key={bg.id}
                    className="aspect-video rounded border border-border bg-secondary hover:border-white/40 transition-colors flex flex-col items-center justify-center gap-0.5"
                    onClick={() => { applyBg("#1A1A1A", bg.title); setSubView("main"); }}
                  >
                    <span className="text-[8px] text-muted-foreground">{bg.title}</span>
                    <span className="text-[7px] text-muted-foreground/60 capitalize">{bg.category}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </aside>
    );
  }

  // Sub: Export
  if (subView === "export") {
    return (
      <aside className="w-64 flex flex-col border-l border-border bg-card shrink-0">
        <div className="h-10 flex items-center px-3 border-b border-border gap-2 shrink-0">
          <button
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setSubView("main")}
          >
            ← Back
          </button>
          <span className="text-xs font-medium">Export Deck</span>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-3 space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs">File name</Label>
              <Input className="h-7 text-xs bg-input" defaultValue="Overclock-Deck" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Format</Label>
              <RadioGroup value={exportFmt} onValueChange={v => setExportFmt(v as "PDF" | "PPTX")} className="gap-2">
                {(["PDF", "PPTX"] as const).map(f => (
                  <div key={f} className="flex items-center gap-2">
                    <RadioGroupItem value={f} id={`fmt-${f}`} />
                    <Label htmlFor={`fmt-${f}`} className="text-xs cursor-pointer">{f}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            <Separator />
            <Alert className="border-border bg-muted">
              <AlertTriangle className="h-3.5 w-3.5" />
              <AlertDescription className="text-xs">
                Make sure all slides have content before exporting.
              </AlertDescription>
            </Alert>
            {exporting && (
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground">Exporting… {exportPct}%</p>
                <Progress value={exportPct} className="h-1.5" />
              </div>
            )}
            <button
              disabled={exporting}
              onClick={handleExport}
              className="w-full flex items-center justify-center gap-2 h-9 rounded-lg text-sm font-medium transition-opacity disabled:opacity-50"
              style={{ background: "#00E5C8", color: "#000" }}
            >
              <Download className="h-4 w-4" />
              {exporting ? "Processing…" : `Export as ${exportFmt}`}
            </button>
          </div>
        </ScrollArea>
      </aside>
    );
  }

  // ── MAIN EDIT VIEW ─────────────────────────────────────────────────────────
  return (
    <aside className="w-64 flex flex-col border-l border-border bg-card shrink-0">

      {/* Header — shows element context OR default */}
      <div className="h-10 flex items-center justify-between px-3 border-b border-border shrink-0">
        <span className="text-xs font-medium text-muted-foreground">
          {activeElement
            ? `Editing — ${activeElement.type === "text" ? "Text" : activeElement.type === "icon" ? "Icon" : "Shape"}`
            : "Edit Slide"}
        </span>
        {activeElement && (
          <button
            className="h-6 w-6 flex items-center justify-center rounded hover:bg-muted transition-colors"
            onClick={deleteEl}
            title="Delete element"
          >
            <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        )}
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-4">

          {/* ── Change Slide Template (always at top in edit mode) ── */}
          {!activeElement && (
            <button
              className="w-full flex items-center gap-2.5 p-2.5 rounded-lg border border-border bg-secondary hover:bg-accent transition-all text-left group"
              onClick={() => setMode("pick-template")}
            >
              <LayoutTemplate className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium leading-none">Change Slide Template</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Replace current layout</p>
              </div>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            </button>
          )}

          {/* ─── TEXT element selected ─── */}
          {activeElement?.type === "text" && (
            <>
              <div className="space-y-1.5">
                <SectionLabel>Text Content</SectionLabel>
                <textarea
                  className="w-full text-xs bg-input border border-border rounded-md p-2 text-foreground resize-none h-16 focus:outline-none focus:ring-1 focus:ring-ring"
                  value={activeElement.content ?? ""}
                  onChange={e => updateEl({ content: e.target.value })}
                  placeholder="Type your text…"
                />
              </div>

              <div className="space-y-1.5">
                <SectionLabel>Text Style</SectionLabel>
                <div className="grid grid-cols-2 gap-1.5">
                  {TEXT_PRESETS.map(p => (
                    <button
                      key={p.id}
                      className="text-left p-2 rounded-md border border-border bg-secondary hover:bg-accent transition-colors"
                      onClick={() => updateEl({ ...p.style })}
                    >
                      <span className="text-[10px] font-medium leading-none block mb-0.5" style={{ color: p.style.color }}>
                        {p.label}
                      </span>
                      <span className="text-[9px] text-muted-foreground">{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <SectionLabel>Color</SectionLabel>
                <div className="flex gap-1.5 flex-wrap">
                  {BRAND_SWATCHES.map(c => (
                    <button key={c} title={c}
                      className={cn("w-7 h-7 rounded border transition-all hover:ring-1 hover:ring-ring",
                        activeElement.color === c ? "ring-1 ring-white" : "border-border")}
                      style={{ background: c }}
                      onClick={() => updateEl({ color: c })}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Input type="color" value={activeElement.color ?? "#FFFFFF"}
                    className="h-7 w-10 p-0.5 bg-input border-border cursor-pointer"
                    onChange={e => updateEl({ color: e.target.value })} />
                  <span className="text-xs font-mono text-muted-foreground">{activeElement.color ?? "#FFFFFF"}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <SectionLabel>Font Size</SectionLabel>
                  <span className="text-[10px] text-muted-foreground">{activeElement.fontSize ?? 16}px</span>
                </div>
                <Slider min={8} max={120} step={2}
                  value={[activeElement.fontSize ?? 16]}
                  onValueChange={(v) => updateEl({ fontSize: Array.isArray(v) ? v[0] : v })} />
              </div>

              <div className="space-y-1.5">
                <SectionLabel>Alignment</SectionLabel>
                <div className="flex gap-1">
                  {(["left", "center", "right"] as const).map(a => (
                    <button key={a}
                      className={cn("flex-1 h-7 text-xs rounded border transition-colors",
                        activeElement.textAlign === a
                          ? "border-white bg-accent text-foreground"
                          : "border-border text-muted-foreground hover:bg-accent")}
                      onClick={() => updateEl({ textAlign: a })}
                    >
                      {a === "left" ? "⬅" : a === "center" ? "↔" : "➡"}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-[10px] text-muted-foreground text-center pt-1">
                Click empty area on slide to deselect
              </p>
            </>
          )}

          {/* ─── ICON element selected ─── */}
          {activeElement?.type === "icon" && (
            <>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <SectionLabel>Size</SectionLabel>
                  <span className="text-[10px] text-muted-foreground">{activeElement.width}px</span>
                </div>
                <Slider min={32} max={400} step={8}
                  value={[activeElement.width]}
                  onValueChange={(v) => { const n = Array.isArray(v) ? v[0] : v; updateEl({ width: n, height: n }); }} />
              </div>

              <div className="space-y-1.5">
                <SectionLabel>Color</SectionLabel>
                <div className="flex gap-1.5 flex-wrap">
                  {BRAND_SWATCHES.map(c => (
                    <button key={c}
                      className={cn("w-7 h-7 rounded border transition-all hover:ring-1 hover:ring-ring",
                        activeElement.color === c ? "ring-1 ring-white" : "border-border")}
                      style={{ background: c }}
                      onClick={() => updateEl({ color: c })}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <SectionLabel>Opacity</SectionLabel>
                  <span className="text-[10px] text-muted-foreground">{Math.round(activeElement.opacity * 100)}%</span>
                </div>
                <Slider min={0.1} max={1} step={0.05}
                  value={[activeElement.opacity]}
                  onValueChange={(v) => updateEl({ opacity: Array.isArray(v) ? v[0] : v })} />
              </div>

              <button
                className="w-full flex items-center gap-2 p-2.5 rounded-lg border border-border bg-secondary hover:bg-accent transition-colors text-left"
                onClick={() => setSubView("add-icon")}
              >
                <RotateCcw className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span className="text-xs">Replace from Icon Library</span>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground ml-auto" />
              </button>

              <p className="text-[10px] text-muted-foreground text-center pt-1">
                Click empty area on slide to deselect
              </p>
            </>
          )}

          {/* ─── SHAPE element selected ─── */}
          {activeElement?.type === "shape" && (
            <>
              <div className="space-y-1.5">
                <SectionLabel>Color</SectionLabel>
                <div className="flex gap-1.5 flex-wrap">
                  {BRAND_SWATCHES.map(c => (
                    <button key={c}
                      className={cn("w-7 h-7 rounded border transition-all hover:ring-1 hover:ring-ring",
                        activeElement.fill === c ? "ring-1 ring-white" : "border-border")}
                      style={{ background: c }}
                      onClick={() => updateEl({ fill: c })}
                    />
                  ))}
                </div>
                <Input type="color" value={activeElement.fill ?? "#FFFFFF"}
                  className="h-7 w-full p-0.5 bg-input border-border cursor-pointer"
                  onChange={e => updateEl({ fill: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <SectionLabel>Opacity</SectionLabel>
                  <span className="text-[10px] text-muted-foreground">{Math.round(activeElement.opacity * 100)}%</span>
                </div>
                <Slider min={0.05} max={1} step={0.05}
                  value={[activeElement.opacity]}
                  onValueChange={(v) => updateEl({ opacity: Array.isArray(v) ? v[0] : v })} />
              </div>
              <p className="text-[10px] text-muted-foreground text-center pt-1">
                Click empty area on slide to deselect
              </p>
            </>
          )}

          {/* ─── NO element selected — show add tools ─── */}
          {!activeElement && (
            <>
              <Separator />

              {/* Add Text */}
              <div className="space-y-1.5">
                <SectionLabel>Add Text</SectionLabel>
                <div className="space-y-1">
                  {TEXT_PRESETS.map(p => (
                    <button key={p.id}
                      className="flex items-center gap-2.5 w-full p-2 rounded-md border border-border bg-secondary hover:bg-accent transition-colors text-left"
                      onClick={() => addText(p.id)}
                    >
                      <Type className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      <div>
                        <span className="text-xs font-medium block leading-none mb-0.5" style={{ color: p.style.color }}>
                          {p.label}
                        </span>
                        <span className="text-[9px] text-muted-foreground">{p.desc}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Add from Library */}
              <div className="space-y-1.5">
                <SectionLabel>Add from Library</SectionLabel>
                <div className="space-y-1.5">
                  {/* Icon Library */}
                  <button
                    className="w-full flex items-center gap-2.5 p-2.5 rounded-lg border border-border bg-secondary hover:bg-accent transition-colors text-left group"
                    onClick={() => setSubView("add-icon")}
                  >
                    <div className="w-8 h-8 rounded border border-border bg-muted flex items-center justify-center shrink-0">
                      <span className="text-sm">◆</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium">Icon Pack</p>
                      <p className="text-[10px] text-muted-foreground">{mockIcons.length} pixel art icons</p>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  </button>

                  {/* Background Library */}
                  <button
                    className="w-full flex items-center gap-2.5 p-2.5 rounded-lg border border-border bg-secondary hover:bg-accent transition-colors text-left group"
                    onClick={() => setSubView("bg-library")}
                  >
                    <div
                      className="w-8 h-8 rounded border border-border shrink-0"
                      style={{ background: activeSlide?.background ?? "#0A0A0A" }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium">Background Library</p>
                      <p className="text-[10px] text-muted-foreground">{mockBackgrounds.length} backgrounds</p>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  </button>

                  {/* Shapes */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      className="flex flex-col items-center gap-1.5 p-3 rounded-lg border border-border bg-secondary hover:bg-accent transition-colors"
                      onClick={() => addShape("rectangle")}
                    >
                      <Square className="h-4 w-4 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">Divider</span>
                    </button>
                    <button
                      className="flex flex-col items-center gap-1.5 p-3 rounded-lg border border-border bg-secondary hover:bg-accent transition-colors"
                      onClick={() => addShape("circle")}
                    >
                      <Circle className="h-4 w-4 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">Circle</span>
                    </button>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Export */}
              <button
                className="w-full flex items-center gap-2.5 p-2.5 rounded-lg border bg-secondary hover:bg-accent transition-colors text-left"
                style={{ borderColor: "#00E5C830" }}
                onClick={() => setSubView("export")}
              >
                <Download className="h-4 w-4 shrink-0" style={{ color: "#00E5C8" }} />
                <div>
                  <p className="text-xs font-medium" style={{ color: "#00E5C8" }}>Export Deck</p>
                  <p className="text-[10px] text-muted-foreground">PDF or PPTX</p>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0 ml-auto" />
              </button>
            </>
          )}
        </div>
      </ScrollArea>
    </aside>
  );
}
