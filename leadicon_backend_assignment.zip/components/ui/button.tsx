import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  `
  inline-flex items-center justify-center gap-2 whitespace-nowrap
  rounded-md text-sm font-medium
  transition-all duration-300 ease-out
  disabled:pointer-events-none disabled:opacity-50
  outline-none focus-visible:ring-2 focus-visible:ring-ring/50
  [&_svg]:pointer-events-none
  [&_svg:not([class*='size-'])]:size-4
  `,
  {
    variants: {
      variant: {
        default: `
          bg-primary text-primary-foreground
          hover:bg-[oklch(0.78_0.18_75)]
          hover:shadow-[0_0_30px_-6px_oklch(0.7_0.15_75)]
        `,
        secondary: `
          bg-secondary text-secondary-foreground
          hover:bg-[oklch(0.7_0.22_300)]
          hover:shadow-[0_0_30px_-6px_oklch(0.6_0.2_300)]
        `,
        destructive: `
          bg-destructive text-destructive-foreground
          hover:bg-[oklch(0.6_0.28_25)]
          hover:shadow-[0_0_25px_-6px_oklch(0.55_0.25_25)]
        `,
        outline: `
          border border-border bg-background
          hover:bg-accent hover:text-accent-foreground
        `,
        ghost: `
          hover:bg-accent hover:text-accent-foreground
        `,
        link: `
          text-primary underline-offset-4 hover:underline
        `,
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-6",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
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
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button }
