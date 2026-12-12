"use client";

import React, { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import InfoIcon from "@mui/icons-material/Info";
import WorkIcon from "@mui/icons-material/Work";
import BuildIcon from "@mui/icons-material/Build";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import BookIcon from "@mui/icons-material/Book";
import PhoneIcon from "@mui/icons-material/Phone";
import { buttonVariants } from "@/Components/ui/button";

const mobileNavItems = [
  { id: "about", icon: InfoIcon, label: "About" },
  { id: "experience", icon: WorkIcon, label: "Experience" },
  { id: "skills", icon: BuildIcon, label: "Skills" },
  { id: "certifications", icon: EmojiEventsIcon, label: "Certs" },
  { id: "projects", icon: FolderOpenIcon, label: "Projects" },
  { id: "blogs", icon: BookIcon, label: "Blogs" },
];

const MobileNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const candidates = document.querySelectorAll<HTMLElement>(`[id="${id}"]`);
    const visibleTarget = Array.from(candidates).find(
      (el) => el.getClientRects().length > 0
    );
    visibleTarget?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-1.5 z-40">
      <div className="relative">
        <div className="rounded-base border-4 border-border bg-ink text-offwhite px-2.5 xs:px-3 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-1.5 xs:gap-2 font-pixel font-bold text-sm xs:text-base tracking-wide text-offwhite whitespace-nowrap shrink-0"
          >
            <svg
              width="20"
              height="14"
              viewBox="0 0 20 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
              aria-hidden="true"
            >
              <rect x="0" y="0" width="2" height="2" fill="#FF5E1A" />
              <rect x="2" y="2" width="2" height="2" fill="#FF5E1A" />
              <rect x="4" y="4" width="2" height="2" fill="#FF5E1A" />
              <rect x="6" y="6" width="2" height="2" fill="#FF5E1A" />
              <rect x="4" y="8" width="2" height="2" fill="#FF5E1A" />
              <rect x="2" y="10" width="2" height="2" fill="#FF5E1A" />
              <rect x="0" y="12" width="2" height="2" fill="#FF5E1A" />
              <rect x="10" y="12" width="8" height="2" fill="#F6EFE2" />
            </svg>
            <span>ABHIJIT.exe</span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="rounded-base border-2 border-border bg-card-inner text-ink px-2 xs:px-2.5 py-1 text-xs font-pixel font-bold whitespace-nowrap hover:bg-accent transition-colors"
            >
              Hire Me
            </button>
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
              className="rounded-base border-2 border-border bg-accent text-ink px-2 xs:px-2.5 py-1 text-xs font-pixel font-bold whitespace-nowrap inline-flex items-center gap-1"
            >
              {isOpen ? (
                <CloseIcon sx={{ fontSize: 16 }} />
              ) : (
                <MenuIcon sx={{ fontSize: 16 }} />
              )}
              <span>{isOpen ? "CLOSE" : "MENU"}</span>
            </button>
          </div>
        </div>

        {isOpen && (
          <nav
            aria-label="Mobile navigation"
            className="absolute left-0 right-0 top-full mt-1.5 rounded-base border-4 border-border bg-secondary-background p-2.5 shadow-shadow-lg space-y-2"
          >
            <div className="grid grid-cols-2 gap-2">
              {mobileNavItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={buttonVariants({
                    variant: "neutral",
                    size: "sm",
                    className: "w-full justify-start gap-2 hover:!bg-accent hover:!text-ink",
                  })}
                >
                  <item.icon fontSize="small" />
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className={buttonVariants({
                variant: "default",
                size: "sm",
                className: "w-full justify-center gap-2",
              })}
            >
              <PhoneIcon fontSize="small" />
              <span className="text-sm">Contact Me</span>
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default MobileNavbar;
