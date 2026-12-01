"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";
import { asset } from "../utils/basePath";

const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "Akvelon, Inc.",
    dates: "Jan 2026 – Present · Remote",
    summary:
      "Build and ship AI integrations end to end: an MCP server giving AI assistants secure, per-user access to a corporate system, with OAuth 2.0 / OpenID Connect, Kubernetes, Helm and GitLab CI/CD. Azure identity and security work for an enterprise client.",
  },
  {
    role: "Senior Software Engineer",
    company: "egabi Solutions",
    dates: "Feb 2025 – Jan 2026 · Cairo",
    summary:
      "Led a greenfield government platform for 2 public-sector clients (CQRS, Redis, RabbitMQ, SignalR), upgraded it from .NET 5 to .NET 8, and mentored interns and junior developers.",
  },
  {
    role: "Full Stack .NET Developer",
    company: "InfoPeak",
    dates: "Mar 2024 – Feb 2025 · Cairo",
    summary:
      "Built hotel management and CRM modules with .NET Core, Angular and SQL Server, migrated legacy VB6 modules to .NET Web APIs, and connected IoT devices over TCP/IP.",
  },
  {
    role: "Full Stack .NET Developer",
    company: "EmaxIT International",
    dates: "Jan 2023 – Mar 2024 · Giza",
    summary:
      "Developed ERP and POS modules used by 20+ restaurants, plus CRM features for customer profiles and loyalty programs.",
  },
];

const TAB_DATA = [
  {
    title: "Experience",
    id: "experience",
    content: (
      <ul className="space-y-5">
        {EXPERIENCE.map((job) => (
          <li key={job.company}>
            <p className="font-semibold text-white">
              {job.role} · {job.company}
            </p>
            <p className="text-sm text-[#ADB7BE] mb-1">{job.dates}</p>
            <p className="text-[#ADB7BE]">{job.summary}</p>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="space-y-2">
        <li>
          <p className="font-semibold text-white">
            Bachelor of Computer Science · Thebes Academy, Giza
          </p>
          <p className="text-[#ADB7BE]">
            ICPC competitor (C++ algorithmic problem solving); Head of HR at
            the Tiba Byte tech community.
          </p>
        </li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("experience");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <Image src={asset("/images/cpu.png")} alt="About image" width={500} height={500} />
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-base lg:text-lg">
            I&apos;m a Senior Software Engineer with 4+ years of experience
            building secure, scalable backend and full-stack systems with C#,
            .NET, ASP.NET Core and Microsoft Azure. Today I build production AI
            integrations (Model Context Protocol servers) with OAuth 2.0 /
            OpenID Connect, Docker, Kubernetes and Helm. Before that I worked on
            government platforms, hotel management, CRM and restaurant ERP/POS
            systems. I care about systems that are secure by default, observable
            in production, and easy for the next engineer to change.
          </p>
          <div className="flex flex-col items-center group cursor-pointer w-auto h-auto">
            <Image
              src={asset("/LockTop.png")}
              alt="Lock top"
              width={30}
              height={30}
              className="w-[50px] translate-y-5 transition-all duration-200 group-hover:translate-y-11"
            />
            <Image
              src={asset("/LockMain.png")}
              alt="Lock Main"
              width={50}
              height={50}
              className="z-10"
            />
          </div>
          <div className="flex flex-row justify-start mt-8">
            <TabButton
              selectTab={() => handleTabChange("experience")}
              active={tab === "experience"}
            >
              Experience
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              Education
            </TabButton>
          </div>
          <div className="mt-8">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
