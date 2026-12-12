"use client";

import React from "react";
import Sidebar from "@/Components/Sidebar";
import Mainbar from "@/Components/Mainbar";
import RightSidebar from "@/Components/RightSidebar";
import { Project, Blog } from '@/types';

interface DesktopLayoutProps {
  projects: Project[];
  blogs: Blog[];
}

const DesktopLayout = ({ projects, blogs }: DesktopLayoutProps) => {
  return (
    <div className="hidden md:block min-h-screen w-full">
      <div className="w-full px-1.5 py-1.5 flex items-start gap-1">
        <aside className="w-[14rem] lg:w-[15.5rem] xl:w-[17.5rem] shrink-0 sticky top-1.5 h-[calc(100vh-12px)] overflow-y-auto no-scrollbar pr-1 pb-1">
          <Sidebar />
        </aside>
        <main className="flex-1 min-w-0 pr-1 pb-1">
          <Mainbar projects={projects} blogs={blogs} />
        </main>
        <aside className="w-[14rem] lg:w-[15.5rem] xl:w-[17.5rem] shrink-0 sticky top-1.5 h-[calc(100vh-12px)] overflow-y-auto no-scrollbar pr-1 pb-1">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
};

export default DesktopLayout; 