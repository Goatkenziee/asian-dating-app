"use client";

import { useState, useEffect, useCallback } from "react";
import { Search } from "lucide-react";

export function CommandPalette({ pages }: { pages: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => { if (e.key === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen((o) => !o); } };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const filtered = pages.filter((p) => p.label.toLowerCase().includes(query.toLowerCase())).slice(0, 8);

  const handleSelect = useCallback((href: string) => {
    window.location.href = href;
    setOpen(false);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
      <div className="fixed inset-0 bg-black/40" onClick={() => setOpen(false)} />
      <div className="relative z-10 w-full max-w-lg rounded-xl border bg-card shadow-2xl">
        <div className="flex items-center gap-3 border-b px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            placeholder="Search pages…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="p-2">
          {filtered.map((p) => (
            <button
              key={p.href}
              onClick={() => handleSelect(p.href)}
              className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted"
            >
              {p.label}
            </button>
          ))}
          {filtered.length === 0 && <p className="px-3 py-4 text-center text-sm text-muted-foreground">No results</p>}
        </div>
      </div>
    </div>
  );
}