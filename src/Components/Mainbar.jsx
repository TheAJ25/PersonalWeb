"use client";

import React, { useState } from "react";
import {
  FolderOpen,
  Book as BookOpen,
  Phone,
  Mail,
  ArrowForward as ArrowRight,
} from "@mui/icons-material";
import Link from "next/link";
import ScrollingText from "@/Components/ScrollingText";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import Image from "next/image";
import LaunchIcon from "@mui/icons-material/Launch";
import GitHubIcon from "@mui/icons-material/GitHub";
import About from "@/Components/About";
import Education from "@/Components/Education";
import { Card, WindowHeader } from "@/Components/ui/card";
import { Button, buttonVariants } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Input } from "@/Components/ui/input";
import { Textarea } from "@/Components/ui/textarea";

const MainComponent = ({ projects, blogs }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        throw new Error(data.error || "Failed to send message");
      }
    } catch (error) {
      console.error("Error:", error);
      alert(error.message || "An error occurred while sending the message");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-2.5 md:gap-3">
      {/* Scrolling Marquee */}
      <div className="hidden md:block">
        <ScrollingText />
      </div>

      {/* Navigation Buttons */}
      <div className="hidden md:block">
        <Navbar />
      </div>

      {/* About Section */}
      <div className="hidden md:block">
        <About />
      </div>

      {/* Experience Section */}
      <div className="hidden md:block">
        <Education />
      </div>

      {/* Projects Section */}
      <Card id="projects" className="overflow-hidden scroll-mt-16 md:scroll-mt-4">
        <WindowHeader
          title="PROJECTS.exe"
          icon={<FolderOpen fontSize="small" />}
          tone="ink"
        />
        <div className="p-2.5">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-2.5">
            {projects.slice(0, 4).map((project, index) => (
              <div
                key={index}
                className="rounded-base border-2 border-border bg-card-inner shadow-shadow flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <WindowHeader
                  title={project.title}
                  tone="ink"
                />
                <div className="p-3 flex flex-col flex-grow">
                  <div className="relative w-full h-44 mb-3 rounded-base border-2 border-border overflow-hidden bg-surface shadow-shadow-sm">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  <p className="text-sm font-pixel text-ink mb-3 flex-grow leading-snug">
                    {project.description}
                  </p>

                  {project.technologies?.length ? (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="neutral">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  ) : null}

                  <div className="flex flex-col xs:flex-row gap-2.5">
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        variant: "default",
                        size: "sm",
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
                        size: "sm",
                        className: "flex-1",
                      })}
                    >
                      <GitHubIcon fontSize="small" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-3">
            <Link
              href="/projects"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "w-full md:w-auto min-w-[220px] justify-between",
              })}
            >
              <span>See More Projects</span>
              <ArrowRight fontSize="small" />
            </Link>
          </div>
        </div>
      </Card>

      {/* Blogs Section */}
      <Card id="blogs" className="overflow-hidden scroll-mt-16 md:scroll-mt-4">
        <WindowHeader
          title="BLOGS.exe"
          icon={<BookOpen fontSize="small" />}
          tone="ink"
        />
        <div className="p-2.5">
          <div className="space-y-1.5">
            {blogs.map((blog, index) => (
              <a
                key={index}
                href={blog.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-base border-2 border-border bg-card-inner px-4 py-3 shadow-shadow-sm transition-all hover:bg-accent hover:text-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <span className="font-pixel font-semibold text-sm sm:text-base underline underline-offset-2 min-w-0 flex-1">
                    {blog.title}
                  </span>
                  <Badge variant="neutral" className="self-start sm:self-auto shrink-0">
                    {blog.date}
                  </Badge>
                </div>
              </a>
            ))}
          </div>
        </div>
      </Card>

      {/* Contact Section */}
      <Card id="contact" className="overflow-hidden scroll-mt-16 md:scroll-mt-4">
        <WindowHeader
          title="CONTACT.exe"
          icon={<Phone fontSize="small" />}
          tone="ink"
        />
        <div className="p-3">
          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div>
              <label
                htmlFor="name"
                className="block text-base font-pixel text-ink font-bold mb-1.5"
              >
                Name
              </label>
              <Input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name..."
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-base font-pixel text-ink font-bold mb-1.5"
              >
                Email
              </label>
              <Input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-base font-pixel text-ink font-bold mb-1.5"
              >
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="resize-none"
                required
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              variant="default"
              size="lg"
              className="w-full"
            >
              {isSubmitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  <Mail fontSize="small" />
                  <span>Send Message</span>
                </>
              )}
            </Button>
          </form>
        </div>
      </Card>

      <Footer />
    </div>
  );
};

export default MainComponent;
