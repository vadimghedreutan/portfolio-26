/** Shared look for small segmented controls (theme + language switchers). */
export const segmentedRootClass =
    "relative isolate inline-flex items-center rounded-full border border-border bg-muted p-0.5"

export const segmentedItemClass =
    "relative inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-xs font-semibold tracking-wide transition-colors pointer-coarse:h-11 pointer-coarse:min-w-11"

export const segmentedItemStateClass = {
    active: "text-foreground",
    inactive: "text-muted-foreground hover:text-foreground",
} as const

export const segmentedThumbClass =
    "absolute inset-0 -z-10 rounded-full bg-card shadow-sm"
