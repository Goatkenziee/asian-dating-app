"use client";

import { ReactNode, useState } from "react";

export function Tabs({ tabs, defaultTab, children }: { tabs: string[]; defaultTab?: string; children: ReactNode }) {
  const [active, setActive] = useState(defaultTab || tabs[0]);
  return (
    <div>
      <div className="flex gap-1 border-b">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={"px-4 py-2 text-sm font-medium transition-colors " + (active === t ? "border-b-2 border-foreground text-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-4">{/* render children matching active tab */}</div>
    </div>
  );
}