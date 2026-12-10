import HeroIntro from "./intro/HeroIntro"
import WhatIDoComposition from "./intro/WhatIDoComposition"

type IntroSectionProps = {
    greeting: string
    headline: string
    description: string
    contactMe: string
    aboutMe: string
    networkingLabel: string
}

export default function IntroSection(props: IntroSectionProps) {
    return (
        <>
            <section
                className="pt-[clamp(--spacing(10),8vw,--spacing(24))] pb-[clamp(--spacing(12),7vw,--spacing(20))]"
                aria-labelledby="hero-heading"
            >
                <HeroIntro {...props} />
            </section>
            <WhatIDoComposition />
        </>
    )
}
