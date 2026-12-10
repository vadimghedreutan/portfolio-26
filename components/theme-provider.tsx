"use client"

import { useLayoutEffect, useSyncExternalStore } from "react"
import {
    ThemeProvider as NextThemesProvider,
    type ThemeProviderProps,
} from "next-themes"

const subscribe = () => () => {}

// EN <-> DE remounts the [locale] root layout; React 19 then strips every
// attribute from the reused <html>. next-themes restores the theme only after
// paint, so dark mode flashes light. Restore it before paint (defaults mirror
// next-themes'). No deps: a cheap no-op unless the theme attribute was lost.
function useRestoreThemeBeforePaint({
    attribute = "data-theme",
    value,
    themes = ["light", "dark"],
    storageKey = "theme",
    enableSystem = true,
    defaultTheme = enableSystem ? "system" : "light",
    forcedTheme,
    enableColorScheme = true,
}: ThemeProviderProps) {
    useLayoutEffect(() => {
        const root = document.documentElement
        const attrs = Array.isArray(attribute) ? attribute : [attribute]
        const names = themes.map((t) => value?.[t] ?? t)
        const has = (a: string) =>
            a === "class" ? names.some((n) => root.classList.contains(n)) : root.hasAttribute(a)
        if (attrs.some(has)) return // e.g. first page load: next-themes' script ran

        let stored: string | null = null
        try {
            stored = localStorage.getItem(storageKey)
        } catch {} // storage unavailable: fall back to defaultTheme / OS
        const valid = !!stored && (themes.includes(stored) || (enableSystem && stored === "system"))
        let theme = forcedTheme ?? (valid && stored ? stored : defaultTheme)
        if (theme === "system")
            theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"

        const name = value?.[theme] ?? theme
        for (const a of attrs) {
            if (a === "class") root.classList.add(name)
            else root.setAttribute(a, name)
        }
        if (enableColorScheme && (theme === "light" || theme === "dark"))
            root.style.colorScheme = theme
    })
}

export function ThemeProvider({
    children,
    scriptProps,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
    useRestoreThemeBeforePaint(props)
    // next-themes renders an inline <script> that applies the stored theme
    // before paint. It only matters in server-rendered HTML: when this provider
    // mounts on the client instead (switching locale remounts the [locale] root
    // layout), React never executes it and warns about the script tag. Mark it
    // as a non-executable data block for client mounts only; SSR and hydration
    // still render the executable script unchanged.
    const isClientMount = useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    )

    return (
        <NextThemesProvider
            {...props}
            scriptProps={
                isClientMount ? { ...scriptProps, type: "text/plain" } : scriptProps
            }
        >
            {children}
        </NextThemesProvider>
    )
}
