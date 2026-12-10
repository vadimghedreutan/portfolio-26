import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowDown, ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
    [
        "group/button inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium",
        "transition-[color,background-color,border-color,opacity,transform] active:scale-[0.98] motion-reduce:active:scale-100",
        "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
        "aria-busy:cursor-progress aria-busy:opacity-70",
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    ],
    {
        variants: {
            variant: {
                primary:
                    "bg-accent text-accent-foreground shadow-sm hover:bg-accent/90",
                secondary:
                    "border border-border-strong bg-card text-foreground shadow-xs hover:border-foreground/40 hover:bg-muted",
                inverse:
                    "bg-primary text-primary-foreground hover:bg-primary/85",
                ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
                link: "rounded-sm px-0 text-foreground underline decoration-transparent decoration-1 underline-offset-[0.3em] hover:decoration-current",
            },
            size: {
                sm: "min-h-9 px-4 text-sm pointer-coarse:min-h-11",
                md: "min-h-11 px-5 text-sm sm:text-base",
                lg: "min-h-12 px-6 text-base",
                icon: "size-11 rounded-full",
            },
        },
        compoundVariants: [
            { variant: "link", size: ["sm", "md", "lg"], className: "px-0" },
        ],
        defaultVariants: {
            variant: "primary",
            size: "md",
        },
    },
)

function Button({
    className,
    variant,
    size,
    asChild = false,
    ...props
}: React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean
    }) {
    const Comp = asChild ? Slot : "button"

    return (
        <Comp
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    )
}

const arrowIcons = { external: ArrowUpRight, down: ArrowDown } as const

/** Trailing arrow that nudges toward its direction on hover/focus. */
function ButtonArrow({
    direction = "external",
}: {
    direction?: keyof typeof arrowIcons
}) {
    const Icon = arrowIcons[direction]
    return (
        <Icon
            aria-hidden
            className={cn(
                "transition-transform motion-reduce:transition-none",
                direction === "external"
                    ? "group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 group-focus-visible/button:translate-x-0.5 group-focus-visible/button:-translate-y-0.5"
                    : "group-hover/button:translate-y-0.5 group-focus-visible/button:translate-y-0.5",
            )}
        />
    )
}

export { Button, ButtonArrow, buttonVariants }
