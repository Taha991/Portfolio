"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const GITHUB = "https://github.com/Taha991";

const TAGS = ["All", ".NET", "Angular", "React", "Python"];

const projectsData = [
  {
    id: 1,
    title: "E-Commerce Store",
    description:
      "Online store with product catalog, basket, orders and Stripe payments, built with the repository and specification patterns.",
    stack: ["ASP.NET Core 7", "Angular 16", "EF Core", "Redis", "JWT"],
    tag: ["All", ".NET", "Angular"],
    gitUrl: `${GITHUB}/e-commerce-Angular-.net-Core-`,
  },
  {
    id: 2,
    title: "Products & Categories Management",
    description:
      "Admin system built with Onion Architecture, JWT with refresh tokens and role-based access control.",
    stack: [".NET 8", "Angular 18", "SQL Server", "Docker"],
    tag: ["All", ".NET", "Angular"],
    gitUrl: `${GITHUB}/UrWave-Assessment`,
  },
  {
    id: 3,
    title: "Guess the Number",
    description:
      "Full-stack game with JWT sign-in, personal best scores and a global leaderboard.",
    stack: [".NET 8 Web API", "Angular", "Docker Compose"],
    tag: ["All", ".NET", "Angular"],
    gitUrl: `${GITHUB}/guess-number-fullstack-angular-dotnet`,
  },
  {
    id: 4,
    title: "Customer Manager",
    description:
      "Customer management app with CRUD, search, filtering, sorting and pagination.",
    stack: ["Blazor WebAssembly", "C#"],
    tag: ["All", ".NET"],
    gitUrl: `${GITHUB}/CustomerManager`,
  },
  {
    id: 5,
    title: "Django CRM",
    description:
      "CRM with user registration and sign-in, and create, edit and delete for customer records.",
    stack: ["Python", "Django", "Bootstrap 5", "SQLite"],
    tag: ["All", "Python"],
    gitUrl: `${GITHUB}/Django-CRM`,
  },
  {
    id: 6,
    title: "Quino Clothing Shop",
    description: "Clothing storefront with category browsing.",
    stack: ["Next.js", "React", "Headless UI"],
    tag: ["All", "React"],
    gitUrl: `${GITHUB}/Clothing-Shop`,
    previewUrl: "https://taha991.github.io/Clothing-Shop/",
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-white flex flex-row flex-wrap justify-center items-center gap-2 py-6">
        {TAGS.map((name) => (
          <ProjectTag
            key={name}
            onClick={handleTagChange}
            name={name}
            isSelected={tag === name}
          />
        ))}
      </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={project.id}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.2 }}
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              stack={project.stack}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
