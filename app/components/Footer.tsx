import { useTranslations } from "next-intl"
import { Button, ButtonArrow } from "@/components/ui/button"
import SectionHeader from "./SectionHeader"
import {
    CONTACT_EMAIL_HREF,
    GITHUB_PROFILE_URL,
    LINKEDIN_URL,
} from "@/lib/contact"

function ExternalLink({ href, label }: { href: string; label: string }) {
    return (
        <Button asChild variant="link" size="md">
            <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <ButtonArrow />
            </a>
        </Button>
    )
}

export default function Footer() {
    const t = useTranslations("contact")
    const currentYear = new Date().getFullYear()

    return (
        <footer className="container-page">
            <section
                id="contact"
                className="pb-section"
                aria-labelledby="contact-heading"
            >
                <SectionHeader
                    id="contact-heading"
                    number={t("sectionNumber")}
                    title={t("sectionTitle")}
                />

                <div className="reveal relative isolate mt-12 overflow-hidden rounded-3xl border bg-card p-[clamp(--spacing(6),5vw,--spacing(16))] shadow-lg lg:mt-16">
                    {/* Decorative accent wash in the corner. */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute -end-1/4 -top-1/2 -z-10 aspect-square w-3/4 rounded-full bg-[radial-gradient(closest-side,var(--color-accent-soft),transparent)]"
                    />
                    <h3 className="text-display text-foreground">
                        {t("headline")}
                    </h3>

                    <p className="mt-6 max-w-prose text-lead text-muted-foreground">
                        {t("supporting")}
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                        {CONTACT_EMAIL_HREF ? (
                            <Button asChild size="lg">
                                <a href={CONTACT_EMAIL_HREF}>
                                    {t("sendEmail")}
                                    <ButtonArrow />
                                </a>
                            </Button>
                        ) : null}
                        {LINKEDIN_URL ? (
                            <ExternalLink href={LINKEDIN_URL} label={t("linkedin")} />
                        ) : null}
                        {GITHUB_PROFILE_URL ? (
                            <ExternalLink
                                href={GITHUB_PROFILE_URL}
                                label={t("github")}
                            />
                        ) : null}
                    </div>
                </div>
            </section>

            <div className="flex flex-col gap-2 border-t pt-6 pb-[max(--spacing(8),env(safe-area-inset-bottom))] text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <p>{t("copyright", { year: currentYear })}</p>
                <p>{t("footerCredit")}</p>
            </div>
        </footer>
    )
}
