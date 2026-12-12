"use client";

import React from "react";
import { Work as Briefcase } from "@mui/icons-material";
import { Card, WindowHeader } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";

const Education = () => {
  return (
    <Card id="experience" className="overflow-hidden scroll-mt-16 md:scroll-mt-4">
      <WindowHeader
        title="EXPERIENCE.exe & EDUCATION.exe"
        icon={<Briefcase fontSize="small" />}
        tone="ink"
      />

      <div className="p-2.5 space-y-3">
        {/* EXPERIENCE SECTION */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-base border-2 border-border bg-ink text-offwhite px-3 py-1 text-sm font-pixel font-bold tracking-wider shadow-shadow-sm mb-2">
            <span>{"// EXPERIENCE"}</span>
          </div>

          <div className="space-y-2">
            <div className="rounded-base border-2 border-border bg-card-inner p-3 shadow-shadow">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <h3 className="text-lg sm:text-xl font-pixel font-bold text-ink">
                  Packaged App Developer Associate (Full-Stack)
                </h3>
                <Badge variant="default">Oct 2025 – Present</Badge>
              </div>
              <p className="text-accent font-pixel font-bold text-sm mb-3">
                Accenture, Bengaluru
              </p>
              <ul className="list-disc ml-5 text-ink font-pixel text-sm sm:text-base space-y-1.5 leading-snug">
                <li>
                  Architected and maintained enterprise compliance and internal
                  audit web modules for the European financial post-trade
                  domain using Angular, TypeScript, RxJS, and Bootstrap,
                  implementing route guards, HTTP interceptors, and reactive
                  forms for strict 6-eyes maker-checker-approver workflows
                </li>
                <li>
                  Developed scalable C# .NET Core Web APIs and Azure SQL data
                  models enforcing transaction compliance rules, securing
                  endpoints via Azure Active Directory (Azure AD) RBAC and
                  supporting downstream replication to a Hadoop Data Lake
                </li>
                <li>
                  Built, validated, and debugged RESTful services against
                  OpenAPI/Swagger contracts using Postman and Chrome DevTools,
                  maintaining automated REST pipelines and ServiceNow Flow
                  Designer integrations for cross-platform audit synchronization
                </li>
                <li>
                  Managed end-to-end ITSM operational workflows in ServiceNow
                  (PRBs and CRQs), executed zero-downtime rolling updates across
                  environments, led L2/L3 root cause analysis (RCA) via CyberArk
                  jump servers, and collaborated with third-party vendors across
                  UAT and Git/Azure DevOps CI/CD pipelines
                </li>
              </ul>
            </div>

            <div className="rounded-base border-2 border-border bg-card-inner p-3 shadow-shadow">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <h3 className="text-lg sm:text-xl font-pixel font-bold text-ink">
                  Workday Integration Intern
                </h3>
                <Badge variant="default">Feb 2025 – Jun 2025</Badge>
              </div>
              <p className="text-accent font-pixel font-bold text-sm mb-3">
                Accenture, Bengaluru
              </p>
              <ul className="list-disc ml-5 text-ink font-pixel text-sm sm:text-base space-y-1.5 leading-snug">
                <li>
                  Developed end-to-end HCM integration solutions using Workday
                  Studio, Core Connectors, and Enterprise Interface Builder
                  (EIB) to streamline employee data synchronization
                </li>
                <li>
                  Built and tested cross-platform integration workflows
                  connecting Workday with external SAP and Oracle enterprise
                  systems
                </li>
                <li>
                  Automated payroll and benefits data pipelines in collaboration
                  with mentors and cross-functional delivery teams
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* EDUCATION SECTION */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-base border-2 border-border bg-ink text-offwhite px-3 py-1 text-sm font-pixel font-bold tracking-wider shadow-shadow-sm mb-2">
            <span>{"// EDUCATION"}</span>
          </div>

          <div className="space-y-2">
            <div className="rounded-base border-2 border-border bg-card-inner p-3 shadow-shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="text-lg font-pixel font-bold text-ink">
                  B.Tech in Information Technology
                </h3>
                <Badge variant="default">8.38 CGPA</Badge>
              </div>
              <p className="text-ink/85 font-pixel text-sm">
                B.P. Poddar Institute of Management and Technology, MAKAUT
                (2021 – 2025)
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2 gap-2">
              <div className="rounded-base border-2 border-border bg-card-inner p-3 shadow-shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="text-base font-pixel font-bold text-ink">
                    Higher Secondary (12th)
                  </h3>
                  <Badge variant="default">82.2%</Badge>
                </div>
                <p className="text-ink/85 font-pixel text-sm">
                  Ushumpur Adarsha Uchcha Vidyalaya
                </p>
              </div>

              <div className="rounded-base border-2 border-border bg-card-inner p-3 shadow-shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="text-base font-pixel font-bold text-ink">
                    Secondary (10th)
                  </h3>
                  <Badge variant="default">87.3%</Badge>
                </div>
                <p className="text-ink/85 font-pixel text-sm">
                  Ushumpur Adarsha Uchcha Vidyalaya
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default Education;