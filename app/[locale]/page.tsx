import { getTranslations } from "next-intl/server"
import IntroSection from "../components/IntroSection"
import AboutSection from "../components/AboutSection"

export default async function Home({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    const h = await getTranslations({ locale, namespace: "hero" })

    return (
        <div className="container-page">
            <IntroSection
                greeting={h("greeting")}
                headline={h("headline")}
                description={h("description")}
                contactMe={h("contactMe")}
                aboutMe={h("aboutMe")}
                networkingLabel={h("focusNetworking")}
            />
            <AboutSection />
        </div>
    )
}
