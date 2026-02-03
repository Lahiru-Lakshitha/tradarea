import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-primary to-slate-900 dark:bg-none dark:bg-white dark:text-slate-900 dark:hover:bg-gray-100 text-primary-foreground shadow-lg hover:shadow-primary/25 hover:scale-105 hover:brightness-110 rounded-full border border-white/10 dark:border-transparent",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-md hover:scale-105 rounded-full",
        outline: "border-2 border-primary/20 bg-background/50 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground hover:border-primary shadow-sm hover:shadow-md hover:scale-105 rounded-full",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-sm hover:scale-105 rounded-full",
        ghost: "hover:bg-accent/10 hover:text-accent rounded-xl hover:scale-105",
        link: "text-primary underline-offset-4 hover:underline",
        accent: "bg-gradient-to-r from-accent to-blue-600 dark:bg-none dark:bg-white dark:text-slate-900 dark:hover:bg-gray-100 text-white shadow-lg hover:shadow-accent/25 hover:scale-105 hover:brightness-110 rounded-full border border-white/10 dark:border-transparent",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg font-semibold",
        icon: "h-11 w-11 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };