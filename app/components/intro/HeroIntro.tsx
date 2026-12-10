"use client"

import { motion, useReducedMotion } from "motion/react"
import {
    ArrowUpRight,
    Cloud,
    Container,
    Infinity as InfinityIcon,
    Network,
    Ship,
    Terminal,
} from "lucide-react"

// Technical focus areas (not a list of claimed expertise levels).
const STACK = [
    { label: "Linux", Icon: Terminal },
    { label: "DevOps", Icon: InfinityIcon },
    { label: "Cloud", Icon: Cloud },
    // Label comes from translations (hero.focusNetworking); the rest are
    // product/technology names that stay the same in every language.
    { label: "Networking", Icon: Network, localized: true },
    { label: "Docker", Icon: Container },
    { label: "Kubernetes", Icon: Ship },
]

type HeroIntroProps = {
    greeting: string
    headline: string
    description: string
    contactMe: string
    aboutMe: string
    networkingLabel: string
}

function ArrowLink({
    href,
    label,
    reduceMotion,
}: {
    href: string
    label: string
    reduceMotion: boolean
}) {
    return (
        <a
            href={href}
            className="group/about inline-flex min-h-9 items-center gap-0.5 rounded-sm text-sm font-medium text-foreground underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-base"
        >
            <span>{label}</span>
            <motion.span
                aria-hidden
                className="inline-flex transition-transform group-focus-visible/about:translate-x-0.5 group-focus-visible/about:-translate-y-0.5"
                initial={false}
                whileHover={reduceMotion ? undefined : { x: 2, y: -2 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
            >
                <ArrowUpRight size={16} aria-hidden />
            </motion.span>
        </a>
    )
}

export default function HeroIntro({
    greeting,
    headline,
    description,
    contactMe,
    aboutMe,
    networkingLabel,
}: HeroIntroProps) {
    const reduceMotion = useReducedMotion() ?? false
    const initial = reduceMotion ? false : { opacity: 0, y: 14 }
    const animate = reduceMotion ? undefined : { opacity: 1, y: 0 }

    return (
        <motion.div
            className="flex min-w-0 flex-col gap-5 sm:gap-6 xl:pb-10"
            initial={initial}
            animate={animate}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <p className="text-base text-muted-foreground sm:text-lg">
                {greeting}
            </p>
            <h1
                id="hero-heading"
                className="max-w-[6.5em] text-[clamp(2.5rem,7vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-foreground md:max-w-2xl xl:max-w-[6.5em]"
            >
                {headline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg xl:max-w-[25rem]">
                {description}
            </p>
            <ul className="-mt-1 flex max-w-xl flex-wrap gap-2 xl:max-w-[25rem]">
                {STACK.map(({ label, Icon, localized }) => (
                    <li
                        key={label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs font-medium text-foreground"
                    >
                        <Icon className="size-3.5 text-muted-foreground" aria-hidden />
                        {localized ? networkingLabel : label}
                    </li>
                ))}
            </ul>
            <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                    href="#contact"
                    className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-base"
                >
                    {contactMe}
                </a>
                <ArrowLink
                    href="#about"
                    label={aboutMe}
                    reduceMotion={reduceMotion}
                />
            </div>
        </motion.div>
    )
}
