"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  LayoutDashboard,
  Image,
  Shapes,
  Sparkles,
  Layout,
  PresentationIcon,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Backgrounds", href: "/dashboard/backgrounds", icon: Image },
  { label: "Icon Pack", href: "/dashboard/icons", icon: Shapes },
  { label: "Prompts", href: "/dashboard/prompts", icon: Sparkles },
  { label: "Templates", href: "/dashboard/templates", icon: Layout },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    toast.success("Signed out.");
    router.push("/dashboard");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="w-56 flex flex-col border-r border-border bg-sidebar shrink-0">
        <div className="h-14 flex items-center px-4 border-b border-sidebar-border">
          <Link href="/dashboard" className="text-sm font-semibold tracking-widest uppercase">
            Overclock
          </Link>
        </div>

        <ScrollArea className="flex-1 py-3">
          <nav className="space-y-0.5 px-2">
            {navItems.map(({ label, href, icon: Icon }) => {
              const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors",
                    active
                      ? "bg-sidebar-accent text-sidebar-primary font-medium"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </Link>
              );
            })}
          </nav>

          <Separator className="my-3 bg-sidebar-border" />

          <div className="px-2">
            <Link
              href="/builder"
              className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              <PresentationIcon className="h-4 w-4 shrink-0" />
              Deck Builder
              <ChevronRight className="h-3.5 w-3.5 ml-auto" />
            </Link>
          </div>
        </ScrollArea>

        <div className="p-2 border-t border-sidebar-border">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2 text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <ScrollArea className="flex-1">
          <div className="p-6 max-w-7xl mx-auto">{children}</div>
        </ScrollArea>
      </main>
    </div>
  );
}
