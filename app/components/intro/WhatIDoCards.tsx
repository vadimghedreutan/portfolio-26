"use client"

import {
    Code2,
    Globe,
    Monitor,
    Network,
    Server,
    Shield,
    Cloud,
    Check,
    Terminal,
    Activity,
    Container,
    ChevronRight,
} from "lucide-react"
import { Fragment } from "react"
import { useTranslations } from "next-intl"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/*
 * Compact vs. full card content switches on the width of the `bento`
 * container (see WhatIDoComposition), not the viewport.
 */

export const TERMINAL_COMMAND = "go run ./cmd/api"

const DEV_STACK = [
    { label: "Next.js", mark: "N", markClass: "rounded-full" },
    { label: "TypeScript", mark: "TS", markClass: "rounded-sm" },
    { label: "Go", mark: "Go", markClass: "rounded-sm" },
]

export const DEPLOY_STEP_KEYS = [
    "deployStep1",
    "deployStep2",
    "deployStep3",
    "deployStep4",
] as const

function CardShell({
    children,
    className,
    active = false,
}: {
    children: React.ReactNode
    className?: string
    active?: boolean
}) {
    // The active highlight is a pseudo-element faded with opacity only.
    return (
        <div
            data-active={active || undefined}
            className={cn(
                "relative flex h-full flex-col rounded-2xl border bg-card p-4 text-card-foreground shadow-sm @2xl/bento:p-5",
                "after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:border after:border-accent/45 after:shadow-md after:opacity-0 after:transition-opacity after:duration-700 data-active:after:opacity-100",
                className,
            )}
        >
            {children}
        </div>
    )
}

function CardHeader({
    icon,
    title,
    description,
    active,
}: {
    icon: React.ReactNode
    title: string
    description: string
    active: boolean
}) {
    return (
        <div className="flex items-start gap-3">
            <span
                className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-700 [&>svg]:size-4.5",
                    active
                        ? "bg-accent text-accent-foreground"
                        : "bg-accent-soft text-accent",
                )}
            >
                {icon}
            </span>
            <div className="min-w-0">
                <h3 className="text-base font-semibold leading-tight text-foreground">
                    {title}
                </h3>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">
                    {description}
                </p>
            </div>
        </div>
    )
}

/** Smaller title row for the supporting cards. */
function CardTitle({
    icon,
    title,
    aside,
}: {
    icon: React.ReactNode
    title: string
    aside?: React.ReactNode
}) {
    return (
        <div className="flex items-center gap-2.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground [&>svg]:size-3.5">
                {icon}
            </span>
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            {aside ? <span className="ms-auto">{aside}</span> : null}
        </div>
    )
}

function StatusDot({ className }: { className?: string }) {
    return (
        <span
            aria-hidden
            className={cn("size-1.5 shrink-0 rounded-full bg-success", className)}
        />
    )
}

export function DevelopmentCard({
    active,
    typedLength,
    showReady,
    className,
}: {
    active: boolean
    typedLength: number
    showReady: boolean
    className?: string
}) {
    const t = useTranslations("whatIDo")
    const command = TERMINAL_COMMAND
    const visible = command.slice(0, typedLength)

    return (
        <CardShell active={active} className={className}>
            <CardHeader
                icon={<Code2 aria-hidden />}
                title={t("developmentTitle")}
                description={t("developmentDescription")}
                active={active}
            />
            <div className="mt-4 rounded-xl border bg-muted px-3.5 py-3 font-mono text-xs">
                <div
                    className="mb-2 hidden gap-1.5 @2xl/bento:flex"
                    aria-hidden
                >
                    <span className="size-2 rounded-full bg-border-strong" />
                    <span className="size-2 rounded-full bg-border-strong" />
                    <span className="size-2 rounded-full bg-border-strong" />
                </div>
                <p className="hidden text-muted-foreground @2xl/bento:block">
                    ~/api
                </p>
                <p className="text-foreground @2xl/bento:mt-0.5">
                    <span className="text-success">$</span> {visible}
                    {!showReady && typedLength < command.length ? (
                        <span
                            aria-hidden
                            className="ms-0.5 inline-block h-3 w-px animate-pulse bg-foreground align-middle"
                        />
                    ) : null}
                </p>
                <p
                    className={cn(
                        "mt-0.5 text-foreground transition-opacity duration-500",
                        showReady ? "opacity-100" : "opacity-0",
                    )}
                >
                    <span className="text-success">✓</span>{" "}
                    {t("terminalReady")}
                </p>
            </div>
            <ul className="mt-auto hidden flex-wrap gap-2 pt-4 @2xl/bento:flex">
                {DEV_STACK.map(({ label, mark, markClass }) => (
                    <li key={label}>
                        <Badge>
                            <span
                                aria-hidden
                                className={cn(
                                    "flex size-4 items-center justify-center bg-primary font-mono text-3xs font-bold text-primary-foreground",
                                    markClass,
                                )}
                            >
                                {mark}
                            </span>
                            {label}
                        </Badge>
                    </li>
                ))}
            </ul>
        </CardShell>
    )
}

export function NetworkingCard({
    active,
    pulse,
    className,
}: {
    active: boolean
    pulse: boolean
    className?: string
}) {
    const t = useTranslations("whatIDo")

    return (
        <CardShell active={active} className={className}>
            <CardHeader
                icon={<Network aria-hidden />}
                title={t("networkingTitle")}
                description={t("networkingDescription")}
                active={active}
            />
            <div className="mt-4 flex flex-wrap items-center gap-1 @2xl/bento:hidden">
                {["Internet", "Router", "Switch", "Server"].map((label, i) => (
                    <Fragment key={label}>
                        {i > 0 ? (
                            <ChevronRight
                                className="size-3 text-muted-foreground"
                                aria-hidden
                            />
                        ) : null}
                        <span className="rounded-lg border bg-card px-2 py-1 text-xs font-medium shadow-xs">
                            {label}
                        </span>
                    </Fragment>
                ))}
            </div>
            <div className="my-auto hidden flex-col items-center pt-5 @2xl/bento:flex">
                <TopologyNode icon={<Globe />} label="Internet" />
                <svg
                    viewBox="0 0 2 14"
                    className="h-3.5 w-0.5 text-border-strong"
                    aria-hidden
                >
                    <line
                        x1="1"
                        y1="0"
                        x2="1"
                        y2="14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                </svg>
                <TopologyNode icon={<Network />} label="Router" />
                <svg
                    viewBox="0 0 200 28"
                    className="h-7 w-full max-w-56 text-border-strong"
                    aria-hidden
                >
                    <path
                        d="M100 0 V12 H40 V28 M100 12 H160 V28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle
                        r="3"
                        cx="100"
                        cy="12"
                        className={cn(
                            "fill-success",
                            pulse ? "animate-pulse opacity-100" : "opacity-0",
                        )}
                    />
                </svg>
                <div className="flex w-full max-w-64 justify-between gap-2">
                    <TopologyNode icon={<Network />} label="Switch" />
                    <TopologyNode icon={<Server />} label="Server" />
                </div>
            </div>
        </CardShell>
    )
}

function TopologyNode({
    icon,
    label,
}: {
    icon: React.ReactNode
    label: string
}) {
    return (
        <div className="flex items-center gap-2 rounded-lg border bg-card px-2.5 py-1.5 text-xs font-medium shadow-xs">
            <span
                className="text-muted-foreground [&>svg]:size-3.5"
                aria-hidden
            >
                {icon}
            </span>
            {label}
        </div>
    )
}

export function SystemAdminCard({
    active,
    visibleRows,
    className,
}: {
    active: boolean
    visibleRows: number
    className?: string
}) {
    const t = useTranslations("whatIDo")
    const rows = [
        {
            service: "SSH",
            icon: <Terminal className="size-3.5" aria-hidden />,
            desc: t("sshDescription"),
        },
        {
            service: "Nginx",
            icon: (
                <span
                    className="w-3.5 text-center font-mono text-xs font-bold"
                    aria-hidden
                >
                    N
                </span>
            ),
            desc: t("nginxDescription"),
        },
        {
            service: "Docker",
            icon: <Container className="size-3.5" aria-hidden />,
            desc: t("dockerDescription"),
        },
    ]

    return (
        <CardShell active={active} className={className}>
            <CardHeader
                icon={<Monitor aria-hidden />}
                title={t("sysadminTitle")}
                description={t("sysadminDescription")}
                active={active}
            />
            <div className="mt-4 overflow-hidden rounded-xl border">
                <table className="w-full text-sm">
                    <thead className="hidden border-b bg-muted text-2xs uppercase tracking-wide text-muted-foreground @2xl/bento:table-header-group">
                        <tr>
                            <th scope="col" className="px-3 py-2 text-start font-medium">
                                {t("tableService")}
                            </th>
                            <th scope="col" className="px-3 py-2 text-start font-medium">
                                {t("tableStatus")}
                            </th>
                            <th scope="col" className="px-3 py-2 text-start font-medium">
                                {t("tableDescription")}
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {rows.map((row, i) => (
                            <tr key={row.service}>
                                <th
                                    scope="row"
                                    className="px-3 py-2 text-start font-medium"
                                >
                                    <span className="flex items-center gap-2 text-foreground [&>svg]:text-muted-foreground">
                                        {row.icon}
                                        {row.service}
                                    </span>
                                </th>
                                <td className="px-3 py-2">
                                    <span
                                        className={cn(
                                            "flex items-center justify-end gap-1.5 whitespace-nowrap text-xs font-medium text-success transition-opacity duration-500 @2xl/bento:justify-start",
                                            i < visibleRows
                                                ? "opacity-100"
                                                : "opacity-25",
                                        )}
                                    >
                                        <StatusDot />
                                        {t("statusRunning")}
                                    </span>
                                </td>
                                <td className="hidden px-3 py-2 text-xs text-muted-foreground @2xl/bento:table-cell">
                                    {row.desc}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </CardShell>
    )
}

export function DeploymentCard({
    visibleSteps,
    className,
}: {
    visibleSteps: number
    className?: string
}) {
    const t = useTranslations("whatIDo")
    const steps = DEPLOY_STEP_KEYS.map((key) => t(key))

    return (
        <CardShell className={className}>
            <CardTitle
                icon={<Cloud aria-hidden />}
                title={t("deploymentTitle")}
                aside={
                    <span className="whitespace-nowrap text-2xs font-medium uppercase tracking-wide text-muted-foreground">
                        {t("deploymentCaption")}
                    </span>
                }
            />
            <ul className="mt-4 space-y-2">
                {steps.map((step, i) => (
                    <li
                        key={step}
                        className="flex items-center gap-2 text-sm text-muted-foreground @2xl/bento:text-xs"
                    >
                        <Check
                            className={cn(
                                "size-3.5 shrink-0 transition-colors duration-500",
                                i < visibleSteps
                                    ? "text-success"
                                    : "text-border-strong",
                            )}
                            aria-hidden
                        />
                        {step}
                    </li>
                ))}
            </ul>
        </CardShell>
    )
}

export function ServerCard({
    cpuPct,
    memPct,
    className,
}: {
    cpuPct: number
    memPct: number
    className?: string
}) {
    const t = useTranslations("whatIDo")

    return (
        <CardShell className={className}>
            <CardTitle icon={<Server aria-hidden />} title={t("serverTitle")} />
            <p className="mt-4 text-xs font-medium text-foreground">
                {t("serverName")}
            </p>
            <p className="text-xs text-muted-foreground">{t("serverSpecs")}</p>
            <p className="mt-1 text-xs text-muted-foreground">
                {t("serverUptime")}
            </p>
            <div className="mt-auto space-y-2.5 pt-4">
                <MetricBar label="CPU" value={cpuPct} />
                <MetricBar label={t("memoryLabel")} value={memPct} />
            </div>
        </CardShell>
    )
}

function MetricBar({ label, value }: { label: string; value: number }) {
    return (
        <div>
            <div className="flex justify-between text-2xs text-muted-foreground">
                <span>{label}</span>
                <span className="font-medium tabular-nums text-foreground">
                    {value}%
                </span>
            </div>
            <svg
                viewBox="0 0 100 4"
                preserveAspectRatio="none"
                className="mt-1 h-1.5 w-full overflow-hidden rounded-full"
                aria-hidden
            >
                <rect width="100" height="4" className="fill-muted" />
                <rect width={value} height="4" className="fill-accent" />
            </svg>
        </div>
    )
}

export function FirewallCard({ className }: { className?: string }) {
    const t = useTranslations("whatIDo")
    const ports = [
        { port: "22", label: "SSH" },
        { port: "80", label: "HTTP" },
        { port: "443", label: "HTTPS" },
    ]

    return (
        <CardShell className={className}>
            <CardTitle
                icon={<Shield aria-hidden />}
                title={t("firewallTitle")}
                aside={
                    <Badge variant="success" size="sm">
                        <StatusDot />
                        {t("firewallActive")}
                    </Badge>
                }
            />
            <ul className="mt-3 divide-y">
                {ports.map((p) => (
                    <li
                        key={p.port}
                        className="flex items-center justify-between py-2 text-xs"
                    >
                        <span className="flex items-center gap-2 font-mono">
                            <StatusDot />
                            Port {p.port}
                        </span>
                        <span className="text-muted-foreground">{p.label}</span>
                    </li>
                ))}
            </ul>
        </CardShell>
    )
}

export function MonitoringCard({ className }: { className?: string }) {
    const t = useTranslations("whatIDo")

    return (
        <CardShell className={className}>
            <CardTitle
                icon={<Activity aria-hidden />}
                title={t("monitoringTitle")}
            />
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                <StatusDot />
                {t("monitoringStatus")}
            </p>
            <svg
                viewBox="0 0 200 48"
                preserveAspectRatio="none"
                className="my-3 h-10 w-full text-accent"
                aria-hidden
            >
                <defs>
                    <linearGradient
                        id="monitorFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                    >
                        <stop offset="0%" stopColor="currentColor" />
                        <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                </defs>
                <path
                    d="M0 36 L30 28 L60 32 L90 18 L120 24 L150 12 L180 20 L200 8 V48 H0 Z"
                    fill="url(#monitorFill)"
                    opacity="0.2"
                />
                <path
                    d="M0 36 L30 28 L60 32 L90 18 L120 24 L150 12 L180 20 L200 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
            <dl className="mt-auto grid grid-cols-2 gap-2 border-t pt-3 text-center">
                <div>
                    <dt className="text-2xs text-muted-foreground">
                        {t("uptimeLabel")}
                    </dt>
                    <dd className="text-sm font-semibold tabular-nums">99.9%</dd>
                </div>
                <div>
                    <dt className="text-2xs text-muted-foreground">
                        {t("responseLabel")}
                    </dt>
                    <dd className="text-sm font-semibold tabular-nums">42 ms</dd>
                </div>
            </dl>
        </CardShell>
    )
}
