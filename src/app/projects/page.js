"use client";

import React from "react";
import { motion } from "framer-motion";
import { projects } from "@/utils/data/projectData";
import LaunchIcon from "@mui/icons-material/Launch";
import GitHubIcon from "@mui/icons-material/GitHub";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import Image from "next/image";
import Link from "next/link";
import { Card, WindowHeader } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { buttonVariants } from "@/Components/ui/button";

const Projects = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen text-ink py-8 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            href="/"
            className={buttonVariants({
              variant: "neutral",
              size: "default",
            })}
          >
            <ArrowBackIcon fontSize="small" />
            <span>Back to Home</span>
          </Link>

          <div className="rounded-base border-2 border-border bg-secondary-background px-5 py-2.5 shadow-shadow flex items-center gap-3">
            <span className="px-2 py-0.5 text-xs font-pixel font-bold rounded-[4px] border border-border bg-accent text-ink">
              ARCHIVE
            </span>
            <h1 className="text-2xl sm:text-3xl font-pixel font-bold tracking-wide text-ink">
              MY_PROJECTS.exe
            </h1>
          </div>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.08 }}
            >
              <Card className="overflow-hidden">
                <WindowHeader
                  title={project.title}
                  icon={<FolderOpenIcon fontSize="small" />}
                  tone="ink"
                />

                <div className="flex flex-col md:flex-row">
                  {/* Image Section */}
                  <div className="md:w-1/3 p-5 flex items-center justify-center">
                    <div className="relative w-full h-0 pb-[56.25%] rounded-base border-2 border-border bg-card-inner shadow-shadow overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  </div>

                  {/* Details Section */}
                  <div className="md:w-2/3 p-5 sm:p-6 space-y-5">
                    <div className="rounded-base border-2 border-border bg-card-inner p-4 shadow-shadow-sm">
                      <p className="text-sm sm:text-base font-pixel text-ink leading-snug">
                        {project.detailedDescription}
                      </p>
                    </div>

                    {/* Technologies Used */}
                    <div>
                      <h3 className="font-pixel font-bold text-base text-ink mb-2">
                        {"// Technologies Used"}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies?.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="neutral">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({
                          variant: "default",
                          className: "flex-1",
                        })}
                      >
                        <LaunchIcon fontSize="small" />
                        <span>Live Demo</span>
                      </a>
                      <a
                        href={project.sourceCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({
                          variant: "neutral",
                          className: "flex-1",
                        })}
                      >
                        <GitHubIcon fontSize="small" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
