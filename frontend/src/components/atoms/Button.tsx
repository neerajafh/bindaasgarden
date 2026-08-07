import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-600/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-forest-800 text-white shadow-[0_12px_30px_rgba(19,42,31,0.22)] hover:-translate-y-0.5 hover:bg-forest-700",
        secondary:
          "border border-[var(--line)] bg-transparent text-forest-900 hover:-translate-y-0.5 hover:border-forest-600",
        gold: "bg-gradient-to-br from-gold-500 to-gold-400 text-forest-950 shadow-[0_12px_28px_rgba(196,163,90,0.28)] hover:-translate-y-0.5",
        ghost:
          "border border-white/20 bg-white/10 text-white hover:bg-white/20",
        outline:
          "border border-forest-700/20 bg-white/60 text-forest-800 hover:bg-white",
        link: "rounded-none px-0 text-forest-700 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-10 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
