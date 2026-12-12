import * as React from "react";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className = "", ...props }, ref) => (
  <textarea
    ref={ref}
    className={`flex min-h-[110px] w-full rounded-base border-2 border-border bg-card-inner px-3 py-2 text-sm font-pixel text-ink placeholder:text-ink/45 shadow-shadow-sm transition-all focus:outline-none focus:bg-[#FFFDF9] focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
