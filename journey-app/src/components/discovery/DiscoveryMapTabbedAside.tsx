"use client";

import type { ReactNode } from "react";
import { Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type DiscoveryMapSideTab = "discoveries" | "scope";

export function DiscoveryMapTabbedAside({
  tab,
  onTabChange,
  scopeCount,
  open,
  onExpand,
  onCollapse,
  discoveriesPanel,
  scopePanel,
}: {
  tab: DiscoveryMapSideTab;
  onTabChange: (tab: DiscoveryMapSideTab) => void;
  scopeCount: number;
  open: boolean;
  onExpand: (initialTab?: DiscoveryMapSideTab) => void;
  onCollapse: () => void;
  discoveriesPanel: ReactNode;
  scopePanel: ReactNode;
}) {
  const tabClass = (active: boolean) =>
    cn(
      "inline-flex min-h-9 min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1.5 text-xs font-semibold transition-colors",
      active
        ? "bg-surface-container text-foreground shadow-sm"
        : "text-muted hover:bg-surface-container/60 hover:text-foreground",
    );

  return (
    <div className="discovery-panel-float-host" aria-label="Discovery panel">
      <button
        type="button"
        className={cn(
          "discovery-panel-fab pointer-events-auto",
          open && "discovery-panel-fab--hidden",
        )}
        aria-label="Open discovery panel"
        title="Discovery"
        aria-hidden={open}
        tabIndex={open ? -1 : 0}
        onClick={() => onExpand("discoveries")}
      >
        <span className="discovery-panel-fab__icon" aria-hidden>
          <Sparkles className="h-[1.2rem] w-[1.2rem]" />
        </span>
        <span className="discovery-panel-fab__label-wrap" aria-hidden>
          <span className="discovery-panel-fab__label">Discovery</span>
        </span>
        {scopeCount > 0 ? (
          <span className="discovery-scope-panel__badge tabular-nums">
            {scopeCount > 9 ? "9+" : scopeCount}
          </span>
        ) : null}
      </button>

      <aside
        className={cn(
          "discovery-discovery-float-panel pointer-events-auto flex min-h-0 flex-col overflow-hidden",
          !open && "discovery-discovery-float-panel--closed",
        )}
        aria-hidden={!open}
      >
        <div className="discovery-map-tabbed-aside flex h-full min-h-0 w-full flex-col bg-surface">
          <div
            className="flex shrink-0 items-center gap-2 border-b border-border px-2 py-2"
            role="tablist"
            aria-label="Discovery panel sections"
          >
            <button
              type="button"
              role="tab"
              id="discovery-tab-discoveries"
              aria-selected={tab === "discoveries"}
              aria-controls="discovery-tabpanel-discoveries"
              className={tabClass(tab === "discoveries")}
              onClick={() => onTabChange("discoveries")}
            >
              Discoveries
            </button>
            <button
              type="button"
              role="tab"
              id="discovery-tab-scope"
              aria-selected={tab === "scope"}
              aria-controls="discovery-tabpanel-scope"
              className={tabClass(tab === "scope")}
              onClick={() => onTabChange("scope")}
            >
              Selected
              {scopeCount > 0 ? (
                <span
                  className="inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold leading-none text-on-brand tabular-nums"
                  aria-hidden
                >
                  {scopeCount > 9 ? "9+" : scopeCount}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              className="m3-btn-icon ml-auto h-8 w-8 shrink-0 text-muted hover:text-foreground"
              aria-label="Close discovery panel"
              title="Close"
              onClick={onCollapse}
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">
            {tab === "discoveries" ? (
              <div
                id="discovery-tabpanel-discoveries"
                role="tabpanel"
                aria-labelledby="discovery-tab-discoveries"
                className="discovery-map-tree-aside__inner flex h-full min-h-0 flex-col"
              >
                {discoveriesPanel}
              </div>
            ) : (
              <div
                id="discovery-tabpanel-scope"
                role="tabpanel"
                aria-labelledby="discovery-tab-scope"
                className="discovery-scope-tab-body flex h-full min-h-0 flex-col overflow-hidden p-3"
              >
                {scopePanel}
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}