"use client";

import React, { useEffect, useState } from "react";
import PersonIcon from "@mui/icons-material/Person";
import DownloadIcon from "@mui/icons-material/Download";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TerminalIcon from "@mui/icons-material/Terminal";
import BoltIcon from "@mui/icons-material/Bolt";
import Image from "next/image";
import image from "@/assets/Images/peep (1).svg";
import resume from "@/assets/Pdfs/Abhijit_Shaw_Resume.pdf";
import { Card, WindowHeader } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button, buttonVariants } from "@/Components/ui/button";
import { projects } from "@/utils/data/projectData";
import { blogs } from "@/utils/data/blogData";

const consoleTabs = [
  {
    key: "whoami",
    cmd: "$ whoami",
    output: "Abhijit Shaw — Full-Stack Dev @ Accenture, Bengaluru.",
  },
  {
    key: "focus",
    cmd: "$ cat focus.txt",
    output: "Engineering fast, reliable web & cloud systems across JS, TS & .NET.",
  },
  {
    key: "certs",
    cmd: "$ ls certs/",
    output: "Azure AZ-104 & 3x Oracle Cloud Infrastructure certified.",
  },
  {
    key: "vibe",
    cmd: "$ status --off-clock",
    output: "Digital art, sports, music & discovering new travel stories.",
  },
];

const Sidebar = () => {
  const [activeCmd, setActiveCmd] = useState("whoami");
  const [istTime, setIstTime] = useState("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentTab =
    consoleTabs.find((tab) => tab.key === activeCmd) || consoleTabs[0];

  return (
    <div className="space-y-1.5">
      <Card className="overflow-hidden">
        <WindowHeader
          title="PROFILE.exe"
          icon={<PersonIcon fontSize="small" />}
          tone="ink"
        />

        {/* Content */}
        <div className="p-2.5 space-y-2">
          {/* Profile Card */}
          <div className="rounded-base border-2 border-border bg-card-inner p-3 shadow-shadow flex flex-col gap-3 md:items-center md:text-center md:gap-0">
            <div className="flex items-center gap-3 xs:gap-3.5 md:flex-col md:gap-0">
              <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-36 md:h-auto xl:w-44 aspect-square relative shrink-0 md:mb-3 rounded-full border-2 border-border bg-surface shadow-shadow overflow-hidden">
                <Image
                  src={image}
                  alt="Profile Image"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <div className="min-w-0 flex flex-col items-start md:items-center">
                <h2 className="font-pixel font-bold text-xl text-ink tracking-wide">
                  Abhijit Shaw
                </h2>

                <Badge
                  variant="default"
                  className="mt-1 md:mt-1.5 whitespace-nowrap !text-xs xs:!text-[13px] !px-2.5 xs:!px-3"
                >
                  Software Developer
                </Badge>

                <p className="mt-1.5 md:mt-2.5 flex items-center gap-1 text-sm font-pixel font-semibold text-ink/85">
                  <LocationOnIcon fontSize="small" className="text-accent shrink-0" />
                  <span>Kolkata, India</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 w-full md:mt-4">
              <a
                href={resume}
                download="Abhijit_Shaw_Resume.pdf"
                className={buttonVariants({
                  variant: "default",
                  className: "flex-1 min-w-[180px] md:min-w-0 px-4 md:px-2.5 xl:px-4",
                })}
              >
                <DownloadIcon fontSize="small" />
                <span className="text-sm xl:text-base">Download Resume</span>
              </a>
              <div className="flex md:hidden items-center justify-center gap-1.5 shrink-0">
                <a
                  href="https://github.com/TheAJ25"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={buttonVariants({
                    variant: "neutral",
                    size: "icon",
                    className: "hover:!bg-ink hover:!text-offwhite",
                  })}
                >
                  <GitHubIcon fontSize="small" />
                </a>
                <a
                  href="https://www.linkedin.com/in/abhijit-shaw-6314b0221/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={buttonVariants({
                    variant: "neutral",
                    size: "icon",
                    className: "hover:!bg-accent hover:!text-ink",
                  })}
                >
                  <LinkedInIcon fontSize="small" />
                </a>
                <a
                  href="https://www.instagram.com/the_aj25_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className={buttonVariants({
                    variant: "neutral",
                    size: "icon",
                    className: "hover:!bg-ink hover:!text-offwhite",
                  })}
                >
                  <InstagramIcon fontSize="small" />
                </a>
              </div>
            </div>
          </div>

          {/* Social Links (Desktop/Tablet sidebar) */}
          <div className="hidden md:flex rounded-base border-2 border-border bg-card-inner p-3 shadow-shadow flex-col gap-2.5">
            <div className="flex items-center justify-between border-b-2 border-border pb-1.5">
              <span className="font-pixel font-bold text-sm tracking-wide text-ink">
                CONNECT.sh
              </span>
              <span className="px-1.5 py-0.5 rounded-[3px] border border-border bg-accent text-ink text-xs font-pixel font-bold">
                ONLINE
              </span>
            </div>
            <div className="flex justify-center gap-3">
              <a
                href="https://github.com/TheAJ25"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={buttonVariants({
                  variant: "neutral",
                  size: "icon",
                  className: "hover:!bg-ink hover:!text-offwhite",
                })}
              >
                <GitHubIcon fontSize="small" />
              </a>
              <a
                href="https://www.linkedin.com/in/abhijit-shaw-6314b0221/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={buttonVariants({
                  variant: "neutral",
                  size: "icon",
                  className: "hover:!bg-accent hover:!text-ink",
                })}
              >
                <LinkedInIcon fontSize="small" />
              </a>
              <a
                href="https://www.instagram.com/the_aj25_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={buttonVariants({
                  variant: "neutral",
                  size: "icon",
                  className: "hover:!bg-ink hover:!text-offwhite",
                })}
              >
                <InstagramIcon fontSize="small" />
              </a>
            </div>
          </div>
        </div>
      </Card>

      {/* Interactive Status & Mini Console Window (Desktop/Tablet sidebar) */}
      <Card className="hidden md:block overflow-hidden">
        <WindowHeader
          title="STATUS.exe"
          icon={<TerminalIcon fontSize="small" />}
          tone="ink"
        />
        <div className="p-2.5 space-y-2">
          {/* Live IST Clock & Quick Counts */}
          <div className="rounded-base border-2 border-border bg-card-inner p-2.5 shadow-shadow-sm space-y-2">
            <div className="flex items-center justify-between gap-2 border-b-2 border-border pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent border border-ink animate-pulse inline-block" />
                <span className="text-xs font-pixel font-bold tracking-wide text-ink">
                  IST CLOCK
                </span>
              </div>
              <span className="text-xs font-pixel font-bold text-ink tabular-nums">
                {istTime}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-center">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-base border-2 border-border bg-surface py-1 px-1 transition-colors hover:bg-accent"
              >
                <div className="text-sm font-pixel font-bold text-ink leading-tight">
                  {projects.length}
                </div>
                <div className="text-[11px] font-pixel font-bold text-ink/80">
                  Projects
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("blogs")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-base border-2 border-border bg-surface py-1 px-1 transition-colors hover:bg-accent"
              >
                <div className="text-sm font-pixel font-bold text-ink leading-tight">
                  {blogs.length}
                </div>
                <div className="text-[11px] font-pixel font-bold text-ink/80">
                  Blogs
                </div>
              </button>
              <div className="rounded-base border-2 border-border bg-surface py-1 px-1">
                <div className="text-sm font-pixel font-bold text-ink leading-tight">
                  5
                </div>
                <div className="text-[11px] font-pixel font-bold text-ink/80">
                  Certs
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Mini Terminal */}
          <div className="rounded-base border-2 border-border bg-card-inner p-2.5 shadow-shadow-sm space-y-2">
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-1">
              {consoleTabs.map((tab) => {
                const isActive = tab.key === activeCmd;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCmd(tab.key)}
                    className={`rounded-[3px] border border-border px-1 py-0.5 text-[11px] font-pixel font-bold transition-colors ${
                      isActive
                        ? "bg-accent text-ink"
                        : "bg-surface text-ink hover:bg-stone"
                    }`}
                  >
                    {tab.key}
                  </button>
                );
              })}
            </div>

            <div className="rounded-[4px] border-2 border-border bg-ink text-offwhite p-2 font-pixel text-xs leading-snug min-h-[58px]">
              <div className="text-accent font-bold">{currentTab.cmd}</div>
              <div className="mt-0.5 text-offwhite/95">{currentTab.output}</div>
            </div>

            <Button
              type="button"
              variant="default"
              size="sm"
              className="w-full"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <BoltIcon fontSize="small" />
              <span>Let&apos;s Collaborate</span>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Sidebar;
