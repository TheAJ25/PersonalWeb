import * as React from "react";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className = "", type = "text", ...props }, ref) => (
  <input
    type={type}
    ref={ref}
    className={`flex h-11 w-full rounded-base border-2 border-border bg-card-inner px-3 py-2 text-sm font-pixel text-ink placeholder:text-ink/45 shadow-shadow-sm transition-all focus:outline-none focus:bg-[#FFFDF9] focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
