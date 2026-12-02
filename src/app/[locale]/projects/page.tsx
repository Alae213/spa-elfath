"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, type Variants } from "framer-motion";
import PillFilter from "@/components/ui/PillFilter";
import ProjectCard from "@/components/projects/ProjectCard";
import FadedHero from "@/components/ui/FadedHero";
import {
  getLocalizedProjectChips,
  getLocalizedProjects,
  type ProjectCategory,
} from "@/data/projects";
import { useLocale } from "@/i18n/LocaleContext";

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(8px)",
  },
  visible: (idx: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: "easeOut",
      delay: (idx % 2) * 0.08,
    },
  }),
};

const VALID_CATEGORIES = new Set<ProjectCategory>(["all", "travaux", "immobilier"]);

function ProjectsCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, dict, lp } = useLocale();
  const t = dict.pages.projects;

  const rawCategory = searchParams.get("category") as ProjectCategory | null;
  const activeCategory: ProjectCategory =
    rawCategory && VALID_CATEGORIES.has(rawCategory) ? rawCategory : "all";

  const handleCategoryChange = (value: ProjectCategory) => {
    const nextUrl = value === "all" ? lp("/projects") : lp(`/projects?category=${value}`);
    router.replace(nextUrl, { scroll: false });
  };

  const localizedProjects = getLocalizedProjects(locale);
  const filteredProjects = localizedProjects.filter((project) => {
    if (activeCategory === "all") return true;
    return project.category === activeCategory;
  });

  return (
    <div className="flex w-full flex-1 flex-col overflow-x-hidden">
      <FadedHero videoSrc="/about/construction-fleet.mp4" />

      <section className="relative z-10 mx-auto -mt-[250px] flex w-full max-w-6xl flex-col gap-8 overflow-visible px-5 py-8 md:px-8 md:py-12">
        <div className="flex flex-col items-start gap-3">
          <h1 className="font-display text-hero font-bold text-white">{t.title}</h1>
          <p className="text-base font-medium text-white/80 md:text-xl">{t.subtitle}</p>
        </div>

        <PillFilter
          options={getLocalizedProjectChips(locale)}
          activeValue={activeCategory}
          onChange={handleCategoryChange}
          ariaLabel={t.filterAria}
        />

        <div key={activeCategory} className="-mx-3 flex flex-wrap">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={`${activeCategory}-${project.slug}`}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="w-full p-3 md:w-1/2"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-16 md:px-8">
          <div className="h-[45vh] w-full rounded-3xl bg-neutral-900 md:h-[65vh]" />
        </div>
      }
    >
      <ProjectsCatalogContent />
    </Suspense>
  );
}
