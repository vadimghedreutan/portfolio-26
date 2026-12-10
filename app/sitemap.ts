import type { MetadataRoute } from "next"
import { routing } from "@/i18n/routing"
import { SITE_URL } from "@/lib/site"

// Public routes, without the locale prefix ("" is the home page).
const PAGES = [""]

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date()

    return PAGES.flatMap((page) => {
        const languages = {
            ...Object.fromEntries(
                routing.locales.map((l) => [l, `${SITE_URL}/${l}${page}`]),
            ),
            "x-default": `${SITE_URL}/${routing.defaultLocale}${page}`,
        }

        return routing.locales.map((locale) => ({
            url: `${SITE_URL}/${locale}${page}`,
            lastModified,
            changeFrequency: "monthly" as const,
            priority: page === "" ? 1.0 : 0.8,
            alternates: { languages },
        }))
    })
}
