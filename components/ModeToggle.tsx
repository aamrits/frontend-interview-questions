"use client"

import { useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

const subscribe = () => () => {}

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)
  const isDark = mounted && resolvedTheme === "dark"

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative inline-flex h-9 w-16 shrink-0 cursor-pointer items-center rounded-full border border-black/10 bg-white/90 p-1 shadow-md transition-colors hover:bg-white dark:border-white/15 dark:bg-neutral-900 dark:hover:bg-neutral-800"
    >
      <span className="sr-only">Toggle theme</span>
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-600 shadow-sm transition-transform duration-200 dark:translate-x-7 dark:bg-neutral-700 dark:text-sky-300"
      >
        <Sun className="h-4 w-4 scale-100 rotate-0 transition-transform dark:hidden" />
        <Moon className="hidden h-4 w-4 transition-transform dark:block" />
      </span>
    </button>
  )
}
