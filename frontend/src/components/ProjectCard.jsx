import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import TechUsed from "./techUsed";
import { ExternalLink, ExternalLinkIcon, Github } from "lucide-react";

const ProjectCard = ({
  name,
  description,
  image,
  github,
  live,
  techs,
  featured,
}) => {
  return (
    <div
      className={`
        group relative rounded-2xl overflow-hidden
        border border-black/20 dark:border-white/20
        bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent
        backdrop-blur-sm
        hover:border-black dark:hover:border-white
        hover:shadow-2xl hover:-translate-y-2
        transition-all duration-500
        ${featured ? "md:col-span-2" : ""}
      `}
    >
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-black dark:bg-white text-white dark:text-black text-xs font-semibold rounded-full">
          Featured
        </div>
      )}

      {/* Image Section with Overlay */}
      <div className="relative h-56 w-full overflow-hidden bg-black/5 dark:bg-white/5">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(event) => { event.currentTarget.style.display = "none"; }}
          />
        ) : <div className="h-full w-full bg-gradient-to-br from-black/10 to-transparent dark:from-white/10" />}
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Quick Action Buttons on Hover */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500">
          {github && (
            <Link href={github} target="_blank">
              <button className="p-3 bg-white dark:bg-black rounded-full shadow-lg hover:scale-110 transition-transform">
                <Github className="size-5 text-black dark:text-white" />
              </button>
            </Link>
          )}
          {live && (
            <Link href={live} target="_blank">
              <button className="p-3 bg-white dark:bg-black rounded-full shadow-lg hover:scale-110 transition-transform">
                <ExternalLink className="size-5 text-black dark:text-white" />
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-4">
        {/* Title */}
        <h3 className="text-xl font-bold text-black dark:text-white group-hover:text-black/80 dark:group-hover:text-white/80 transition-colors">
          {name}
        </h3>

        {/* Description */}
        <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 pt-2">
          {techs?.map((tech, index) => (
            <TechUsed key={index} tech={tech} id={index} />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          {github && (
            <Link href={github} target="_blank" className="flex-1">
              <Button
                className="
                  w-full text-sm font-medium
                  bg-black/10 dark:bg-white/10
                  hover:bg-black dark:hover:bg-white
                  text-black dark:text-white
                  hover:text-white dark:hover:text-black
                  border border-black/20 dark:border-white/20
                  hover:border-black dark:hover:border-white
                  transition-all duration-300
                  rounded-xl
                "
              >
                <Github className="size-4 mr-2" />
                Code
              </Button>
            </Link>
          )}
          {live && (
            <Link href={live} target="_blank" className="flex-1">
              <Button
                className="
                  w-full text-sm font-medium
                  bg-black dark:bg-white
                  text-white dark:text-black
                  hover:bg-black/80 dark:hover:bg-white/80
                  border-none
                  transition-all duration-300
                  rounded-xl
                "
              >
                <ExternalLinkIcon className="size-4 mr-2" />
                Live Demo
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
