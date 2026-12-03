"use client";

import { ThemeToggle } from "@/components/theme/ThemeToggle";

export function AppearanceSettings() {
  return (
    <section className="max-w-md space-y-3 rounded-xl border border-border bg-surface p-4 shadow-[var(--elevation-1)]">
      <h2 className="font-semibold text-sm">Appearance</h2>
      <p className="text-xs text-muted">
        Light, dark, or match your system. Saved in this browser only.
      </p>
      <ThemeToggle variant="settings" />
    </section>
  );
}