"use client"

import type React from "react"
import dynamic from "next/dynamic"
import { useIsDesktop } from "@/lib/useIsDesktop"

const DynamicHighlighter = dynamic(
    () => import("@/components/ui/highlighter").then((m) => m.Highlighter),
    { ssr: false }
)

interface DesktopHighlighterProps {
    children: React.ReactNode
    action?: "highlight" | "underline" | "box" | "circle" | "strike-through" | "crossed-off" | "bracket"
    color?: string
}

export function DesktopHighlighter({
    children,
    action = "highlight",
    color = "#ffd1dc",
}: DesktopHighlighterProps) {
    const isDesktop = useIsDesktop()

    if (!isDesktop) {
        return <span className="relative inline-block bg-transparent">{children}</span>
    }

    return (
        <DynamicHighlighter action={action} color={color}>
            {children}
        </DynamicHighlighter>
    )
}
