"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { buttonVariants } from "@/components/ui/button";
import { Search, Download, Copy, ChevronDown, Plus } from "lucide-react";
import { mockIcons } from "@/lib/mock-data";
import { toast } from "sonner";

const CATEGORIES = ["all", "arrows", "data", "energy", "strategy", "product", "global", "security", "time", "premium", "marketing", "milestone", "settings", "rating", "launch"];

export default function IconsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [preview, setPreview] = useState<typeof mockIcons[0] | null>(null);

  const filtered = mockIcons.filter((ic) => {
    const matchCat = category === "all" || ic.category === category;
    const matchSearch =
      ic.title.toLowerCase().includes(search.toLowerCase()) ||
      ic.tags.some((t) => t.includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const uniqueCategories = ["all", ...Array.from(new Set(mockIcons.map((i) => i.category)))];

  return (
    <>
    <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Icon Pack</h1>
          <p className="text-sm text-muted-foreground">On-brand icons — search, copy SVG, or add to canvas.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search icons…"
              className="pl-9 bg-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger className={buttonVariants({ variant: "outline" }) + " gap-2 capitalize"}>
              {category}
              <ChevronDown className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-popover border-border max-h-64 overflow-y-auto">
              {uniqueCategories.map((cat) => (
                <DropdownMenuItem
                  key={cat}
                  className="capitalize cursor-pointer"
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2">
          {filtered.map((ic) => (
            <button
              key={ic.id}
              title={ic.title}
              className="border border-border bg-card hover:bg-accent transition-colors cursor-pointer aspect-square rounded-xl flex items-center justify-center p-2 outline-none focus-visible:ring-1 focus-visible:ring-ring"
              onClick={() => setPreview(ic)}
            >
              <span
                className="w-full h-full text-foreground [&_svg]:w-full [&_svg]:h-full"
                dangerouslySetInnerHTML={{ __html: ic.svg }}
              />
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground text-sm">
            No icons found for &quot;{search}&quot;
          </div>
        )}
      </div>

      {/* Preview Dialog */}
      <Dialog open={!!preview} onOpenChange={() => setPreview(null)}>
        <DialogContent className="max-w-sm bg-card border-border">
          <DialogTitle>{preview?.title}</DialogTitle>
          <div className="space-y-4">
            <div className="flex items-center justify-center h-32 bg-secondary rounded-md">
              <span
                className="w-20 h-20 text-foreground [&_svg]:w-full [&_svg]:h-full"
                dangerouslySetInnerHTML={{ __html: preview?.svg ?? "" }}
              />
            </div>
            <div className="flex gap-1 flex-wrap">
              <Badge variant="outline" className="text-xs capitalize">{preview?.category}</Badge>
              {preview?.tags.map((t) => (
                <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  navigator.clipboard.writeText(preview?.svg ?? "");
                  toast.success("SVG copied to clipboard.");
                }}
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy SVG
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  toast.success(`"${preview?.title}" downloaded.`);
                  setPreview(null);
                }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
            <Button
              className="w-full"
              onClick={() => {
                toast.success(`"${preview?.title}" added to canvas.`);
                setPreview(null);
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add to Canvas
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
