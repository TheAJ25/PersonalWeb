"use client";

import React from "react";

const Footer = () => {
  return (
    <footer className="rounded-base border-2 border-border bg-secondary-background text-ink shadow-shadow py-3 px-4 flex flex-wrap justify-center items-center gap-2 font-pixel">
      <p className="text-sm font-bold">
        Copyright © {new Date().getFullYear()} Abhijit Shaw. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer; 