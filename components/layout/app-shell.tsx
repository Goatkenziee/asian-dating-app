import { ReactNode } from "react";
import { Container } from "@/components/layout/container";

interface NavItem {
  label: string;
  href: string;
  icon: ReactNode;
}

interface AppShellProps {
  brand: string;
  active: string;
  nav: NavItem[];
  children: ReactNode;
}

export function AppShell({ brand, active, nav, children }: AppShellProps) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-56 shrink-0 border-r bg-muted/20 p-4 lg:flex lg:flex-col">
        <div className="mb-6 text-lg font-semibold tracking-tight">{brand}</div>
        <nav className="flex flex-col gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors " +
                (active === item.href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground")
              }
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
      <main className="flex-1">
        <Container className="py-6">{children}</Container>
      </main>
    </div>
  );
}