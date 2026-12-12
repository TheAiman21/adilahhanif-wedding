import { cn } from "@/lib/utils";
import React, { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", asChild, ...props }, ref) => {
    const variants = {
      primary: "border border-wedding-gold bg-wedding-gold text-white shadow-[0_10px_24px_-14px_rgba(168,138,79,0.9)] hover:-translate-y-0.5 hover:bg-[#967740] hover:shadow-[0_14px_30px_-14px_rgba(168,138,79,0.95)]",
      outline: "border border-wedding-gold/50 bg-white/30 text-wedding-gold hover:-translate-y-0.5 hover:border-wedding-gold hover:bg-wedding-gold/10",
      ghost: "text-wedding-gold hover:bg-wedding-gold/10",
    };

    const classes = cn(
      "inline-flex min-h-11 items-center justify-center rounded-full px-7 py-3 text-sm font-semibold tracking-[0.02em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wedding-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-wedding-bg disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
      variants[variant],
      className
    );

    if (asChild && React.isValidElement(props.children)) {
      const child = props.children as React.ReactElement<{ className?: string }>;
      return React.cloneElement(child, {
        className: cn(classes, child.props.className),
      });
    }

    return (
      <button
        ref={ref}
        className={classes}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
