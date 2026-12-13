import { useTranslations } from "next-intl"
import SectionHeader from "./SectionHeader"
import BlackForestIllustration from "./BlackForestIllustration"

export default function Footer() {
    const t = useTranslations("offTheClock")
    const f = useTranslations("footer")
    const currentYear = new Date().getFullYear()

    return (
        <footer className="container-page">
            <section
                id="off-the-clock"
                className="pb-section"
                aria-labelledby="off-the-clock-heading"
            >
                <SectionHeader
                    id="off-the-clock-heading"
                    number={t("sectionNumber")}
                    title={t("sectionTitle")}
                />

                <div className="reveal relative isolate mt-12 grid items-center gap-8 overflow-hidden rounded-3xl border bg-card [--card-padding:clamp(--spacing(6),5vw,--spacing(16))] p-(--card-padding) shadow-lg lg:mt-16 lg:grid-cols-[42fr_58fr] lg:gap-10 dark:bg-[radial-gradient(ellipse_65%_100%_at_75%_60%,color-mix(in_oklch,var(--color-accent)_12%,transparent),color-mix(in_oklch,var(--color-accent)_5%,transparent)_40%,transparent)]">
                    {/* Decorative accent wash in the corner (light mode); dark mode
                        uses the soft glow behind the bike set on the card. */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute dark:hidden -end-1/4 -top-1/2 -z-10 aspect-square w-3/4 rounded-full bg-[radial-gradient(closest-side,var(--color-accent-soft),transparent)]"
                    />
                    <p className="max-w-xl text-[clamp(1.5rem,1rem+1.5vw,2.25rem)] leading-[1.25] font-medium tracking-tight text-foreground italic">
                        {t("text")}
                    </p>

                    {/* Two-column layout: bleed into the top/right padding so the
                        card's rounded corner crops the tree top. The mask softens
                        the hard cut on the left edge. */}
                    <BlackForestIllustration className="[mask-image:linear-gradient(to_right,transparent,black_12%)] lg:-me-(--card-padding) lg:-mt-(--card-padding) lg:w-[calc(100%+var(--card-padding))] lg:max-w-none lg:self-start" />
                </div>
            </section>

            <div className="flex flex-col gap-2 border-t pt-6 pb-[max(--spacing(8),env(safe-area-inset-bottom))] text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <p>{f("copyright", { year: currentYear })}</p>
                <p>{f("footerCredit")}</p>
            </div>
        </footer>
    )
}
