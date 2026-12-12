import * as React from "react";

type ButtonVariant = "default" | "ink" | "neutral" | "reverse" | "noShadow";
type ButtonSize = "default" | "sm" | "lg" | "icon";

const variantStyles: Record<ButtonVariant, string> = {
  default:
    "bg-accent text-ink hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none shadow-shadow",
  ink:
    "bg-ink text-offwhite hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none shadow-shadow",
  neutral:
    "bg-card-inner text-ink hover:bg-surface hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none shadow-shadow",
  reverse:
    "bg-accent text-ink hover:translate-x-reverseBoxShadowX hover:translate-y-reverseBoxShadowY hover:shadow-shadow",
  noShadow: "bg-card-inner text-ink hover:bg-surface",
};

const sizeStyles: Record<ButtonSize, string> = {
  default: "h-10 px-4 py-2 text-sm",
  sm: "h-9 px-3 py-1.5 text-xs",
  lg: "h-11 px-6 py-2.5 text-base",
  icon: "h-10 w-10 p-0",
};

export function buttonVariants({
  variant = "default",
  size = "default",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-base border-2 border-border font-pixel font-bold tracking-wide transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    sizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
