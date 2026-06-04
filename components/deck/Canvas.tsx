"use client";

import { useDeckStore, type SlideElement } from "@/lib/deck-store";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Minus, Plus, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

const ZOOM_LEVELS = [50, 75, 100, 125, 150];

function SlideElementView({
  el,
  zoom,
  isSelected,
  onClick,
}: {
  el: SlideElement;
  zoom: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const scale = zoom / 100;

  const baseStyle: React.CSSProperties = {
    position: "absolute",
    left:      el.x      * scale,
    top:       el.y      * scale,
    width:     el.width  * scale,
    height:    el.height * scale,
    opacity:   el.opacity,
    transform: `rotate(${el.rotation}deg)`,
    zIndex:    el.zIndex,
    cursor:    el.locked ? "default" : "pointer",
    userSelect: "none",
  };

  return (
    <div
      style={baseStyle}
      className={cn(
        "transition-shadow",
        isSelected
          ? "ring-1 ring-white ring-offset-0"
          : "hover:ring-1 hover:ring-white/30"
      )}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      {el.type === "text" && (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "flex-start",
            overflow: "visible",
            fontSize:      (el.fontSize  ?? 16) * scale,
            fontWeight:    el.fontWeight ?? "normal",
            fontFamily:    el.fontFamily ?? "inherit",
            color:         el.color      ?? "#FAFAFA",
            textAlign:     (el.textAlign as React.CSSProperties["textAlign"]) ?? "left",
            lineHeight:    1.2,
            whiteSpace:    "pre-wrap",
            wordBreak:     "break-word",
          }}
        >
          {el.content ?? "Teks di sini"}
        </div>
      )}

      {el.type === "shape" && (
        <div
          style={{
            width:        "100%",
            height:       "100%",
            background:   el.fill ?? "#262626",
            borderRadius: el.shapeType === "circle" ? "50%" : (el.borderRadius ?? 0),
          }}
        />
      )}

      {el.type === "icon" && (
        <div
          style={{
            width:      "100%",
            height:     "100%",
            display:    "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {el.content && el.content.startsWith("<svg") ? (
            <span
              style={{ width: "100%", height: "100%", color: el.color ?? "#FFFFFF" }}
              dangerouslySetInnerHTML={{ __html: el.content }}
            />
          ) : (
            <span style={{ fontSize: el.width * scale * 0.7 }}>
              {el.content}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function Canvas() {
  const { slides, activeSlideId, zoom, setZoom, setActiveElement, activeElementId } = useDeckStore();
  const activeSlide = slides.find((s) => s.id === activeSlideId);

  const adjustZoom = (delta: number) => {
    const i = ZOOM_LEVELS.indexOf(zoom);
    setZoom(ZOOM_LEVELS[Math.max(0, Math.min(ZOOM_LEVELS.length - 1, i + delta))]);
  };

  const W = (960 * zoom) / 100;
  const H = (540 * zoom) / 100;

  return (
    <div className="flex-1 flex flex-col bg-[#111] overflow-hidden relative">
      {/* Checkerboard + canvas */}
      <div className="flex-1 flex items-center justify-center overflow-auto p-8" onClick={() => setActiveElement(null)}>
        {activeSlide ? (
          <div
            className="relative shadow-2xl overflow-hidden"
            style={{
              width: W, height: H,
              background: activeSlide.background ?? "#0A0A0A",
              flexShrink: 0,
            }}
            onClick={() => setActiveElement(null)}
          >
            {/* Dot texture overlay for "cover" layout */}
            {activeSlide.layout === "cover" && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
                  backgroundSize: `${8 * (zoom / 100)}px ${8 * (zoom / 100)}px`,
                  maskImage:
                    "radial-gradient(ellipse at 85% 15%, black 0%, transparent 60%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at 85% 15%, black 0%, transparent 60%)",
                }}
              />
            )}

            {/* Slide elements */}
            {activeSlide.elements.map((el) => (
              <SlideElementView
                key={el.id}
                el={el}
                zoom={zoom}
                isSelected={activeElementId === el.id}
                onClick={() => setActiveElement(el.id)}
              />
            ))}

            {activeSlide.elements.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <p className="text-xs text-white/20">
                  Choose a template from the right panel to start
                </p>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Tidak ada slide dipilih</p>
        )}
      </div>

      {/* Zoom controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-card border border-border rounded-lg px-2 py-1 shadow-lg">
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => adjustZoom(-1)}>
          <Minus className="h-3 w-3" />
        </Button>
        <Select value={String(zoom)} onValueChange={(v) => setZoom(Number(v))}>
          <SelectTrigger className="h-6 w-14 border-0 bg-transparent text-xs focus:ring-0 focus:ring-offset-0 px-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            {ZOOM_LEVELS.map((z) => (
              <SelectItem key={z} value={String(z)} className="text-xs">{z}%</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => adjustZoom(1)}>
          <Plus className="h-3 w-3" />
        </Button>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setZoom(75)} title="Fit">
          <Maximize2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}
