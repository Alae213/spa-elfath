"use client";

import { motion, type Variants } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import ProjectCard from "@/components/projects/ProjectCard";
import Button from "@/components/ui/Button";
import { PROJECTS } from "@/data/projects";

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

const EGTPH_PROJECTS = PROJECTS.filter((project) => project.category === "travaux");

export default function EgtphProjectsSection() {
  return (
    <section id="egtph-projects" className="relative w-full px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col items-start gap-3 text-right">
            <h2 className="font-display styled-font text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              مشاريعنا في الأشغال العمومية
            </h2>
            <p className="max-w-2xl text-sm text-white/70 sm:text-base">
              نماذج من المشاريع الاستراتيجية التي ننجزها في شبكات الطرق والسكك الحديدية والمنشآت الهيدروليكية
            </p>
          </div>

          <Button
            href="/projects?category=travaux"
            variant="secondary"
            size="md"
            className="gap-2 shrink-0"
          >
            <span>عرض كل المشاريع</span>
            <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={2} />
          </Button>
        </div>

        {/* 2-Column Pure Flexbox Cards */}
        <div className="-mx-3 flex flex-wrap">
          {EGTPH_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.slug}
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
      </div>
    </section>
  );
}
