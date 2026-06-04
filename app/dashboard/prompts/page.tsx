"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Copy, Check } from "lucide-react";
import { mockPrompts } from "@/lib/mock-data";
import { toast } from "sonner";

export default function PromptsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyPrompt = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("Prompt copied to clipboard.");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const iconPrompts = mockPrompts.filter((p) => p.type === "iconography");
  const imageryPrompts = mockPrompts.filter((p) => p.type === "imagery");

  const PromptCard = ({ prompt }: { prompt: typeof mockPrompts[0] }) => (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="text-sm font-medium">{prompt.title}</CardTitle>
            <Badge variant="outline" className="text-[10px] capitalize">{prompt.type}</Badge>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 shrink-0"
            onClick={() => copyPrompt(prompt.id, prompt.template)}
          >
            {copiedId === prompt.id ? (
              <><Check className="h-3.5 w-3.5" /> Copied</>
            ) : (
              <><Copy className="h-3.5 w-3.5" /> Copy</>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="bg-muted rounded-md p-3">
          <pre className="text-xs text-foreground/80 whitespace-pre-wrap font-mono leading-relaxed">
            {prompt.template}
          </pre>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide font-medium">Variables to fill</p>
          <div className="flex gap-1.5 flex-wrap">
            {prompt.variables.map((v) => (
              <Badge key={v} className="text-[10px] bg-secondary text-secondary-foreground border-0 font-mono">
                [{v}]
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Master Prompts</h1>
        <p className="text-sm text-muted-foreground">
          AI prompt templates for generating on-brand icons and imagery. Copy, fill the variables, and paste into your AI tool.
        </p>
      </div>

      <Tabs defaultValue="iconography">
        <TabsList className="bg-secondary">
          <TabsTrigger value="iconography" className="data-[state=active]:bg-background">
            Iconography ({iconPrompts.length})
          </TabsTrigger>
          <TabsTrigger value="imagery" className="data-[state=active]:bg-background">
            Imagery ({imageryPrompts.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="iconography" className="mt-4 space-y-3">
          <p className="text-xs text-muted-foreground">
            Use these prompts to generate new icons consistent with the Overclock icon pack.
          </p>
          <Separator className="bg-border" />
          <div className="space-y-3">
            {iconPrompts.map((p) => <PromptCard key={p.id} prompt={p} />)}
          </div>
        </TabsContent>

        <TabsContent value="imagery" className="mt-4 space-y-3">
          <p className="text-xs text-muted-foreground">
            Five image prompt templates for different campaign categories, built as an extension of the Overclock ads engine.
          </p>
          <Separator className="bg-border" />
          <div className="space-y-3">
            {imageryPrompts.map((p) => <PromptCard key={p.id} prompt={p} />)}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
