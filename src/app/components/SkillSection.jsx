"use client";

import React from 'react';
import {
  SiCsharp,
  SiDotnet,
  SiAngular,
  SiReact,
  SiTypescript,
  SiMicrosoftsqlserver,
  SiPostgresql,
  SiRedis,
  SiRabbitmq,
  SiDocker,
  SiKubernetes,
  SiHelm,
  SiMicrosoftazure,
  SiAzuredevops,
  SiGitlab,
  SiOpenid,
  SiJsonwebtokens,
  SiPython,
  SiNodedotjs,
  SiGit,
} from 'react-icons/si';

const skillSet = [
  { skill_name: "C#", Icon: SiCsharp },
  { skill_name: ".NET / ASP.NET Core", Icon: SiDotnet },
  { skill_name: "Angular", Icon: SiAngular },
  { skill_name: "React", Icon: SiReact },
  { skill_name: "TypeScript", Icon: SiTypescript },
  { skill_name: "SQL Server", Icon: SiMicrosoftsqlserver },
  { skill_name: "PostgreSQL", Icon: SiPostgresql },
  { skill_name: "Redis", Icon: SiRedis },
  { skill_name: "RabbitMQ", Icon: SiRabbitmq },
  { skill_name: "Docker", Icon: SiDocker },
  { skill_name: "Kubernetes", Icon: SiKubernetes },
  { skill_name: "Helm", Icon: SiHelm },
  { skill_name: "Azure", Icon: SiMicrosoftazure },
  { skill_name: "Azure DevOps", Icon: SiAzuredevops },
  { skill_name: "GitLab CI/CD", Icon: SiGitlab },
  { skill_name: "OAuth 2.0 / OIDC", Icon: SiOpenid },
  { skill_name: "JWT", Icon: SiJsonwebtokens },
  { skill_name: "Python", Icon: SiPython },
  { skill_name: "Node.js", Icon: SiNodedotjs },
  { skill_name: "Git", Icon: SiGit },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative w-full min-h-[50vh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Header */}
      <h2 className="text-center text-4xl font-bold text-white mt-8 mb-12">
        Skills
      </h2>

      {/* Skill Icons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 px-4 w-full">
        {skillSet.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center"
          >
            {skill.Icon && <skill.Icon size={60} className="text-white mb-2" />} {/* Icon */}
            <p className="text-white text-center">{skill.skill_name}</p>  {/* Skill Name */}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
