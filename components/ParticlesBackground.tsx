"use client"

import { useSyncExternalStore } from "react"
import dynamic from "next/dynamic"
import { useTheme } from "next-themes"

const Particles = dynamic(
    () => import("@/components/ui/particles").then((m) => m.Particles),
    { ssr: false }
)

const DESKTOP_QUERY = "(min-width: 768px)"

function subscribe(callback: () => void) {
    const mql = window.matchMedia(DESKTOP_QUERY)
    mql.addEventListener("change", callback)
    return () => mql.removeEventListener("change", callback)
}

function useIsDesktop() {
    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(DESKTOP_QUERY).matches,
        () => false
    )
}

export function ParticlesBackground() {
    const { resolvedTheme } = useTheme()
    const isDesktop = useIsDesktop()

    if (!isDesktop) {
        return null
    }

    return (
        <Particles
            className="absolute inset-0 z-0"
            quantity={120}
            ease={80}
            color={resolvedTheme === "dark" ? "#ffffff" : "#000000"}
            refresh
        />
    )
}
