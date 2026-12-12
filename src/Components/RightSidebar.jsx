"use client";

import React from "react";
import { Build, EmojiEvents, OpenInNew, Download } from "@mui/icons-material";
import Image from "next/image";
import { Card, WindowHeader } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";

// Import local SVG icons
import cppIcon from "@/assets/Images/icons8-c.svg";
import javascriptIcon from "@/assets/Images/icons8-javascript.svg";
import typescriptIcon from "@/assets/Images/icons8-typescript.svg";
import reactIcon from "@/assets/Images/icons8-react.svg";
import nextjsIcon from "@/assets/Images/icons8-nextjs.svg";
import nodejsIcon from "@/assets/Images/icons8-nodejs.svg";
import expressIcon from "@/assets/Images/icons8-express-js.svg";
import mongodbIcon from "@/assets/Images/icons8-mongodb.svg";
import sqlIcon from "@/assets/Images/icons8-mysql.svg";
import postgresqlIcon from "@/assets/Images/icons8-postgresql.svg";
import tailwindIcon from "@/assets/Images/icons8-tailwind-css.svg";
import reduxIcon from "@/assets/Images/icons8-redux.svg";
import gitIcon from "@/assets/Images/icons8-git.svg";
import postmanIcon from "@/assets/Images/icons8-postman-api.svg";

const technicalSkills = [
  {
    name: "C#",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
    isRemote: true,
  },
  {
    name: ".NET Core",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg",
    isRemote: true,
  },
  {
    name: "Angular",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angularjs/angularjs-original.svg",
    isRemote: true,
  },
  { name: "TypeScript", icon: typescriptIcon },
  { name: "JavaScript", icon: javascriptIcon },
  { name: "React JS", icon: reactIcon },
  { name: "Next.js", icon: nextjsIcon },
  { name: "Node.js", icon: nodejsIcon },
  { name: "Express.js", icon: expressIcon },
  {
    name: "Microsoft Azure",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
    isRemote: true,
  },
  { name: "C++", icon: cppIcon },
  {
    name: "Azure SQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
    isRemote: true,
  },
  { name: "PostgreSQL", icon: postgresqlIcon },
  { name: "MongoDB", icon: mongodbIcon },
  { name: "SQL", icon: sqlIcon },
  { name: "Redux", icon: reduxIcon },
  { name: "Tailwind CSS", icon: tailwindIcon },
  {
    name: "Swagger",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg",
    isRemote: true,
  },
  { name: "Postman", icon: postmanIcon },
  { name: "Git", icon: gitIcon },
  {
    name: "Azure DevOps",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuredevops/azuredevops-original.svg",
    isRemote: true,
  },
];

const softSkills = [
  "System Ownership & RCA",
  "Cross-Team Collaboration",
  "Agile & Release Delivery",
];

const certifications = [
  {
    name: "Microsoft Certified: Azure Administrator Associate (AZ-104)",
    time: "6/2026",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/ShawAbhijit-2542/9ADCB884F35CFDAA?sharingId=96B93C59B2D97791",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    time: "9/2025",
    link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=FDBE4ED2076F0594D8277D00EAFC9CAEF6395BA61B4C8858EFBF6BF26336C375",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    time: "9/2025",
    link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=FDA290693ED72009951E714D05B6AA32CD2B7069B5951134C83948CC1760C5E1",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    time: "2025",
    link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=A4FC190C273CF3C1EE030C9505B559C7EC811971ABA95B2660F6FC9F5C7F59EC",
  },
  {
    name: "Accenture – Internship Completion Certificate",
    time: "6/2025",
    link: "/Abhijit Shaw- Internship certificate.pdf",
    isPdf: true,
  },
];

const RightSidebar = () => {
  return (
    <div className="flex flex-col gap-2.5 md:gap-3">
      {/* Skills Window */}
      <Card id="skills" className="overflow-hidden scroll-mt-16 md:scroll-mt-4">
        <WindowHeader
          title="SKILLS.exe"
          icon={<Build fontSize="small" />}
          tone="ink"
        />
        <div className="p-2.5 space-y-3">
          <div>
            <h3 className="font-pixel text-base font-bold mb-2 text-ink">
              Technical Skills
            </h3>
            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-4 xl:grid-cols-5 gap-1.5">
              {technicalSkills.map((skill) => (
                <div
                  key={skill.name}
                  title={skill.name}
                  className="aspect-square flex items-center justify-center rounded-base border-2 border-border bg-[#FFFDF9] p-1 shadow-shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-accent"
                >
                  {skill.isRemote ? (
                    <img
                      src={skill.icon}
                      alt={`${skill.name} icon`}
                      className="w-7 h-7 xl:w-8 xl:h-8 object-contain"
                    />
                  ) : (
                    <Image
                      src={skill.icon}
                      alt={`${skill.name} icon`}
                      width={32}
                      height={32}
                      className="w-7 h-7 xl:w-8 xl:h-8 object-contain"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <h3 className="font-pixel text-base font-bold mb-2 text-ink">
              Soft Skills
            </h3>
            <div className="space-y-1.5">
              {softSkills.map((skill, idx) => (
                <div
                  key={skill}
                  className="rounded-base border-2 border-border bg-card-inner px-3 py-2 shadow-shadow-sm flex items-center gap-2 text-sm font-pixel font-semibold text-ink"
                >
                  <span className="font-pixel text-xs px-1.5 py-0.5 rounded-[3px] border border-border bg-accent text-ink">
                    0{idx + 1}
                  </span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Certifications Window */}
      <Card
        id="certifications"
        className="overflow-hidden scroll-mt-16 md:scroll-mt-4"
      >
        <WindowHeader
          title="CERTIFICATIONS.exe"
          icon={<EmojiEvents fontSize="small" />}
          tone="ink"
        />
        <div className="p-2.5 space-y-2">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="rounded-base border-2 border-border bg-card-inner p-2.5 shadow-shadow-sm transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              <div className="flex flex-row md:flex-col xl:flex-row justify-between items-start gap-2">
                <a
                  href={cert.link}
                  className="text-xs sm:text-sm font-pixel font-semibold text-ink underline decoration-accent decoration-2 underline-offset-2 hover:text-accent inline-flex items-start gap-1 min-w-0 break-words"
                  target="_blank"
                  rel="noopener noreferrer"
                  download={cert.isPdf ? true : undefined}
                >
                  <span className="min-w-0">{cert.name}</span>
                  {cert.isPdf ? (
                    <Download sx={{ fontSize: 14 }} className="mt-0.5 shrink-0" />
                  ) : (
                    <OpenInNew sx={{ fontSize: 14 }} className="mt-0.5 shrink-0" />
                  )}
                </a>
                <Badge variant="neutral" className="self-start shrink-0">
                  {cert.time}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default RightSidebar;
