import React from "react";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";

const IconLink = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    title={label}
    className="h-14 w-14 mr-2 border-2 relative rounded-full border-[#ADB7BE] hover:border-white group/link"
  >
    {children}
  </a>
);

const iconClass =
  "h-10 w-10 text-[#ADB7BE] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group-hover/link:text-white";

const ProjectCard = ({ title, description, stack = [], gitUrl, previewUrl }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="h-52 md:h-60 rounded-t-xl relative group overflow-hidden border border-[#33353F] bg-gradient-to-br from-primary-900 via-[#181818] to-secondary-900 p-6 flex flex-col justify-end">
        <p className="text-2xl font-bold text-white mb-3">{title}</p>
        <div className="flex flex-wrap gap-2">
          {stack.map((item) => (
            <span
              key={item}
              className="text-xs text-white/90 bg-white/10 border border-white/20 rounded-full px-2.5 py-1"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="overlay items-center justify-center absolute top-0 left-0 w-full h-full bg-[#181818] bg-opacity-0 hidden group-hover:flex group-hover:bg-opacity-90 transition-all duration-500">
          <IconLink href={gitUrl} label={`${title} source code on GitHub`}>
            <CodeBracketIcon className={iconClass} />
          </IconLink>
          {previewUrl && (
            <IconLink href={previewUrl} label={`${title} live demo`}>
              <EyeIcon className={iconClass} />
            </IconLink>
          )}
        </div>
      </div>
      <div className="text-white rounded-b-xl bg-[#181818] py-5 px-4 flex-1">
        <p className="text-[#ADB7BE] mb-3">{description}</p>
        <div className="flex gap-4 text-sm">
          <a
            href={gitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-400 hover:text-white"
          >
            Source code
          </a>
          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-white"
            >
              Live demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
