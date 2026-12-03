"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import type { ThemePreference } from "@/lib/theme/storage";

const OPTIONS: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

export function ThemeToggle({ variant = "header" }: { variant?: "header" | "settings" }) {
  const { preference, setPreference } = useTheme();

  if (variant === "settings") {
    return (
      <ThemeOptionGroup
        preference={preference}
        onSelect={setPreference}
        className="flex flex-wrap gap-2"
        buttonClassName="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-container data-[active=true]:border-brand data-[active=true]:bg-brand-container data-[active=true]:text-[color:var(--on-brand-container)]"
      />
    );
  }

  return (
    <div
      className="flex items-center rounded-md border border-white/20 bg-white/10 p-0.5"
      role="group"
      aria-label="Color theme"
    >
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          title={label}
          aria-label={label}
          aria-pressed={preference === value}
          onClick={() => setPreference(value)}
          className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded transition-colors ${
            preference === value ? "bg-white text-brand shadow-sm" : "text-white hover:bg-white/15"
          }`}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden />
        </button>
      ))}
    </div>
  );
}

function ThemeOptionGroup({
  preference,
  onSelect,
  className,
  buttonClassName,
}: {
  preference: ThemePreference;
  onSelect: (p: ThemePreference) => void;
  className: string;
  buttonClassName: string;
}) {
  return (
    <div className={className} role="group" aria-label="Appearance">
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          data-active={preference === value}
          onClick={() => onSelect(value)}
          className={buttonClassName}
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden />
          {label}
        </button>
      ))}
    </div>
  );
}