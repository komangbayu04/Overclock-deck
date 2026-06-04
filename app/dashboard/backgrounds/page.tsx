"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Search, Download, ExternalLink } from "lucide-react";
import { mockBackgrounds } from "@/lib/mock-data";
import { toast } from "sonner";

const CATEGORIES = ["all", "dark", "light", "gradient", "textured", "minimal"];

export default function BackgroundsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [preview, setPreview] = useState<typeof mockBackgrounds[0] | null>(null);

  const filtered = mockBackgrounds.filter((bg) => {
    const matchCat = category === "all" || bg.category === category;
    const matchSearch = bg.title.toLowerCase().includes(search.toLowerCase()) || bg.tags.some((t) => t.includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Backgrounds</h1>
          <p className="text-sm text-muted-foreground">Curated backgrounds and frames for your slides.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search backgrounds…"
              className="pl-9 bg-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <ToggleGroup
            value={[category]}
            onValueChange={(v) => v.length > 0 && setCategory(v[v.length - 1])}
            className="flex-wrap justify-start gap-1"
          >
            {CATEGORIES.map((cat) => (
              <ToggleGroupItem
                key={cat}
                value={cat}
                className="text-xs capitalize h-8 px-3 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
              >
                {cat}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((bg) => (
            <Tooltip key={bg.id}>
              <TooltipTrigger render={<div />}>
                <Card
                  className="border-border bg-card hover:bg-accent transition-colors cursor-pointer group"
                  onClick={() => setPreview(bg)}
                >
                  <CardContent className="p-0">
                    <div className="aspect-video bg-secondary rounded-t-md flex items-center justify-center overflow-hidden relative">
                      <span className="text-xs text-muted-foreground">Preview</span>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                        <ExternalLink className="h-5 w-5 text-white" />
                      </div>
                    </div>
                    <div className="px-3 py-2 space-y-1">
                      <p className="text-xs font-medium truncate">{bg.title}</p>
                      <div className="flex gap-1 flex-wrap">
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0 capitalize">
                          {bg.category}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TooltipTrigger>
              <TooltipContent side="top" className="text-xs">{bg.title}</TooltipContent>
            </Tooltip>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground text-sm">
            No backgrounds found for &quot;{search}&quot;
          </div>
        )}
      </div>

      {/* Preview Dialog */}
      <Dialog open={!!preview} onOpenChange={() => setPreview(null)}>
        <DialogContent className="max-w-2xl bg-card border-border">
          <DialogTitle>{preview?.title}</DialogTitle>
          <div className="space-y-4">
            <div className="aspect-video bg-secondary rounded-md flex items-center justify-center">
              <span className="text-sm text-muted-foreground">Full Preview</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {preview?.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs capitalize">{tag}</Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                className="flex-1"
                onClick={() => {
                  toast.success(`"${preview?.title}" downloaded.`);
                  setPreview(null);
                }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  toast.success(`"${preview?.title}" applied to slide.`);
                  setPreview(null);
                }}
              >
                Apply to Slide
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  );
}
