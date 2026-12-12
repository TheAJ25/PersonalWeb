"use client";

import React from "react";
import { motion } from "framer-motion";
import DesktopLayout from "@/Components/layouts/DesktopLayout";
import MobileLayout from "@/Components/layouts/MobileLayout";
import { projects } from "@/utils/data/projectData";
import { blogs } from "@/utils/data/blogData";

const Page = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.3 }}
    >
      <DesktopLayout 
        projects={projects} 
        blogs={blogs} 
      />
      <MobileLayout 
        projects={projects} 
        blogs={blogs} 
      />
    </motion.div>
  );
};

export default Page;
