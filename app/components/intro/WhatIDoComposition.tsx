"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"
import { useTranslations } from "next-intl"
import { Pause, Play } from "lucide-react"
import { Button, ButtonArrow } from "@/components/ui/button"
import { GITHUB_PROFILE_URL } from "@/lib/contact"
import { useDemoCycle } from "./useDemoCycle"
import {
    DEPLOY_STEP_KEYS,
    DeploymentCard,
    DevelopmentCard,
    FirewallCard,
    MonitoringCard,
    NetworkingCard,
    ServerCard,
    SystemAdminCard,
    TERMINAL_COMMAND,
} from "./WhatIDoCards"

export default function WhatIDoComposition() {
    const t = useTranslations("whatIDo")
    const reduceMotion = useReducedMotion() ?? false
    const [paused, setPaused] = useState(false)
    const [inView, setInView] = useState(false)
    // Set once the terminal is actually on screen; cleared when the whole
    // composition leaves the viewport. The cycle (and the typing, which starts
    // at phase 0) only runs after this, so the prompt is never seen empty.
    const [started, setStarted] = useState(false)
    const rootRef = useRef<HTMLElement>(null)
    const terminalRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const root = rootRef.current
        const terminal = terminalRef.current
        if (!root || !terminal) return
        const rootObserver = new IntersectionObserver(
            ([entry]) => {
                setInView(entry.isIntersecting)
                if (!entry.isIntersecting) setStarted(false)
            },
            { threshold: 0.12 },
        )
        const terminalObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setStarted(true)
            },
            { threshold: 0.6 },
        )
        rootObserver.observe(root)
        terminalObserver.observe(terminal)
        return () => {
            rootObserver.disconnect()
            terminalObserver.disconnect()
        }
    }, [])

    const animEnabled = !reduceMotion
    const { phase, progress } = useDemoCycle({
        enabled: animEnabled,
        inView: inView && started,
        paused,
    })

    const activeMain = reduceMotion ? 0 : phase % 3

    const commandLength = TERMINAL_COMMAND.length
    const deployStepCount = DEPLOY_STEP_KEYS.length

    const typedLength = useMemo(() => {
        // Before the card has been seen, show the finished command rather than
        // an empty prompt.
        if (reduceMotion || !started || activeMain !== 0) return commandLength

        // Finish typing ~60% into the phase so "Started" stays readable.
        const local = (progress * 6) % 1
        return Math.min(commandLength, Math.floor(local * commandLength * 1.6))
    }, [activeMain, progress, reduceMotion, started, commandLength])

    const showReady = typedLength >= commandLength

    const visibleRows = reduceMotion
        ? 3
        : activeMain === 2
          ? Math.min(3, 1 + Math.floor(((progress * 6) % 1) * 4))
          : 3

    const visibleSteps = reduceMotion
        ? deployStepCount
        : phase === 3
          ? Math.min(
                deployStepCount,
                1 + Math.floor(((progress * 6) % 1) * deployStepCount),
            )
          : phase > 3
            ? deployStepCount
            : 1

    const cpuPct = reduceMotion
        ? 24
        : 22 + Math.round(Math.sin(progress * Math.PI * 2) * 4)
    const memPct = reduceMotion
        ? 56
        : 54 + Math.round(Math.cos(progress * Math.PI * 2) * 3)

    const togglePause = useCallback(() => setPaused((p) => !p), [])

    return (
        <section
            ref={rootRef}
            aria-labelledby="what-i-do-heading"
            className="@container/bento pb-section"
        >
            <div className="mb-4 flex min-h-11 items-center justify-between gap-4">
                <h2
                    id="what-i-do-heading"
                    className="text-eyebrow uppercase text-muted-foreground"
                >
                    {t("sectionLabel")}
                </h2>
                {animEnabled ? (
                    <>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={togglePause}
                            aria-label={
                                paused ? t("playAnimation") : t("pauseAnimation")
                            }
                            className="-me-3 @2xl/bento:hidden"
                        >
                            {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={togglePause}
                            className="-me-4 hidden @2xl/bento:inline-flex"
                        >
                            {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
                            {paused ? t("resumeAnimation") : t("pauseAnimation")}
                        </Button>
                    </>
                ) : (
                    <span className="sr-only">{t("animationStatic")}</span>
                )}
            </div>

            {/* Sunken panel with a faint dot grid; purely decorative. */}
            <div className="relative isolate rounded-3xl border bg-muted p-2 sm:p-3 @2xl/bento:p-4">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(circle,var(--color-border-strong)_1px,transparent_1px)] bg-size-[--spacing(6)_--spacing(6)] mask-[radial-gradient(ellipse_at_center,black,transparent_80%)]"
                />
                <div className="grid grid-cols-1 gap-2 sm:gap-3 @2xl/bento:grid-cols-2 @4xl/bento:grid-cols-6">
                    <div
                        ref={terminalRef}
                        className="@4xl/bento:col-span-3"
                    >
                        <DevelopmentCard
                            active={activeMain === 0}
                            typedLength={typedLength}
                            showReady={showReady}
                        />
                    </div>
                    <NetworkingCard
                        active={activeMain === 1}
                        pulse={activeMain === 1 && !reduceMotion}
                        className="@4xl/bento:col-span-3"
                    />
                    <SystemAdminCard
                        active={activeMain === 2}
                        visibleRows={visibleRows}
                        className="@2xl/bento:col-span-2 @4xl/bento:col-span-4"
                    />
                    <ServerCard
                        cpuPct={cpuPct}
                        memPct={memPct}
                        className="hidden @2xl/bento:flex @4xl/bento:col-span-2"
                    />
                    <DeploymentCard
                        visibleSteps={visibleSteps}
                        className="@4xl/bento:col-span-2"
                    />
                    <FirewallCard className="hidden @2xl/bento:flex @4xl/bento:col-span-2" />
                    <MonitoringCard className="hidden @2xl/bento:flex @4xl/bento:col-span-2" />
                </div>
            </div>

            {GITHUB_PROFILE_URL ? (
                <div className="mt-6 flex justify-end">
                    <Button
                        asChild
                        variant="secondary"
                        className="w-full sm:w-auto"
                    >
                        <a
                            href={GITHUB_PROFILE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t("viewGithub")}
                            <ButtonArrow />
                        </a>
                    </Button>
                </div>
            ) : null}
        </section>
    )
}
