import Image from "next/image"
import { useTranslations } from "next-intl"
import SectionHeader from "./SectionHeader"

const timelineKeys = [
    {
        country: "timelineMoldovaCountry",
        detail: "timelineMoldovaDetail",
    },
    {
        country: "timelinePortugalCountry",
        detail: "timelinePortugalDetail",
    },
    {
        country: "timelineGermanyCountry",
        detail: "timelineGermanyDetail",
    },
] as const

export default function AboutSection() {
    const t = useTranslations("about")

    return (
        <section
            id="about"
            className="pb-section"
            aria-labelledby="about-heading"
        >
            <SectionHeader
                id="about-heading"
                number={t("sectionNumber")}
                title={t("sectionTitle")}
            />

            <div className="reveal mt-12 grid items-start gap-12 md:grid-cols-12 md:gap-x-10 lg:mt-16 lg:gap-x-16">
                <figure className="w-full max-w-2xs rounded-3xl border bg-card p-2 shadow-md md:col-span-5 md:row-start-1 md:max-w-xs lg:col-span-4">
                    <Image
                        src="/profile_art.webp"
                        alt={t("portraitAlt")}
                        width={887}
                        height={861}
                        sizes="(min-width: 768px) 320px, 288px"
                        className="h-auto w-full rounded-2xl bg-muted"
                    />
                </figure>

                <div className="min-w-0 md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1 lg:col-start-6">
                    <h3 className="text-h2 text-foreground">
                        {t("headlineLine1")}
                        <br />
                        {t("headlineLine2")}
                    </h3>

                    <div className="mt-8 max-w-prose space-y-5 text-lead text-muted-foreground">
                        <p>{t("bioParagraph1")}</p>
                        <p>{t("bioParagraph2")}</p>
                        <p>{t("bioParagraph3")}</p>
                    </div>
                </div>

                <div className="min-w-0 md:col-span-5 md:row-start-2 lg:col-span-4">
                    <h3 className="text-h3 text-foreground">
                        {t("journeyLine1")}
                        <br />
                        <span className="text-muted-foreground">
                            {t("journeyLine2")}
                        </span>
                    </h3>

                    <ol className="mt-6 space-y-5 border-s border-border-strong ps-6">
                        {timelineKeys.map(({ country, detail }) => (
                            <li key={country} className="relative">
                                <span
                                    aria-hidden
                                    className="absolute -start-6 top-1.5 size-2.5 -translate-x-1/2 rounded-full border-2 border-background bg-accent ring-1 ring-accent/30 rtl:translate-x-1/2"
                                />
                                <p className="font-semibold text-foreground">
                                    {t(country)}
                                </p>
                                <p className="mt-0.5 text-muted-foreground">
                                    {t(detail)}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}
