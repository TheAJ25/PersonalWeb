"use client";

import React from "react";
import { Info } from "@mui/icons-material";
import { Card, WindowHeader } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";

const About = () => {
  return (
    <Card id="about" className="overflow-hidden scroll-mt-16 md:scroll-mt-4">
      <WindowHeader
        title="ABOUT.exe"
        icon={<Info fontSize="small" />}
        tone="ink"
      />
      <div className="p-2.5">
        <div className="rounded-base border-2 border-border bg-card-inner p-3.5 shadow-shadow">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-pixel text-sm uppercase tracking-wider text-accent font-bold">
              {"// Hello, I'm"}
            </span>
            <div className="hidden xl:flex flex-wrap gap-2">
              {/* <Badge variant="default">Full-Stack Engineer</Badge> */}
              <Badge variant="default">System Architecture</Badge>
              <Badge variant="default">Web &amp; Cloud</Badge>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-pixel font-bold mb-4 text-ink glitch-text">
            Abhijit Shaw_
          </h1>

          <p className="text-ink font-pixel leading-snug mb-3">
            a software engineer who treats code like a craft—where clean
            architecture meets intuitive design. From building real-time
            collaborative canvases and interactive algorithm visualizers to
            engineering secure, cloud-backed enterprise systems, I love turning
            complex ideas into fast, reliable software across the JavaScript,
            TypeScript, and .NET ecosystems.
          </p>
          <p className="text-ink/90 font-pixel leading-snug m-0 p-0">
            With a curious mind and an eye for detail, I enjoy bridging creative
            frontend experiences in React, Next.js, and Angular with resilient
            backends in Node.js, C#, and the cloud. Outside the terminal, I find
            inspiration in digital art, sports, music and traveling to discover
            new stories waiting to be told.
          </p>
        </div>
      </div>
    </Card>
  );
};

export default About;