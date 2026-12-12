"use client";
import React from "react";
import InfoIcon from "@mui/icons-material/Info";
import WorkIcon from "@mui/icons-material/Work";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import BookIcon from "@mui/icons-material/Book";
import PhoneIcon from "@mui/icons-material/Phone";
import { Button } from "@/Components/ui/button";

const navItems = [
  { id: "about", icon: InfoIcon, label: "About" },
  { id: "experience", icon: WorkIcon, label: "Experience" },
  { id: "projects", icon: FolderOpenIcon, label: "Projects" },
  { id: "blogs", icon: BookIcon, label: "Blogs" },
  { id: "contact", icon: PhoneIcon, label: "Contact" },
];

const Navbar = () => {
  return (
    <nav className="flex flex-wrap items-center justify-center gap-1.5 w-full">
      {navItems.map((item) => (
        <Button
          key={item.id}
          type="button"
          variant="neutral"
          size="sm"
          className="flex-1 min-w-[110px] xl:min-w-0 px-2 gap-1.5 hover:!bg-accent hover:!text-ink"
          onClick={() =>
            document
              .getElementById(item.id)
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <item.icon fontSize="small" />
          <span className="text-sm xl:text-base">{item.label}</span>
        </Button>
      ))}
    </nav>
  );
};

export default Navbar;
