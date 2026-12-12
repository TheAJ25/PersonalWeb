import * as React from "react";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export default function Marquee({ items, className = "" }: MarqueeProps) {
  return (
    <div
      className={`relative flex w-full overflow-x-hidden rounded-base border-2 border-border bg-ink text-offwhite shadow-shadow font-pixel ${className}`}
    >
      <div className="py-2 animate-marquee whitespace-nowrap flex items-center">
        {items.map((item, idx) => (
          <span key={idx} className="mx-6 text-sm sm:text-base font-bold tracking-wider">
            <span className="text-accent mr-1.5">■</span>
            {item}
          </span>
        ))}
      </div>
      <div
        className="absolute top-0 py-2 animate-marquee2 whitespace-nowrap flex items-center"
        aria-hidden="true"
      >
        {items.map((item, idx) => (
          <span key={idx} className="mx-6 text-sm sm:text-base font-bold tracking-wider">
            <span className="text-accent mr-1.5">■</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
