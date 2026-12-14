import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-md font-display text-[0.7rem] font-semibold tracking-[0.13em] uppercase transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-elegant hover:-translate-y-0.5 hover:bg-primary/90",
        outline:
          "border border-border bg-background/10 text-foreground backdrop-blur-sm hover:border-primary/70 hover:bg-primary/5 hover:text-primary",
        secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
        ghost: "text-muted-foreground hover:bg-secondary hover:text-foreground",
        link: "px-0 text-primary underline-offset-8 hover:underline",
      },
      size: {
        default: "min-h-12 px-6 py-3.5",
        sm: "min-h-10 px-4 py-2.5 text-[0.65rem]",
        lg: "min-h-14 px-7 py-4",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
