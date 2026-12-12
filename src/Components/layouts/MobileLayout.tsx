"use client";

import React from "react";
import MobileNavbar from "@/Components/MobileNavbar";
import Sidebar from "@/Components/Sidebar";
import Mainbar from "@/Components/Mainbar";
import RightSidebar from "@/Components/RightSidebar";
import About from "@/Components/About";
import Education from "@/Components/Education";
import { Project, Blog } from '@/types';

interface MobileLayoutProps {
  projects: Project[];
  blogs: Blog[];
}

const MobileLayout = ({ projects, blogs }: MobileLayoutProps) => {
  return (
    <div className="block md:hidden px-2 py-1.5">
      <div className="flex flex-col space-y-2.5">
        <MobileNavbar />
        <Sidebar />
        <About />
        <Education />
        <RightSidebar />
        <Mainbar projects={projects} blogs={blogs} />
      </div>
    </div>
  );
};

export default MobileLayout; 