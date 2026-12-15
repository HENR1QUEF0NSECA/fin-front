import { Brand } from "@/components/ui/brand";
import { LogoutButton } from "./logout-button";
import { SidebarNav } from "./sidebar-nav";

type SidebarProps = {
  userName: string;
};

export function Sidebar({ userName }: SidebarProps) {
  return (
    <aside
      className="flex flex-col border-b border-border bg-card text-card-foreground lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r"
      aria-label="Barra lateral"
    >
      <div className="px-5 py-4 lg:border-b lg:border-border">
        <Brand size="md" showSubtitle />
      </div>

      <div className="hidden border-b border-border px-5 py-4 lg:block">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Bem-vindo(a)</p>
        <p className="truncate text-sm font-medium">{userName}</p>
      </div>

      <div className="px-3 pb-3 lg:flex-1 lg:overflow-y-auto lg:py-4">
        <SidebarNav />
      </div>

      <div className="border-t border-border px-3 py-3">
        <LogoutButton />
      </div>
    </aside>
  );
}
