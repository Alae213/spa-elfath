"use client";

import { useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { Location01Icon, Image01Icon } from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

const getStatusStyle = (status: Project["status"]) => {
  switch (status) {
    case "finis":
      return "text-emerald-400";
    case "en-cours-de-realisation":
    case "en-lancement":
      return "text-yellow-400";
    default:
      return "text-white/60";
  }
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  const locationDisplay =
    project.locationAr === project.cityAr
      ? project.locationAr
      : `${project.locationAr} • ${project.cityAr}`;

  return (
    <article className="flex h-full flex-col justify-between gap-4 rounded-3xl bg-white/7 p-4 transition-colors duration-200 hover:bg-white/12">
      {/* 16:9 Thumbnail Image (without any badges) */}
      <div className="aspect-16-9 relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-neutral-800">
        {!imgError && project.image ? (
          <Image
            src={project.image}
            alt={project.titleAr}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 text-white/30">
            <HugeiconsIcon icon={Image01Icon} size={40} strokeWidth={1.5} />
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="flex flex-1 flex-col justify-between gap-3 text-right">
        {/* Title */}
        <h3 className="font-display text-lg font-bold leading-snug text-white transition-colors md:text-xl">
          <BidiText text={project.titleAr} />
        </h3>

        {/* Location & Status in Pure Flexbox */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex items-center gap-1.5 text-white/75">
            <HugeiconsIcon
              icon={Location01Icon}
              size={18}
              strokeWidth={1.8}
              className="text-white/60 shrink-0"
            />
            <span className="text-sm font-medium">
              <BidiText text={locationDisplay} />
            </span>
          </div>

          <span className={`text-xs font-medium ${getStatusStyle(project.status)}`}>
            {project.statusAr}
          </span>
        </div>
      </div>
    </article>
  );
}
