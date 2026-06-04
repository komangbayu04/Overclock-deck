"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Download, PresentationIcon, Layers } from "lucide-react";
import { mockTemplates } from "@/lib/mock-data";
import { toast } from "sonner";

const TYPES = ["all", "pitch", "campaign", "strategy", "report", "proposal", "blank"];

export default function TemplatesPage() {
  const router = useRouter();
  const [type, setType] = useState("all");
  const [preview, setPreview] = useState<typeof mockTemplates[0] | null>(null);

  const filtered = mockTemplates.filter((t) => type === "all" || t.deckType === type);

  const openInBuilder = (tmpl: typeof mockTemplates[0]) => {
    toast.success(`"${tmpl.title}" loaded in Builder.`);
    router.push("/builder");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Deck Templates</h1>
        <p className="text-sm text-muted-foreground">
          Ready-to-use presentation templates. Open in Builder or download as PPTX.
        </p>
      </div>

      <ToggleGroup
        value={[type]}
        onValueChange={(v) => v.length > 0 && setType(v[v.length - 1])}
        className="flex-wrap justify-start gap-1"
      >
        {TYPES.map((t) => (
          <ToggleGroupItem
            key={t}
            value={t}
            className="text-xs capitalize h-8 px-3 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          >
            {t}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((tmpl) => (
          <Card key={tmpl.id} className="border-border bg-card overflow-hidden group">
            <CardContent className="p-0">
              <div
                className="aspect-video bg-secondary flex items-center justify-center cursor-pointer relative overflow-hidden"
                onClick={() => setPreview(tmpl)}
              >
                <PresentationIcon className="h-8 w-8 text-muted-foreground" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50">
                  <span className="text-xs text-white font-medium">Preview</span>
                </div>
              </div>
              <div className="px-4 pt-3 pb-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-sm">{tmpl.title}</p>
                  <Badge variant="outline" className="text-[10px] flex items-center gap-1">
                    <Layers className="h-2.5 w-2.5" />
                    {tmpl.slideCount} slides
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{tmpl.description}</p>
              </div>
            </CardContent>
            <CardFooter className="px-4 pb-3 pt-2 gap-2">
              <Button size="sm" className="flex-1 h-8" onClick={() => openInBuilder(tmpl)}>
                <PresentationIcon className="h-3.5 w-3.5 mr-1.5" />
                Open in Builder
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8"
                onClick={() => toast.success(`"${tmpl.title}" downloaded as PPTX.`)}
              >
                <Download className="h-3.5 w-3.5" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Preview Dialog */}
      <Dialog open={!!preview} onOpenChange={() => setPreview(null)}>
        <DialogContent className="max-w-2xl bg-card border-border">
          <DialogTitle>{preview?.title}</DialogTitle>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: Math.min(preview?.slideCount ?? 0, 6) }).map((_, i) => (
                <div key={i} className="aspect-video bg-secondary rounded-md flex items-center justify-center">
                  <span className="text-[10px] text-muted-foreground">Slide {i + 1}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Button className="flex-1" onClick={() => { openInBuilder(preview!); setPreview(null); }}>
                <PresentationIcon className="h-4 w-4 mr-2" />
                Open in Builder
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  toast.success(`"${preview?.title}" downloaded.`);
                  setPreview(null);
                }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download PPTX
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
