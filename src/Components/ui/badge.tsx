import * as React from "react";

type BadgeVariant = "default" | "ink" | "neutral" | "white";

const badgeVariants: Record<BadgeVariant, string> = {
  default: "bg-accent text-ink",
  ink: "bg-ink text-offwhite",
  neutral: "bg-surface text-ink",
  white: "bg-card-inner text-ink",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className = "", variant = "default", ...props }, ref) => (
    <span
      ref={ref}
      className={`inline-flex items-center rounded-base border-2 border-border px-2.5 py-0.5 text-sm font-pixel font-bold tracking-wide shadow-shadow-sm ${badgeVariants[variant]} ${className}`}
      {...props}
    />
  )
);
Badge.displayName = "Badge";

export { Badge };
