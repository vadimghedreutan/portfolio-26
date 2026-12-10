"use client"

import { useRef, useSyncExternalStore, type KeyboardEvent } from "react"
import { flushSync } from "react-dom"
import { useTheme } from "next-themes"
import { useTranslations } from "next-intl"
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    segmentedItemClass,
    segmentedItemStateClass,
    segmentedRootClass,
    segmentedThumbClass,
} from "@/components/ui/segmented"

const subscribe = () => () => {}

type ThemeValue = "light" | "system" | "dark"

const OPTIONS: { value: ThemeValue; Icon: LucideIcon }[] = [
    { value: "light", Icon: Sun },
    { value: "system", Icon: Monitor },
    { value: "dark", Icon: Moon },
]

// The thumb slides under the active option; only transform is animated.
const THUMB_OFFSET = ["translate-x-0", "translate-x-full", "translate-x-[200%]"]

export default function ThemeSwitcher({ className }: { className?: string }) {
    const t = useTranslations("theme")
    const { theme, setTheme } = useTheme()
    // false during SSR and hydration, true afterwards (the theme is only
    // known on the client).
    const mounted = useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    )
    const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

    const current = mounted ? (theme ?? "system") : null
    const activeIndex = OPTIONS.findIndex((o) => o.value === current)

    // Crossfade the whole page between schemes where View Transitions exist.
    const applyTheme = (value: ThemeValue) => {
        const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches
        if (!document.startViewTransition || reduce) {
            setTheme(value)
            return
        }
        document.startViewTransition(() => flushSync(() => setTheme(value)))
    }

    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        const from = Math.max(0, activeIndex)
        const step =
            e.key === "ArrowRight" || e.key === "ArrowDown"
                ? 1
                : e.key === "ArrowLeft" || e.key === "ArrowUp"
                  ? -1
                  : 0
        let next = from
        if (step) next = (from + step + OPTIONS.length) % OPTIONS.length
        else if (e.key === "Home") next = 0
        else if (e.key === "End") next = OPTIONS.length - 1
        else return
        e.preventDefault()
        applyTheme(OPTIONS[next].value)
        buttonRefs.current[next]?.focus()
    }

    return (
        <div
            role="radiogroup"
            aria-label={t("label")}
            className={cn(segmentedRootClass, className)}
            onKeyDown={onKeyDown}
        >
            <div className="pointer-events-none absolute inset-0.5" aria-hidden>
                {activeIndex >= 0 ? (
                    <span
                        className={cn(
                            segmentedThumbClass,
                            "w-1/3 transition-transform duration-300 motion-reduce:transition-none",
                            THUMB_OFFSET[activeIndex],
                        )}
                    />
                ) : null}
            </div>
            {OPTIONS.map(({ value, Icon }, i) => {
                const active = i === activeIndex
                const label = t(value)
                return (
                    <button
                        key={value}
                        ref={(el) => {
                            buttonRefs.current[i] = el
                        }}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        aria-label={label}
                        title={label}
                        tabIndex={active || (activeIndex < 0 && i === 0) ? 0 : -1}
                        disabled={!mounted}
                        onClick={() => applyTheme(value)}
                        className={cn(
                            segmentedItemClass,
                            "px-0",
                            active
                                ? segmentedItemStateClass.active
                                : segmentedItemStateClass.inactive,
                        )}
                    >
                        <Icon className="size-4" aria-hidden />
                    </button>
                )
            })}
        </div>
    )
}
