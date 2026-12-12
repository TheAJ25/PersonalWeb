"use client";

import React from "react";
import Marquee from "@/Components/ui/marquee";

const ScrollingText = () => {
  return (
    <Marquee
      items={[
        "★ WELCOME TO MY PORTFOLIO",
        "// FULL-STACK SOFTWARE ENGINEER",
        "★ EXPLORE PROJECTS & EXPERIENCES",
        "★ CHECK OUT MY LATEST BLOG POSTS",
      ]}
    />
  );
};

export default ScrollingText;
