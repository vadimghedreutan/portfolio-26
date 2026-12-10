type SectionHeaderProps = {
    id: string
    number: string
    title: string
}

/** Numbered section label: "03 — About me ————————" */
export default function SectionHeader({ id, number, title }: SectionHeaderProps) {
    return (
        <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-medium tabular-nums text-accent">
                {number}
            </span>
            <h2
                id={id}
                className="text-eyebrow uppercase text-foreground"
            >
                {title}
            </h2>
            <span aria-hidden className="h-px flex-1 bg-border" />
        </div>
    )
}
