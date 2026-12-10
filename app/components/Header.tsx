"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { Menu, X } from "lucide-react"
import LocaleSwitcher from "./LocaleSwitcher"
import ThemeSwitcher from "@/components/theme-switcher"
import { Button, ButtonArrow } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { GITHUB_PROFILE_URL, LINKEDIN_URL } from "@/lib/contact"

const SECTIONS = [
    { id: "about", labelKey: "about" },
    { id: "contact", labelKey: "contact" },
] as const

type SectionId = (typeof SECTIONS)[number]["id"]

/** Which in-page section currently crosses the middle of the viewport. */
function useActiveSection(): SectionId | null {
    const [active, setActive] = useState<SectionId | null>(null)

    useEffect(() => {
        const visible = new Set<string>()
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) visible.add(entry.target.id)
                    else visible.delete(entry.target.id)
                }
                const current = [...SECTIONS]
                    .reverse()
                    .find(({ id }) => visible.has(id))
                setActive(current?.id ?? null)
            },
            { rootMargin: "-45% 0px -45% 0px" },
        )
        for (const { id } of SECTIONS) {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        }
        return () => observer.disconnect()
    }, [])

    return active
}

/** Header scroll state: `scrolled` past the top, `hidden` while scrolling down. */
function useScrollState() {
    const [state, setState] = useState({ scrolled: false, hidden: false })

    useEffect(() => {
        let lastY = window.scrollY
        const onScroll = () => {
            const y = window.scrollY
            const scrolled = y > 8
            if (Math.abs(y - lastY) < 8) {
                setState((s) => (s.scrolled === scrolled ? s : { ...s, scrolled }))
                return
            }
            setState({ scrolled, hidden: y > lastY && y > 80 })
            lastY = y
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return state
}

function NavLink({
    href,
    label,
    active = false,
    external = false,
    onClick,
    className,
}: {
    href: string
    label: string
    active?: boolean
    external?: boolean
    onClick?: () => void
    className?: string
}) {
    return (
        <a
            href={href}
            onClick={onClick}
            aria-current={active ? "location" : undefined}
            {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            className={cn(
                "relative inline-flex items-center rounded-full font-medium transition-colors",
                active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                className,
            )}
        >
            {label}
        </a>
    )
}

export default function Header() {
    const t = useTranslations("header")
    const menuId = useId()
    const [open, setOpen] = useState(false)
    const toggleRef = useRef<HTMLButtonElement>(null)
    const menuRef = useRef<HTMLElement>(null)
    const activeSection = useActiveSection()
    const { scrolled, hidden } = useScrollState()

    const close = useCallback(() => setOpen(false), [])

    useEffect(() => {
        if (!open) return
        menuRef.current?.querySelector<HTMLElement>("a, button")?.focus()
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                close()
                toggleRef.current?.focus()
            }
        }
        const desktop = window.matchMedia("(min-width: 64rem)")
        const onDesktop = () => desktop.matches && close()
        document.addEventListener("keydown", onKey)
        desktop.addEventListener("change", onDesktop)
        document.body.style.overflow = "hidden"
        return () => {
            document.removeEventListener("keydown", onKey)
            desktop.removeEventListener("change", onDesktop)
            document.body.style.overflow = ""
        }
    }, [open, close])

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md backdrop-saturate-150 transition-[transform,border-color] duration-300",
                scrolled || open ? "border-border" : "border-transparent",
                hidden && !open && "max-lg:-translate-y-full",
            )}
        >
            <div className="container-page flex h-header items-center justify-between gap-4">
                <Link
                    href="/"
                    prefetch={false}
                    className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-base font-bold tracking-tight text-primary-foreground shadow-sm"
                    aria-label="Go to homepage"
                >
                    VG
                </Link>

                <nav
                    className="hidden items-center gap-1 lg:flex"
                    aria-label="Primary"
                >
                    {SECTIONS.map(({ id, labelKey }) => (
                        <NavLink
                            key={id}
                            href={`#${id}`}
                            label={t(labelKey)}
                            active={activeSection === id}
                            className="h-9 px-3.5 text-sm after:absolute after:inset-x-3.5 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent after:opacity-0 after:transition-opacity aria-[current]:after:opacity-100"
                        />
                    ))}
                    {LINKEDIN_URL ? (
                        <NavLink
                            href={LINKEDIN_URL}
                            label={t("linkedin")}
                            external
                            className="h-9 px-3.5 text-sm"
                        />
                    ) : null}
                </nav>

                <div className="flex items-center gap-2">
                    <LocaleSwitcher />
                    <ThemeSwitcher className="max-lg:hidden" />
                    {GITHUB_PROFILE_URL ? (
                        <Button
                            asChild
                            variant="inverse"
                            size="sm"
                            className="max-lg:hidden"
                        >
                            <a
                                href={GITHUB_PROFILE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {t("github")}
                                <ButtonArrow />
                            </a>
                        </Button>
                    ) : null}
                    <Button
                        ref={toggleRef}
                        type="button"
                        variant="secondary"
                        size="icon"
                        className="lg:hidden"
                        aria-expanded={open}
                        aria-controls={menuId}
                        aria-label={open ? t("menuClose") : t("menuOpen")}
                        onClick={() => setOpen((v) => !v)}
                    >
                        {open ? <X aria-hidden /> : <Menu aria-hidden />}
                    </Button>
                </div>
            </div>

            {open ? (
                <nav
                    ref={menuRef}
                    id={menuId}
                    aria-label="Mobile"
                    className="fixed inset-x-0 top-header flex h-[calc(100dvh-var(--spacing-header))] flex-col bg-background motion-safe:animate-enter-fast lg:hidden"
                >
                    {/* Links sit at the bottom of the sheet, within thumb reach. */}
                    <div className="container-page flex flex-1 flex-col justify-end gap-8 pb-[max(--spacing(6),env(safe-area-inset-bottom))]">
                        <ul className="flex flex-col">
                            {SECTIONS.map(({ id, labelKey }) => (
                                <li key={id} className="border-b">
                                    <NavLink
                                        href={`#${id}`}
                                        label={t(labelKey)}
                                        active={activeSection === id}
                                        onClick={close}
                                        className="min-h-16 w-full rounded-none text-h3"
                                    />
                                </li>
                            ))}
                            {LINKEDIN_URL ? (
                                <li className="border-b">
                                    <NavLink
                                        href={LINKEDIN_URL}
                                        label={t("linkedin")}
                                        external
                                        className="min-h-16 w-full rounded-none text-h3"
                                    />
                                </li>
                            ) : null}
                        </ul>
                        <div className="flex items-center justify-between gap-4">
                            <ThemeSwitcher />
                            {GITHUB_PROFILE_URL ? (
                                <Button asChild variant="inverse" size="lg" className="flex-1">
                                    <a
                                        href={GITHUB_PROFILE_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {t("github")}
                                        <ButtonArrow />
                                    </a>
                                </Button>
                            ) : null}
                        </div>
                    </div>
                </nav>
            ) : null}
        </header>
    )
}
