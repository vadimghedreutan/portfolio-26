"use client"

import { useLocale } from "next-intl"
import { Link, usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import {
    segmentedItemClass,
    segmentedItemStateClass,
    segmentedRootClass,
    segmentedThumbClass,
} from "@/components/ui/segmented"

const LOCALES = ["en", "de"] as const

export default function LocaleSwitcher() {
    const locale = useLocale()
    const pathname = usePathname()

    return (
        <div className={segmentedRootClass}>
            {LOCALES.map((l) => {
                const active = l === locale
                return (
                    <Link
                        key={l}
                        href={pathname}
                        locale={l}
                        prefetch={false}
                        className={cn(
                            segmentedItemClass,
                            active
                                ? segmentedItemStateClass.active
                                : segmentedItemStateClass.inactive,
                        )}
                        aria-current={active ? "true" : undefined}
                        aria-label={`Switch language to ${l.toUpperCase()}`}
                    >
                        {active ? (
                            <span aria-hidden className={segmentedThumbClass} />
                        ) : null}
                        {l.toUpperCase()}
                    </Link>
                )
            })}
        </div>
    )
}
