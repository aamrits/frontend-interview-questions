"use client"

import dynamic from "next/dynamic"
import { useTheme } from "next-themes"
import { useIsDesktop } from "@/lib/useIsDesktop"

const Particles = dynamic(
    () => import("@/components/ui/particles").then((m) => m.Particles),
    { ssr: false }
)

export function ParticlesBackground() {
    const { resolvedTheme } = useTheme()
    const isDesktop = useIsDesktop()

    if (!isDesktop) {
        return null
    }

    return (
        <Particles
            className="absolute inset-0 z-0"
            quantity={200}
            ease={80}
            color={resolvedTheme === "dark" ? "#ffffff" : "#000000"}
            refresh
        />
    )
}
