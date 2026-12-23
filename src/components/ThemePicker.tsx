import { useEffect, useRef, useState } from "react";
import { Check, Palette, X } from "lucide-react";
import { THEMES } from "../lib/themes";
import { useTheme } from "../lib/ThemeContext";

export default function ThemePicker() {
  const { theme, themeId, setThemeId } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="fixed bottom-4 right-4 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="Choose UI theme"
          className="mb-2.5 w-[276px] overflow-hidden rounded-2xl border p-3 backdrop-blur-2xl sm:w-[304px]"
          style={{
            background: "rgba(var(--t-soft-rgb), 0.92)",
            borderColor: "rgba(var(--t-accent-rgb), 0.28)",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.65)",
          }}
        >
          <div className="mb-2.5 flex items-center justify-between px-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--t-accent)]">
              Themes · {THEMES.length}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close theme picker"
              className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--t-muted)] transition-colors hover:bg-[rgba(var(--t-accent-rgb),0.12)] hover:text-[var(--t-accent-light)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {THEMES.map((item) => {
              const active = item.id === themeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setThemeId(item.id);
                  }}
                  className="group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all duration-200"
                  style={{
                    borderColor: active
                      ? item.accent
                      : "rgba(var(--t-accent-rgb), 0.14)",
                    background: active
                      ? `rgba(${item.accentRgb}, 0.14)`
                      : "rgba(var(--t-cream-rgb), 0.02)",
                  }}
                >
                  <span
                    className="relative flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-white/15"
                    style={{
                      background: `linear-gradient(135deg, ${item.bg} 0%, ${item.accentDeep} 52%, ${item.accentLight} 100%)`,
                    }}
                  >
                    {active && (
                      <Check
                        className="h-3 w-3 stroke-[2.5]"
                        style={{ color: item.onAccent }}
                      />
                    )}
                  </span>
                  <span className="truncate font-sans text-[11px] font-medium text-[var(--t-cream-bright)] group-hover:text-[var(--t-accent-light)]">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
        className="ml-auto flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--t-cream-bright)] backdrop-blur-xl transition-all duration-200 hover:border-[var(--t-accent)]"
        style={{
          background: "rgba(var(--t-soft-rgb), 0.8)",
          borderColor: "rgba(var(--t-accent-rgb), 0.28)",
          boxShadow: "0 10px 28px rgba(0, 0, 0, 0.5)",
        }}
      >
        <span
          className="h-2.5 w-2.5 rounded-full border border-white/20"
          style={{
            background: `linear-gradient(135deg, ${theme.accentLight}, ${theme.accent})`,
          }}
        />
        <Palette className="h-3.5 w-3.5 text-[var(--t-accent)]" />
        <span className="hidden sm:inline">{theme.name}</span>
        <span className="sm:hidden">Theme</span>
      </button>
    </div>
  );
}
