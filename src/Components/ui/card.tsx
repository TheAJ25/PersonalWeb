import * as React from "react";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-base border-2 border-border bg-secondary-background text-foreground shadow-shadow ${className}`}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`flex flex-col space-y-1.5 p-4 ${className}`}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className = "", ...props }, ref) => (
  <h3
    ref={ref}
    className={`font-pixel font-bold leading-none tracking-wide ${className}`}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className = "", ...props }, ref) => (
  <p
    ref={ref}
    className={`text-sm font-pixel text-ink/80 ${className}`}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div ref={ref} className={`p-4 ${className}`} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`flex items-center p-4 pt-0 ${className}`}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

type WindowBarTone = "ink" | "accent";

const barToneClasses: Record<WindowBarTone, string> = {
  ink: "bg-ink text-offwhite",
  accent: "bg-accent text-ink",
};

interface WindowHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  icon?: React.ReactNode;
  indexTag?: string;
  tone?: WindowBarTone;
}

const WindowHeader = ({
  title,
  icon,
  indexTag,
  tone = "ink",
  className = "",
  ...props
}: WindowHeaderProps) => (
  <div
    className={`px-3 py-2 border-b-2 border-border flex items-center justify-between gap-2 ${barToneClasses[tone]} ${className}`}
    {...props}
  >
    <div className="flex items-center gap-2 font-pixel font-bold tracking-wider text-xs sm:text-sm min-w-0">
      {indexTag ? (
        <span className="px-1.5 py-0.5 text-xs bg-accent text-ink border-2 border-border rounded-[3px] shrink-0">
          {indexTag}
        </span>
      ) : null}
      <span className="shrink-0 flex items-center">{icon}</span>
      <span className="truncate">{title}</span>
    </div>
    <div className="flex items-center shrink-0" aria-hidden="true">
      {/* Pixel Terminal Prompt Icon ( >_ ) */}
      <svg
        width="22"
        height="14"
        viewBox="0 0 22 14"
        fill="none"
        className="block"
      >
        <rect x="2" y="1" width="3" height="3" fill={tone === "ink" ? "#FF5E1A" : "#181410"} />
        <rect x="5" y="4" width="3" height="3" fill={tone === "ink" ? "#FF5E1A" : "#181410"} />
        <rect x="8" y="6" width="3" height="3" fill={tone === "ink" ? "#FF5E1A" : "#181410"} />
        <rect x="5" y="8" width="3" height="3" fill={tone === "ink" ? "#FF5E1A" : "#181410"} />
        <rect x="2" y="11" width="3" height="3" fill={tone === "ink" ? "#FF5E1A" : "#181410"} />
        <rect x="13" y="11" width="7" height="3" fill={tone === "ink" ? "#F6EFE2" : "#181410"} />
      </svg>
    </div>
  </div>
);

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  WindowHeader,
};
