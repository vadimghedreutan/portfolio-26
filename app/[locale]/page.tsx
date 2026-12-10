import { getTranslations } from "next-intl/server"
import IntroSection from "../components/IntroSection"
import AboutSection from "../components/AboutSection"
import { GITHUB_PROFILE_URL, LINKEDIN_URL } from "@/lib/contact"

const SITE_URL = "https://vadimghedreutan.net"

export default async function Home({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params

    const h = await getTranslations("hero")
    const m = await getTranslations({ locale, namespace: "metadata" })

    // Rendered on the server; type="application/ld+json" is a data block, so
    // React does not treat it as an executable script on client navigation.
    const personJsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Vadim Ghedreutan",
        url: `${SITE_URL}/${locale}`,
        image: `${SITE_URL}/profile_art.webp`,
        description: m("description"),
        address: {
            "@type": "PostalAddress",
            addressLocality: "Pforzheim",
            addressCountry: "DE",
        },
        sameAs: [GITHUB_PROFILE_URL, LINKEDIN_URL],
        knowsAbout: m("keywords")
            .split(", ")
            .filter((topic) => topic !== "Vadim Ghedreutan"),
    }

    return (
        <main className="mx-auto w-full max-w-6xl px-5 sm:px-10">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(personJsonLd).replace(
                        /</g,
                        "\\u003c",
                    ),
                }}
            />
            <IntroSection
                greeting={h("greeting")}
                headline={h("headline")}
                description={h("description")}
                contactMe={h("contactMe")}
                aboutMe={h("aboutMe")}
                networkingLabel={h("focusNetworking")}
            />
            <AboutSection />
        </main>
    )
}
