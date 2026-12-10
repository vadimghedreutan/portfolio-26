import {
    Cloud,
    Container,
    Infinity as InfinityIcon,
    Network,
    Ship,
    Terminal,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button, ButtonArrow } from "@/components/ui/button"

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

export default function HeroIntro({
    greeting,
    headline,
    description,
    contactMe,
    aboutMe,
    networkingLabel,
}: HeroIntroProps) {
    return (
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-12">
            <div className="lg:col-span-7">
                <p className="text-lead text-muted-foreground">{greeting}</p>
                <h1
                    id="hero-heading"
                    className="mt-5 text-display text-foreground hyphens-auto sm:mt-6"
                >
                    {headline}
                </h1>
            </div>

            <div className="flex flex-col gap-7 motion-safe:animate-enter lg:col-span-5 lg:pb-2">
                <p className="max-w-prose text-lead text-muted-foreground">
                    {description}
                </p>
                <ul className="flex flex-wrap gap-2">
                    {STACK.map(({ label, Icon, localized }) => (
                        <li key={label}>
                            <Badge>
                                <Icon aria-hidden />
                                {localized ? networkingLabel : label}
                            </Badge>
                        </li>
                    ))}
                </ul>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Button asChild size="lg">
                        <a href="#contact">{contactMe}</a>
                    </Button>
                    <Button asChild variant="link" size="lg">
                        <a href="#about">
                            {aboutMe}
                            <ButtonArrow direction="down" />
                        </a>
                    </Button>
                </div>
            </div>
        </div>
    )
}
