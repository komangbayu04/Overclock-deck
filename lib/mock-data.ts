// Helper: converts an 8×8 pixel grid string into a 16×16 SVG (2px blocks)
function px(grid: string): string {
  const rows = grid.trim().split('\n').map(r => r.trim());
  let rects = '';
  rows.forEach((row, y) => {
    let start = -1;
    for (let x = 0; x <= row.length; x++) {
      if (row[x] === '#' && start === -1) start = x;
      else if (row[x] !== '#' && start !== -1) {
        rects += `<rect x="${start * 2}" y="${y * 2}" width="${(x - start) * 2}" height="2"/>`;
        start = -1;
      }
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor">${rects}</svg>`;
}

// ─── 40 Pixel Art Icons (8×8 logical grid → 16×16 SVG) ────────────────────────

const ICONS_RAW = {
  'arrow-right': `
    .....#..
    .....##.
    .....###
    ########
    ########
    .....###
    .....##.
    .....#..`,

  'arrow-up': `
    ...##...
    ..####..
    .######.
    ...##...
    ...##...
    ...##...
    ...##...
    ........`,

  'arrow-ne': `
    ....####
    .....###
    ......##
    .##...##
    .###.##.
    ..#####.
    ...##...
    ........`,

  'arrow-down': `
    ...##...
    ...##...
    ...##...
    ...##...
    .######.
    ..####..
    ...##...
    ........`,

  'chart-bar': `
    .#......
    .#..#...
    .#..#...
    .#..##..
    .#..####
    ########
    ########
    ........`,

  'trend-up': `
    ........
    .......#
    ......##
    .....##.
    ...###..
    ..##....
    .##.....
    ########`,

  'star': `
    ...##...
    .######.
    ########
    ..####..
    .######.
    .#....#.
    ##....##
    ........`,

  'diamond': `
    ...##...
    ..####..
    .######.
    ########
    .######.
    ..####..
    ...##...
    ........`,

  'sparkle': `
    ...##...
    ...##...
    .######.
    ########
    .######.
    ...##...
    ...##...
    ........`,

  'crown': `
    #..##..#
    ########
    ########
    ########
    .######.
    .######.
    ........
    ........`,

  'trophy': `
    ########
    .######.
    .######.
    ..####..
    ...##...
    ...##...
    .######.
    ########`,

  'target': `
    .######.
    ###..###
    ##.##.##
    ##.##.##
    ##.##.##
    ###..###
    .######.
    ........`,

  'lightning': `
    ....###.
    ...####.
    ..#####.
    .######.
    .####...
    .###....
    .##.....
    .#......`,

  'flame': `
    ....#...
    ...###..
    ..#####.
    .######.
    ########
    .######.
    ..####..
    ........`,

  'lock': `
    ..####..
    .#....#.
    .#....#.
    ########
    ##.##.##
    ##.##.##
    ########
    ........`,

  'shield': `
    ########
    ########
    ##....##
    ##....##
    .######.
    .######.
    ..####..
    ...##...`,

  'globe': `
    .######.
    ########
    ##.##.##
    ########
    ##.##.##
    ########
    .######.
    ........`,

  'clock': `
    .######.
    ########
    ##.###.#
    ##..###.
    ##.#####
    ########
    .######.
    ........`,

  'gear': `
    ...##...
    .##.##..
    .######.
    ###..###
    .######.
    .##.##..
    ...##...
    ........`,

  'rocket': `
    ...##...
    ..####..
    ..####..
    .######.
    ########
    .##.##..
    .##.##..
    ........`,

  'megaphone': `
    .#......
    .###....
    .#####..
    .#######
    .#######
    .#####..
    .###....
    .#......`,

  'check': `
    .......#
    ......##
    .....###
    #....###
    ##..###.
    .#####..
    ..###...
    ...#....`,

  'x-close': `
    ##....##
    .######.
    ..####..
    ...##...
    ...##...
    ..####..
    .######.
    ##....##`,

  'plus': `
    ...##...
    ...##...
    ...##...
    ########
    ########
    ...##...
    ...##...
    ...##...`,

  'search': `
    .#####..
    #.....#.
    #.....#.
    #.....#.
    .#####..
    ....##..
    ....####
    .....###`,

  'user': `
    ..####..
    .######.
    .######.
    ..####..
    .######.
    ########
    .######.
    ........`,

  'email': `
    ########
    ##.##.##
    #..##..#
    #......#
    #......#
    #......#
    ########
    ........`,

  'location': `
    ..####..
    .######.
    ########
    ##....##
    ########
    .######.
    ...##...
    ...##...`,

  'heart': `
    .##..##.
    ########
    ########
    .######.
    ..####..
    ...##...
    ........
    ........`,

  'bookmark': `
    .######.
    ##....##
    ##....##
    ##....##
    ##....##
    ##....##
    .##.##..
    ........`,

  'tag': `
    ######..
    ##....#.
    ##.....#
    ########
    ##.....#
    ##....#.
    ######..
    ........`,

  'calendar': `
    ########
    #.#..#.#
    ########
    ##....##
    ##.##.##
    ##....##
    ########
    ........`,

  'download': `
    ...##...
    ...##...
    ...##...
    ...##...
    .######.
    ..####..
    ...##...
    ########`,

  'upload': `
    ########
    ...##...
    ..####..
    .######.
    ...##...
    ...##...
    ...##...
    ...##...`,

  'eye': `
    ........
    .######.
    ########
    ###..###
    ###..###
    ########
    .######.
    ........`,

  'document': `
    ######..
    ##....#.
    ##.....#
    ########
    ##......
    ##......
    ##......
    ########`,

  'folder': `
    .#####..
    ########
    ##....##
    ##....##
    ##....##
    ##....##
    ########
    ........`,

  'camera': `
    .####...
    ########
    ##.####.
    ##.##.##
    ##.####.
    ########
    ........
    ........`,

  'layers': `
    .######.
    ########
    ........
    .######.
    ########
    ........
    .######.
    ########`,

  'puzzle': `
    ###.####
    ###.####
    ...#####
    ###.####
    ####.###
    #####...
    ####.###
    ####.###`,
};

// Pre-render all icons to SVG strings
const ICON_SVGS = Object.fromEntries(
  Object.entries(ICONS_RAW).map(([id, grid]) => [id, px(grid)])
);

export const mockBackgrounds = [
  { id: "bg-1", title: "Dark Grid", category: "dark", tags: ["minimal", "tech"], preview: "/placeholder.svg" },
  { id: "bg-2", title: "Noise Texture", category: "textured", tags: ["organic", "dark"], preview: "/placeholder.svg" },
  { id: "bg-3", title: "Clean Black", category: "minimal", tags: ["clean", "dark"], preview: "/placeholder.svg" },
  { id: "bg-4", title: "Light Gradient", category: "gradient", tags: ["soft", "light"], preview: "/placeholder.svg" },
  { id: "bg-5", title: "Subtle Lines", category: "dark", tags: ["geometric", "pattern"], preview: "/placeholder.svg" },
  { id: "bg-6", title: "Paper Texture", category: "textured", tags: ["organic", "light"], preview: "/placeholder.svg" },
  { id: "bg-7", title: "Radial Fade", category: "gradient", tags: ["spotlight", "dark"], preview: "/placeholder.svg" },
  { id: "bg-8", title: "Pure White", category: "light", tags: ["clean", "minimal"], preview: "/placeholder.svg" },
  { id: "bg-9", title: "Carbon Fiber", category: "textured", tags: ["tech", "dark"], preview: "/placeholder.svg" },
  { id: "bg-10", title: "Dot Grid", category: "minimal", tags: ["grid", "subtle"], preview: "/placeholder.svg" },
  { id: "bg-11", title: "Monochrome Wash", category: "gradient", tags: ["fade", "light"], preview: "/placeholder.svg" },
  { id: "bg-12", title: "Concrete Wall", category: "textured", tags: ["rough", "neutral"], preview: "/placeholder.svg" },
];

export const mockIcons = [
  // Arrows
  { id: "ic-1",  title: "Arrow Right",    category: "arrows",    tags: ["direction", "next", "forward"],       svg: ICON_SVGS["arrow-right"] },
  { id: "ic-2",  title: "Arrow Up",       category: "arrows",    tags: ["direction", "increase", "top"],       svg: ICON_SVGS["arrow-up"] },
  { id: "ic-3",  title: "Arrow Diagonal", category: "arrows",    tags: ["link", "external", "open"],           svg: ICON_SVGS["arrow-ne"] },
  { id: "ic-4",  title: "Arrow Down",     category: "arrows",    tags: ["direction", "decrease", "bottom"],    svg: ICON_SVGS["arrow-down"] },
  { id: "ic-5",  title: "Download",       category: "arrows",    tags: ["save", "export", "file"],             svg: ICON_SVGS["download"] },
  { id: "ic-6",  title: "Upload",         category: "arrows",    tags: ["send", "import", "file"],             svg: ICON_SVGS["upload"] },
  // Data
  { id: "ic-7",  title: "Chart Bar",      category: "data",      tags: ["analytics", "metrics", "growth"],     svg: ICON_SVGS["chart-bar"] },
  { id: "ic-8",  title: "Trend Up",       category: "data",      tags: ["growth", "progress", "kpi"],          svg: ICON_SVGS["trend-up"] },
  // Shapes
  { id: "ic-9",  title: "Star",           category: "shapes",    tags: ["rating", "top", "favourite"],         svg: ICON_SVGS["star"] },
  { id: "ic-10", title: "Diamond",        category: "shapes",    tags: ["premium", "quality", "gem"],          svg: ICON_SVGS["diamond"] },
  { id: "ic-11", title: "Sparkle",        category: "shapes",    tags: ["ai", "magic", "new"],                 svg: ICON_SVGS["sparkle"] },
  // Interface
  { id: "ic-12", title: "Check",          category: "interface", tags: ["done", "success", "confirm"],         svg: ICON_SVGS["check"] },
  { id: "ic-13", title: "Close",          category: "interface", tags: ["remove", "cancel", "delete"],         svg: ICON_SVGS["x-close"] },
  { id: "ic-14", title: "Plus",           category: "interface", tags: ["add", "new", "create"],               svg: ICON_SVGS["plus"] },
  { id: "ic-15", title: "Search",         category: "interface", tags: ["find", "explore", "discover"],        svg: ICON_SVGS["search"] },
  { id: "ic-16", title: "Eye",            category: "interface", tags: ["view", "visibility", "insight"],      svg: ICON_SVGS["eye"] },
  // Business
  { id: "ic-17", title: "Crown",          category: "business",  tags: ["leader", "best", "top"],              svg: ICON_SVGS["crown"] },
  { id: "ic-18", title: "Trophy",         category: "business",  tags: ["award", "win", "achieve"],            svg: ICON_SVGS["trophy"] },
  { id: "ic-19", title: "Target",         category: "business",  tags: ["goal", "focus", "objective"],         svg: ICON_SVGS["target"] },
  { id: "ic-20", title: "Megaphone",      category: "business",  tags: ["campaign", "announce", "marketing"],  svg: ICON_SVGS["megaphone"] },
  { id: "ic-21", title: "Tag",            category: "business",  tags: ["price", "label", "category"],         svg: ICON_SVGS["tag"] },
  // Security
  { id: "ic-22", title: "Lock",           category: "security",  tags: ["secure", "private", "access"],        svg: ICON_SVGS["lock"] },
  { id: "ic-23", title: "Shield",         category: "security",  tags: ["protect", "trust", "safe"],           svg: ICON_SVGS["shield"] },
  // Time
  { id: "ic-24", title: "Clock",          category: "time",      tags: ["schedule", "deadline", "duration"],   svg: ICON_SVGS["clock"] },
  { id: "ic-25", title: "Calendar",       category: "time",      tags: ["date", "plan", "timeline"],           svg: ICON_SVGS["calendar"] },
  // Energy
  { id: "ic-26", title: "Lightning",      category: "energy",    tags: ["power", "fast", "electric"],          svg: ICON_SVGS["lightning"] },
  { id: "ic-27", title: "Flame",          category: "energy",    tags: ["hot", "trending", "growth"],          svg: ICON_SVGS["flame"] },
  { id: "ic-28", title: "Heart",          category: "energy",    tags: ["love", "favourite", "passion"],       svg: ICON_SVGS["heart"] },
  // Communication
  { id: "ic-29", title: "Email",          category: "comms",     tags: ["message", "contact", "inbox"],        svg: ICON_SVGS["email"] },
  { id: "ic-30", title: "Location",       category: "comms",     tags: ["place", "map", "geo"],                svg: ICON_SVGS["location"] },
  { id: "ic-31", title: "Bookmark",       category: "comms",     tags: ["save", "reference", "read"],          svg: ICON_SVGS["bookmark"] },
  // People
  { id: "ic-32", title: "User",           category: "people",    tags: ["person", "account", "profile"],       svg: ICON_SVGS["user"] },
  // Tech
  { id: "ic-33", title: "Gear",           category: "tech",      tags: ["settings", "config", "system"],       svg: ICON_SVGS["gear"] },
  { id: "ic-34", title: "Rocket",         category: "tech",      tags: ["launch", "scale", "startup"],         svg: ICON_SVGS["rocket"] },
  { id: "ic-35", title: "Globe",          category: "tech",      tags: ["world", "web", "market"],             svg: ICON_SVGS["globe"] },
  { id: "ic-36", title: "Layers",         category: "tech",      tags: ["stack", "system", "architecture"],    svg: ICON_SVGS["layers"] },
  { id: "ic-37", title: "Puzzle",         category: "tech",      tags: ["integrate", "fit", "solution"],       svg: ICON_SVGS["puzzle"] },
  // Files
  { id: "ic-38", title: "Document",       category: "files",     tags: ["file", "report", "page"],             svg: ICON_SVGS["document"] },
  { id: "ic-39", title: "Folder",         category: "files",     tags: ["organize", "project", "storage"],     svg: ICON_SVGS["folder"] },
  { id: "ic-40", title: "Camera",         category: "files",     tags: ["photo", "media", "capture"],          svg: ICON_SVGS["camera"] },
];

export const mockPrompts = [
  {
    id: "pr-1",
    title: "Icon Generation — Pixel Art Style",
    type: "iconography" as const,
    template: `Generate a pixel art icon for [CONCEPT] in the Streamline Pixel style.

Style rules:
• Grid: strictly 16×16 pixels, using only 2×2 pixel blocks as the base unit (8×8 logical grid)
• Shape: only orthogonal lines and 45° diagonals — absolutely no curves, no anti-aliasing
• Weight: bold, chunky silhouette — minimum 2px (1 block) for any stroke
• Fill: solid single-color fill, no gradients, no shadows, no transparency
• Corners: hard square corners only — pixel-perfect, no rounding
• Negative space: keep it simple — 1-2 block breathing room on each edge
• Style reference: looks like a crisp 8-bit / 16-bit game sprite, but clean and professional

Output format:
• Export as SVG using only <rect> elements (no path, no circle, no polygon)
• viewBox="0 0 16 16", all rect dimensions multiples of 2
• Fill color: currentColor (single fill attribute on <svg>)
• File name: [CONCEPT_SLUG].svg

Concept: [CONCEPT]
Use context: [WHERE IT WILL BE USED IN DECK]`,
    variables: ["CONCEPT", "WHERE IT WILL BE USED IN DECK"],
  },
  {
    id: "pr-2",
    title: "Icon Variation — Same Style, New Metaphor",
    type: "iconography" as const,
    template: `Generate a pixel art icon variation for the concept of [CONCEPT], as an alternative to the existing icon [EXISTING_ICON_NAME].

Keep the exact same visual rules:
• 16×16 SVG, 2×2 pixel block grid (8×8 logical)
• Rect-only SVG, no paths or curves
• Bold silhouette, min 2px stroke weight
• Single color, no gradients
• Square pixel corners

The new icon should:
• Use a different visual metaphor than [EXISTING_ICON_NAME]
• Maintain the same visual weight and density
• Be immediately recognizable at 16×16 and 48×48 sizes
• Feel like it belongs in the same icon family

Concept: [CONCEPT]
Existing icon to differentiate from: [EXISTING_ICON_NAME]
Context: [WHERE IT WILL BE USED]`,
    variables: ["CONCEPT", "EXISTING_ICON_NAME", "WHERE IT WILL BE USED"],
  },
  {
    id: "pr-3",
    title: "Imagery — Campaign Hero (Dark)",
    type: "imagery" as const,
    template: `Create a high-impact campaign hero visual for [BRAND/PRODUCT].

Mood: [MOOD — e.g. bold, urgent, aspirational]
Color palette: Deep black background (#0A0A0A), high-contrast white/grey subject
Composition: [COMPOSITION — e.g. centered subject, rule of thirds, full bleed]
Lighting: Dramatic, directional, single light source
Style: Cinematic editorial — think agency pitch deck opener
Texture: Optional subtle noise/grain for depth, no flat gradients

Technical specs:
• Aspect ratio: 16:9 (1920×1080 or 3840×2160)
• No text overlays — image must work with white text placed on top
• Subject must leave visual breathing room in [SAFE_ZONE] for text placement

Subject: [MAIN SUBJECT]
Key message to convey: [MESSAGE]
Safe zone for text: [SAFE_ZONE — e.g. left third, bottom half]`,
    variables: ["BRAND/PRODUCT", "MOOD", "COMPOSITION", "MAIN SUBJECT", "MESSAGE", "SAFE_ZONE"],
  },
  {
    id: "pr-4",
    title: "Imagery — Abstract Data / Tech",
    type: "imagery" as const,
    template: `Generate an abstract data-driven visual for the slide topic: [SLIDE_TOPIC].

Style: Minimal, structured, systematic — not decorative
Aesthetic: Think Bloomberg Terminal meets editorial magazine
Color palette: Strictly monochrome — pure black, near-black (#0A0A0A–#1A1A1A), mid-greys, white — no colour
Elements: [ELEMENTS — e.g. floating numbers, grid lines, node connections, waveforms]
Density: [DENSITY — sparse / medium / dense]
Depth: Subtle layering — foreground elements sharp, background slightly muted
Avoid: Clichéd stock imagery, blue tech backgrounds, generic digital brain imagery

Context: [WHERE IT WILL BE USED IN THE DECK]
Emotion to convey: [EMOTION — e.g. precision, scale, intelligence, speed]`,
    variables: ["SLIDE_TOPIC", "ELEMENTS", "DENSITY", "WHERE IT WILL BE USED IN THE DECK", "EMOTION"],
  },
  {
    id: "pr-5",
    title: "Imagery — Product / Feature Showcase",
    type: "imagery" as const,
    template: `Create a clean product showcase visual for [PRODUCT/FEATURE].

Style: Studio product photography aesthetic — ultra clean
Background: Pure black or very dark grey, subtle vignette
Lighting: Multiple soft lights, rim lighting for edge definition
Composition: Subject centered with generous negative space
Depth of field: Sharp subject, imperceptible background blur
Colour: Subject can have its own colours, but keep environment monochrome

The image should:
• Make [PRODUCT/FEATURE] feel premium and considered
• Leave space in [TEXT_POSITION] for a short headline overlay
• Communicate [VALUE_PROP] without any text

Product/Feature: [PRODUCT/FEATURE]
Text position: [TEXT_POSITION]
Value to communicate: [VALUE_PROP]`,
    variables: ["PRODUCT/FEATURE", "TEXT_POSITION", "VALUE_PROP"],
  },
];

export const mockTemplates = [
  {
    id: "tmpl-1",
    title: "Pitch Deck",
    deckType: "pitch",
    slideCount: 12,
    description: "Complete investor pitch structure with problem/solution, traction, and ask.",
    preview: "/placeholder.svg",
  },
  {
    id: "tmpl-2",
    title: "Campaign Proposal",
    deckType: "campaign",
    slideCount: 8,
    description: "Marketing campaign proposal with objectives, strategy, and timeline.",
    preview: "/placeholder.svg",
  },
  {
    id: "tmpl-3",
    title: "Strategy Brief",
    deckType: "strategy",
    slideCount: 10,
    description: "Quarterly strategy overview with goals, initiatives, and KPIs.",
    preview: "/placeholder.svg",
  },
  {
    id: "tmpl-4",
    title: "Client Report",
    deckType: "report",
    slideCount: 15,
    description: "Monthly performance report with data, insights, and recommendations.",
    preview: "/placeholder.svg",
  },
  {
    id: "tmpl-5",
    title: "Project Proposal",
    deckType: "proposal",
    slideCount: 9,
    description: "Project scoping deck with deliverables, timeline, and investment.",
    preview: "/placeholder.svg",
  },
  {
    id: "tmpl-6",
    title: "Blank Canvas",
    deckType: "blank",
    slideCount: 5,
    description: "Start from scratch with a clean set of blank slides.",
    preview: "/placeholder.svg",
  },
];

export const slideLayouts = [
  { id: "cover",          name: "Cover",           icon: "■" },
  { id: "title-content",  name: "Title + Content", icon: "▤" },
  { id: "two-column",     name: "Two Column",      icon: "▥" },
  { id: "title-only",     name: "Title Only",      icon: "▀" },
  { id: "big-quote",      name: "Big Quote",       icon: "❝" },
  { id: "data-metrics",   name: "Data / Metrics",  icon: "▦" },
  { id: "section-divider",name: "Section Divider", icon: "━" },
  { id: "thank-you",      name: "Thank You",       icon: "◎" },
];
