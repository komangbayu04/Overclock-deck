"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDeckStore } from "@/lib/deck-store";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Undo2, Redo2, Download, ChevronLeft, Save } from "lucide-react";
import { toast } from "sonner";
import SlidePanel from "./SlidePanel";
import Canvas from "./Canvas";
import ConfigPanel from "./ConfigPanel";

export default function DeckBuilder() {
  const router = useRouter();
  const {
    deckName, setDeckName, slides, activeSlideId,
    setActiveSlide, isSaved, isSaving, markSaved, markSaving,
    loadTemplate,
  } = useDeckStore();

  const [leaveDialogOpen, setLeaveDialogOpen] = useState(false);

  // Reset to a fresh blank slide every time the builder is opened.
  // This guarantees ConfigPanel always shows "Choose Slide Template" first.
  useEffect(() => {
    const blankSlide = {
      id: crypto.randomUUID(),
      layout: "blank" as const,
      background: "#0A0A0A",
      elements: [] as [],
    };
    loadTemplate([blankSlide], "Untitled Deck");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // intentionally runs only on mount

  const handleSave = () => {
    markSaving();
    setTimeout(() => { markSaved(); toast.success("Deck saved."); }, 800);
  };

  const handleExport = (format: "PDF" | "PPTX") => {
    toast.success(`Exporting as ${format}…`);
    setTimeout(() => toast.success(`${deckName}.${format.toLowerCase()} ready!`), 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">

      {/* ── Leave confirmation ── */}
      <AlertDialog open={leaveDialogOpen} onOpenChange={setLeaveDialogOpen}>
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Leave builder?</AlertDialogTitle>
            <AlertDialogDescription>
              {isSaved
                ? "No unsaved changes."
                : "You have unsaved changes that will be lost."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay</AlertDialogCancel>
            <AlertDialogAction onClick={() => router.push("/dashboard")}>Leave</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ── Header ── */}
      <header className="h-12 flex items-center gap-2 px-3 border-b border-border bg-card shrink-0">
        <Button
          variant="ghost" size="icon" className="h-8 w-8 shrink-0"
          onClick={() => setLeaveDialogOpen(true)}
          title="Back to Dashboard"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="w-px h-4 bg-border" />

        {/* Deck name */}
        <Input
          value={deckName}
          onChange={(e) => setDeckName(e.target.value)}
          className="border-0 bg-transparent h-8 text-sm font-medium focus-visible:ring-0 focus-visible:ring-offset-0 px-1 max-w-52"
          placeholder="Deck name…"
        />
        <Badge
          variant="outline"
          className="text-[10px] shrink-0 transition-colors"
          style={isSaved ? { color: "#00E5C8", borderColor: "#00E5C830" } : {}}
        >
          {isSaving ? "Saving…" : isSaved ? "✓ Saved" : "Unsaved"}
        </Badge>

        {/* Actions */}
        <div className="flex items-center gap-0.5 ml-auto shrink-0">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleSave} title="Save">
            <Save className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" title="Undo">
            <Undo2 className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" title="Redo">
            <Redo2 className="h-3.5 w-3.5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger className={buttonVariants({ size: "sm" }) + " h-8 gap-1.5 ml-1"}>
              <Download className="h-3.5 w-3.5" />
              Export
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-popover border-border">
              <DropdownMenuItem onClick={() => handleExport("PDF")}>Export as PDF</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport("PPTX")}>Export as PPTX</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* ── Three-panel body ── */}
      <div className="flex flex-1 overflow-hidden">
        <SlidePanel />
        <Canvas />
        <ConfigPanel />
      </div>
    </div>
  );
}
