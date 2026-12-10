import "./globals.css"
import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"
import { Bricolage_Grotesque } from "next/font/google"
import { NextIntlClientProvider, hasLocale } from "next-intl"
import {
    setRequestLocale,
    getMessages,
    getTranslations,
} from "next-intl/server"

import { routing } from "@/i18n/routing"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { ThemeProvider } from "@/components/theme-provider"
import { GITHUB_PROFILE_URL, LINKEDIN_URL, X_URL } from "@/lib/contact"
import { SITE_NAME, SITE_URL, TWITTER_HANDLE } from "@/lib/site"

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: "metadata" })
    const title = t("title")
    const description = t("description")
    const url = `/${locale}`

    return {
        metadataBase: new URL(SITE_URL),
        title: {
            default: title,
            template: `%s | ${SITE_NAME}`,
        },
        description,
        keywords: t("keywords").split(", "),
        authors: [{ name: SITE_NAME, url: SITE_URL }],
        alternates: {
            canonical: url,
            languages: {
                en: "/en",
                de: "/de",
                "x-default": "/en",
            },
        },
        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            images: [{ url: "/og.jpg", width: 1920, height: 1080 }],
            locale: OG_LOCALES[locale] ?? OG_LOCALES.en,
            alternateLocale: Object.entries(OG_LOCALES)
                .filter(([l]) => l !== locale)
                .map(([, ogLocale]) => ogLocale),
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            site: TWITTER_HANDLE,
            creator: TWITTER_HANDLE,
            images: ["/og.jpg"],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        icons: { shortcut: "/favicon.ico", apple: "/apple-touch-icon.png" },
        verification: { google: "5cP42JTz0Y4vOZy_JAj7frAPm0KxsugsuzJ93GJQg5o" },
    }
}

/** Open Graph expects language_TERRITORY with an underscore. */
const OG_LOCALES: Record<string, string> = { en: "en_US", de: "de_DE" }

// Variable font: every weight plus the optical-size axis from one file.
const bricolageGrotesque = Bricolage_Grotesque({
    subsets: ["latin", "latin-ext"],
    axes: ["opsz"],
    display: "swap",
    variable: "--font-bricolage",
})

export default async function RootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode
    params: Promise<{ locale: string }>
}>) {
    const { locale } = await params

    if (!hasLocale(routing.locales, locale)) {
        notFound()
    }

    setRequestLocale(locale)
    const messages = await getMessages()
    const t = await getTranslations({ locale, namespace: "header" })
    const m = await getTranslations({ locale, namespace: "metadata" })

    // type="application/ld+json" is a data block, not an executable script.
    const personJsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: SITE_NAME,
        jobTitle: "Systems Administrator & Developer (DevOps & Cloud focus)",
        url: SITE_URL,
        image: `${SITE_URL}/profile_art.webp`,
        description: m("description"),
        address: {
            "@type": "PostalAddress",
            addressLocality: "Pforzheim",
            addressCountry: "DE",
        },
        sameAs: [LINKEDIN_URL, GITHUB_PROFILE_URL, X_URL],
        knowsAbout: m("keywords")
            .split(", ")
            .filter((topic) => topic !== SITE_NAME),
    }

    return (
        <html
            lang={locale}
            className={bricolageGrotesque.variable}
            suppressHydrationWarning
        >
            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(personJsonLd).replace(
                            /</g,
                            "\\u003c",
                        ),
                    }}
                />
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <NextIntlClientProvider messages={messages}>
                        <a
                            href="#main-content"
                            className="fixed start-4 top-4 z-60 -translate-y-24 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-lg focus:translate-y-0 motion-safe:transition-transform"
                        >
                            {t("skipToContent")}
                        </a>
                        <div className="flex min-h-svh flex-col">
                            <Header />
                            <main
                                id="main-content"
                                tabIndex={-1}
                                className="flex-1 overflow-x-clip focus-visible:outline-none"
                            >
                                {children}
                            </main>
                            <Footer />
                        </div>
                    </NextIntlClientProvider>
                </ThemeProvider>
            </body>
        </html>
    )
}
