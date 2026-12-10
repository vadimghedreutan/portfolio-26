"use client"

import { useSyncExternalStore } from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

const subscribe = () => () => {}

export function ThemeProvider({
    children,
    scriptProps,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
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
