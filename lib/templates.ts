import type { Slide } from "./deck-store";

// ─── Overclock Brand Template Slides ──────────────────────────────────────────

/** Template 1 — Icon + Advice Layout (ref: "Come To Sessions Ready to Engage") */
export function makeAdviceSlide(overrides?: { label?: string; title?: string; iconSvg?: string }): Slide {
  const label = overrides?.label ?? "Advice #1:";
  const title = overrides?.title ?? "Come To Sessions Ready to Engage";
  return {
    id: crypto.randomUUID(),
    layout: "icon-title",
    background: "#000000",
    elements: [
      // Large icon (centered, top area)
      {
        id: crypto.randomUUID(),
        type: "icon",
        x: 380, y: 40, width: 200, height: 200,
        rotation: 0, opacity: 1, locked: false, zIndex: 1,
        content: overrides?.iconSvg ?? "☕",
      },
      // Teal label
      {
        id: crypto.randomUUID(),
        type: "text",
        x: 80, y: 270, width: 800, height: 60,
        rotation: 0, opacity: 1, locked: false, zIndex: 2,
        content: label,
        fontSize: 38,
        fontWeight: "700",
        fontFamily: "var(--font-geist-sans), sans-serif",
        color: "#00E5C8",
        textAlign: "center",
      },
      // Main white title
      {
        id: crypto.randomUUID(),
        type: "text",
        x: 60, y: 335, width: 840, height: 130,
        rotation: 0, opacity: 1, locked: false, zIndex: 2,
        content: title,
        fontSize: 46,
        fontWeight: "700",
        fontFamily: "var(--font-geist-sans), sans-serif",
        color: "#FFFFFF",
        textAlign: "center",
      },
      // Copyright footer
      {
        id: crypto.randomUUID(),
        type: "text",
        x: 0, y: 515, width: 960, height: 20,
        rotation: 0, opacity: 1, locked: false, zIndex: 2,
        content: "© 2025 OVERCLOCK ACCELERATOR",
        fontSize: 11,
        fontWeight: "400",
        fontFamily: "var(--font-geist-sans), sans-serif",
        color: "#444444",
        textAlign: "center",
      },
    ],
  };
}

/** Template 2 — Cover / Session Layout (ref: "Session 1: Beyond ChatGPT") */
export function makeCoverSlide(overrides?: {
  sessionLabel?: string;
  title?: string;
  subtitle?: string;
  tag?: string;
}): Slide {
  const sessionLabel = overrides?.sessionLabel ?? "Session 1:";
  const title       = overrides?.title        ?? "Beyond ChatGPT";
  const subtitle    = overrides?.subtitle     ?? "Navigating the AI Tool Landscape";
  const tag         = overrides?.tag          ?? "AI OPERATIONS";

  return {
    id: crypto.randomUUID(),
    layout: "cover",
    // Dark bg with subtle radial highlight top-right (dot texture via CSS class)
    background:
      "radial-gradient(ellipse at 88% 8%, rgba(255,255,255,0.08) 0%, transparent 52%), #0D1117",
    elements: [
      // Logo row — circle mark + wordmark
      {
        id: crypto.randomUUID(),
        type: "text",
        x: 60, y: 60, width: 500, height: 55,
        rotation: 0, opacity: 1, locked: false, zIndex: 2,
        content: "⬤  Overclock  accelerator",
        fontSize: 26,
        fontWeight: "700",
        fontFamily: "var(--font-geist-sans), sans-serif",
        color: "#FFFFFF",
        textAlign: "left",
      },
      // Horizontal divider rule
      {
        id: crypto.randomUUID(),
        type: "shape",
        x: 60, y: 138, width: 840, height: 1,
        rotation: 0, opacity: 0.35, locked: false, zIndex: 1,
        shapeType: "rectangle",
        fill: "#FFFFFF",
      },
      // Teal session label
      {
        id: crypto.randomUUID(),
        type: "text",
        x: 60, y: 168, width: 700, height: 55,
        rotation: 0, opacity: 1, locked: false, zIndex: 2,
        content: sessionLabel,
        fontSize: 36,
        fontWeight: "700",
        fontFamily: "var(--font-geist-sans), sans-serif",
        color: "#00E5C8",
        textAlign: "left",
      },
      // Large white title
      {
        id: crypto.randomUUID(),
        type: "text",
        x: 60, y: 228, width: 860, height: 110,
        rotation: 0, opacity: 1, locked: false, zIndex: 2,
        content: title,
        fontSize: 66,
        fontWeight: "700",
        fontFamily: "var(--font-geist-sans), sans-serif",
        color: "#FFFFFF",
        textAlign: "left",
      },
      // Grey subtitle
      {
        id: crypto.randomUUID(),
        type: "text",
        x: 60, y: 348, width: 740, height: 44,
        rotation: 0, opacity: 1, locked: false, zIndex: 2,
        content: subtitle,
        fontSize: 26,
        fontWeight: "400",
        fontFamily: "var(--font-geist-sans), sans-serif",
        color: "#888888",
        textAlign: "left",
      },
      // Corner bracket tag
      {
        id: crypto.randomUUID(),
        type: "text",
        x: 60, y: 492, width: 320, height: 32,
        rotation: 0, opacity: 1, locked: false, zIndex: 2,
        content: `[ ${tag} ]`,
        fontSize: 13,
        fontWeight: "400",
        fontFamily: "var(--font-geist-mono), monospace",
        color: "#00E5C8",
        textAlign: "left",
      },
    ],
  };
}

// ─── Predefined text style presets ────────────────────────────────────────────
export const TEXT_PRESETS = [
  {
    id: "teal-label",
    label: "Teal Label",
    desc: "e.g. Advice #1: / Session 1:",
    style: { fontSize: 36, fontWeight: "700", color: "#00E5C8", textAlign: "center" as const },
  },
  {
    id: "white-heading",
    label: "White Heading",
    desc: "Main title, large",
    style: { fontSize: 52, fontWeight: "700", color: "#FFFFFF", textAlign: "center" as const },
  },
  {
    id: "left-title",
    label: "Left Title",
    desc: "Heading aligned left",
    style: { fontSize: 60, fontWeight: "700", color: "#FFFFFF", textAlign: "left" as const },
  },
  {
    id: "subtitle",
    label: "Subtitle",
    desc: "Supporting text, grey",
    style: { fontSize: 24, fontWeight: "400", color: "#888888", textAlign: "left" as const },
  },
  {
    id: "body",
    label: "Body Copy",
    desc: "Paragraph text",
    style: { fontSize: 18, fontWeight: "400", color: "#CCCCCC", textAlign: "left" as const },
  },
  {
    id: "mono-tag",
    label: "Corner Tag",
    desc: "[ MONO LABEL ]",
    style: { fontSize: 13, fontWeight: "400", color: "#00E5C8", textAlign: "left" as const },
  },
] as const;

// ─── Template gallery for the picker ─────────────────────────────────────────
export type TemplateId = "cover" | "advice" | "blank";

export const TEMPLATE_GALLERY: {
  id: TemplateId;
  label: string;
  desc: string;
  category: string;
  makeSlides: () => Slide[];
}[] = [
  {
    id: "cover",
    label: "Cover / Session",
    desc: "Opening slide — logo, session label, big title, subtitle.",
    category: "Presentasi",
    makeSlides: () => [makeCoverSlide()],
  },
  {
    id: "advice",
    label: "Icon + Message",
    desc: "Satu pesan utama dengan icon di atas dan teks besar.",
    category: "Konten",
    makeSlides: () => [makeAdviceSlide()],
  },
  {
    id: "blank",
    label: "Blank",
    desc: "Mulai dari nol — kanvas kosong.",
    category: "Lainnya",
    makeSlides: () => [
      {
        id: crypto.randomUUID(),
        layout: "blank",
        background: "#0A0A0A",
        elements: [],
      },
    ],
  },
];
