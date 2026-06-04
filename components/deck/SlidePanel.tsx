"use client";

import { useState } from "react";
import { useDeckStore } from "@/lib/deck-store";
import { TEMPLATE_GALLERY } from "@/lib/templates";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  ContextMenu, ContextMenuContent,
  ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Plus, Trash2, Copy } from "lucide-react";
import {
  DndContext, closestCenter, PointerSensor,
  useSensor, useSensors, type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext, useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// ── Mini slide thumbnail preview ─────────────────────────────────────────────
function SlideThumbnail({
  background,
  isActive,
  index,
}: {
  background: string;
  isActive: boolean;
  index: number;
}) {
  return (
    <div
      className={cn(
        "aspect-video w-full rounded-sm overflow-hidden relative border transition-all",
        isActive ? "border-white" : "border-border group-hover:border-white/30"
      )}
      style={{ background: background ?? "#0A0A0A" }}
    >
      <span className="absolute inset-0 flex items-center justify-center text-[9px] text-white/20">
        {index + 1}
      </span>
    </div>
  );
}

// ── Sortable slide item ───────────────────────────────────────────────────────
function SortableSlide({
  slide, index, isActive,
  onClick, onDuplicate, onDelete, onAddAfter,
}: {
  slide: { id: string; background: string; elements: unknown[] };
  index: number;
  isActive: boolean;
  onClick: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onAddAfter: () => void;
}) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: slide.id });

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger render={<div />}>
          <div
            ref={setNodeRef}
            style={{ transform: CSS.Transform.toString(transform), transition }}
            {...attributes}
            {...listeners}
            className="group cursor-pointer px-2 py-1.5 rounded-md hover:bg-accent transition-colors"
            onClick={onClick}
          >
            <SlideThumbnail
              background={slide.background}
              isActive={isActive}
              index={index}
            />
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent className="bg-popover border-border text-sm">
          <ContextMenuItem onClick={onDuplicate}>
            <Copy className="h-3.5 w-3.5 mr-2" /> Duplicate
          </ContextMenuItem>
          <ContextMenuItem onClick={onAddAfter}>
            <Plus className="h-3.5 w-3.5 mr-2" /> Add Slide After
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem
            className="text-destructive-foreground"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="h-3.5 w-3.5 mr-2" /> Delete
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete slide {index + 1}?</AlertDialogTitle>
            <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={onDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// ── Slide template options for the "Add Slide" popover ───────────────────────
function AddSlidePopover({ afterId }: { afterId?: string }) {
  const { addSlide, slides, loadTemplate } = useDeckStore();
  const [open, setOpen] = useState(false);

  const insertTemplate = (tmplId: string) => {
    const tmpl = TEMPLATE_GALLERY.find(t => t.id === tmplId);
    if (!tmpl) return;
    const [newSlide] = tmpl.makeSlides();
    // Manually insert the pre-built slide after current
    const store = useDeckStore.getState();
    const afterIndex = afterId
      ? store.slides.findIndex(s => s.id === afterId)
      : store.slides.length - 1;
    const newSlides = [...store.slides];
    newSlides.splice(afterIndex + 1, 0, newSlide);
    store.loadTemplate(newSlides, store.deckName);
    store.setActiveSlide(newSlide.id);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <div className="flex items-center gap-1.5 w-full px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-accent rounded-md cursor-pointer transition-colors" />
        }
      >
        <Plus className="h-3.5 w-3.5 shrink-0" />
        Add Slide
      </PopoverTrigger>

      <PopoverContent
        side="right"
        align="end"
        className="w-56 p-2 bg-popover border-border"
      >
        <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium px-1 mb-2">
          Choose slide type
        </p>

        {/* Blank slide */}
        <button
          className="w-full text-left flex items-center gap-2.5 px-2 py-2 rounded-md hover:bg-accent transition-colors"
          onClick={() => { addSlide(afterId); setOpen(false); }}
        >
          <div className="w-10 aspect-video rounded-sm bg-[#0A0A0A] border border-border shrink-0 flex items-center justify-center">
            <span className="text-[7px] text-white/20">blank</span>
          </div>
          <div>
            <p className="text-xs font-medium">Blank</p>
            <p className="text-[10px] text-muted-foreground">Empty slide</p>
          </div>
        </button>

        {/* Template slides */}
        {TEMPLATE_GALLERY.filter(t => t.id !== "blank").map(tmpl => (
          <button
            key={tmpl.id}
            className="w-full text-left flex items-center gap-2.5 px-2 py-2 rounded-md hover:bg-accent transition-colors"
            onClick={() => insertTemplate(tmpl.id)}
          >
            <div
              className="w-10 aspect-video rounded-sm border border-border shrink-0 overflow-hidden flex items-end p-0.5"
              style={{
                background: tmpl.id === "cover"
                  ? "radial-gradient(ellipse at 85% 5%, rgba(255,255,255,0.1) 0%, transparent 55%), #0D1117"
                  : "#000000",
              }}
            >
              {tmpl.id === "advice" && (
                <span className="text-[6px] font-bold w-full text-center" style={{ color: "#00E5C8" }}>Advice #1:</span>
              )}
              {tmpl.id === "cover" && (
                <span className="text-[5px] font-mono" style={{ color: "#00E5C8" }}>[ TAG ]</span>
              )}
            </div>
            <div>
              <p className="text-xs font-medium">{tmpl.label}</p>
              <p className="text-[10px] text-muted-foreground leading-snug">{tmpl.desc}</p>
            </div>
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
}

// ── Main SlidePanel ───────────────────────────────────────────────────────────
export default function SlidePanel() {
  const {
    slides, activeSlideId, setActiveSlide,
    addSlide, removeSlide, duplicateSlide, reorderSlides,
  } = useDeckStore();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const from = slides.findIndex(s => s.id === active.id);
      const to   = slides.findIndex(s => s.id === over.id);
      reorderSlides(from, to);
    }
  };

  return (
    <aside className="w-44 flex flex-col border-r border-border bg-card shrink-0">
      {/* Header */}
      <div className="h-10 flex items-center px-3 border-b border-border">
        <span className="text-xs text-muted-foreground">
          Slides <span className="text-foreground font-medium">({slides.length})</span>
        </span>
      </div>

      {/* Slide list */}
      <ScrollArea className="flex-1 py-2">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={slides.map(s => s.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-0.5">
              {slides.map((slide, i) => (
                <SortableSlide
                  key={slide.id}
                  slide={slide}
                  index={i}
                  isActive={activeSlideId === slide.id}
                  onClick={() => setActiveSlide(slide.id)}
                  onDuplicate={() => duplicateSlide(slide.id)}
                  onDelete={() => removeSlide(slide.id)}
                  onAddAfter={() => addSlide(slide.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </ScrollArea>

      {/* Add slide */}
      <div className="p-2 border-t border-border">
        <AddSlidePopover afterId={activeSlideId ?? undefined} />
      </div>
    </aside>
  );
}
