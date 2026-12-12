import { cn } from "@/lib/utils";
import React, { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", asChild, ...props }, ref) => {
    const variants = {
      primary: "bg-wedding-gold text-white hover:bg-wedding-gold/90",
      outline: "border-2 border-wedding-gold text-wedding-gold hover:bg-wedding-gold/10",
      ghost: "text-wedding-gold hover:bg-wedding-gold/10",
    };

    const classes = cn(
      "inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wedding-gold disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
      variants[variant],
      className
    );

    if (asChild && React.isValidElement(props.children)) {
      const child = props.children as React.ReactElement<any>;
      return React.cloneElement(child, {
        className: cn(classes, child.props.className),
        ref: ref as any,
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
