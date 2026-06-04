import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Image, Shapes, Sparkles, Layout, PresentationIcon, ArrowRight } from "lucide-react";
import { mockBackgrounds, mockIcons, mockPrompts, mockTemplates } from "@/lib/mock-data";

const categories = [
  {
    label: "Backgrounds",
    href: "/dashboard/backgrounds",
    icon: Image,
    count: mockBackgrounds.length,
    description: "Curated backgrounds and frames for your slides",
  },
  {
    label: "Icon Pack",
    href: "/dashboard/icons",
    icon: Shapes,
    count: mockIcons.length,
    description: "On-brand icon set with keyword search",
  },
  {
    label: "Prompts",
    href: "/dashboard/prompts",
    icon: Sparkles,
    count: mockPrompts.length,
    description: "AI prompt templates for icons and imagery",
  },
  {
    label: "Templates",
    href: "/dashboard/templates",
    icon: Layout,
    count: mockTemplates.length,
    description: "Ready-to-use presentation templates",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          All building blocks for your Overclock decks, in one place.
        </p>
      </div>

      {/* CTA */}
      <Card className="border-border bg-card">
        <CardContent className="flex items-center justify-between py-5 px-5">
          <div className="space-y-0.5">
            <p className="font-medium">Start a new deck</p>
            <p className="text-sm text-muted-foreground">
              Open the builder and create a presentation from scratch or a template.
            </p>
          </div>
          <Link href="/builder" className={buttonVariants() + " shrink-0 ml-4"}>
            <PresentationIcon className="h-4 w-4 mr-2" />
            Open Builder
          </Link>
        </CardContent>
      </Card>

      {/* Library categories */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
          Library
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {categories.map(({ label, href, icon: Icon, count, description }) => (
            <Link key={href} href={href} className="group">
              <Card className="border-border bg-card hover:bg-accent transition-colors cursor-pointer h-full">
                <CardHeader className="pb-2 pt-4 px-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-md bg-secondary">
                        <Icon className="h-4 w-4 text-foreground" />
                      </div>
                      <CardTitle className="text-base font-medium">{label}</CardTitle>
                    </div>
                    <Badge variant="outline" className="text-xs font-normal shrink-0">
                      {count}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pb-4 px-4">
                  <CardDescription className="text-xs leading-relaxed">{description}</CardDescription>
                  <div className="mt-3 flex items-center text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                    Browse
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
          Recent Assets
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {mockBackgrounds.slice(0, 2).concat(mockTemplates.slice(0, 2).map((t) => ({ ...t, category: t.deckType, tags: [] }))).map((item) => (
            <Card key={item.id} className="border-border bg-card hover:bg-accent transition-colors cursor-pointer">
              <CardContent className="p-0">
                <div className="aspect-video bg-secondary rounded-t-md flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">Preview</span>
                </div>
                <div className="px-3 py-2">
                  <p className="text-xs font-medium truncate">{item.title}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 capitalize">{item.category}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
