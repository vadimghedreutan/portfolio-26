import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
    "inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border font-medium [&>svg]:pointer-events-none [&>svg]:size-3.5 [&>svg]:shrink-0",
    {
        variants: {
            variant: {
                outline:
                    "border-border bg-card text-foreground shadow-xs [&>svg]:text-muted-foreground",
                accent: "border-transparent bg-accent-soft text-accent",
                success: "border-transparent bg-success/12 text-success",
            },
            size: {
                sm: "px-2 py-0.5 text-2xs",
                md: "px-3 py-1 text-xs",
            },
        },
        defaultVariants: {
            variant: "outline",
            size: "md",
        },
    },
)

function Badge({
    className,
    variant,
    size,
    asChild = false,
    ...props
}: React.ComponentProps<"span"> &
    VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
    const Comp = asChild ? Slot : "span"

    return (
        <Comp
            data-slot="badge"
            className={cn(badgeVariants({ variant, size }), className)}
            {...props}
        />
    )
}

export { Badge, badgeVariants }
