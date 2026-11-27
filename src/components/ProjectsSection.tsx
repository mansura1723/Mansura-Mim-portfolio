import { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Github,
  Pencil,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  filterProjectsByCategory,
  type ProjectFilterOption,
  type ProjectItem,
} from '../utils/portfolioLogic';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenCaseStudy: (project: ProjectItem) => void;
  onEditProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: ProjectFilterOption[] = [
  'All',
  'Healthcare',
  'E-commerce',
  'Restaurant',
];

export function ProjectsSection({
  projects,
  onOpenCaseStudy,
  onEditProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterOption>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const visibleProjects = filterProjectsByCategory(projects, activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#D8CFC2] bg-[#EFEAE1] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Section Header + Category Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D8CFC2] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#8B5CF6]">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl lg:text-[2.75rem]"
            >
              Featured Projects
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8A8178]">
              Verified repositories showcasing healthcare, luxury e-commerce,
              and hospitality web experiences.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#D8CFC2] bg-[#F5F2EC] p-1 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#171717] text-[#F5F2EC]'
                      : 'text-[#171717]/75 hover:text-[#171717]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Responsive 3-Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => {
            const imgFailed = failedImages[project.id];
            const accentTone = project.accentTone || '#171717';

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#D8CFC2] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#8A8178] hover:shadow-md"
              >
                {/* Unique Top Identity Bar */}
                <div
                  aria-hidden="true"
                  className="h-1 w-full shrink-0"
                  style={{ backgroundColor: accentTone }}
                />

                {/* Large Project Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#D8CFC2] bg-[#EAE4DA]">
                  {!imgFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#EAE4DA] p-6 text-center">
                      <span className="font-mono text-xs text-[#8A8178]">
                        {project.index}
                      </span>
                      <span className="mt-2 font-display text-xl text-[#171717]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Unboxed Metadata */}
                    <div className="flex items-center gap-2 text-xs font-medium text-[#8A8178]">
                      <span
                        className="font-mono tabular-nums"
                        style={{ color: accentTone }}
                      >
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{project.category}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[#171717]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#171717]/80">
                      {project.description}
                    </p>

                    {/* Verified Technology Stack */}
                    <div className="mt-5 border-t border-[#D8CFC2]/80 pt-3.5">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#8A8178]">
                        Technologies
                      </p>
                      <p className="mt-1 text-xs font-medium leading-relaxed text-[#171717]">
                        {project.technologies.length > 0
                          ? project.technologies.join(' · ')
                          : '[Editable placeholder]'}
                      </p>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#D8CFC2]/80 pt-5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#171717] px-3.5 py-2 text-xs font-medium text-[#F5F2EC] transition-colors duration-150 hover:bg-[#8B5CF6] whitespace-nowrap shrink-0"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View GitHub</span>
                      </a>
                    )}

                    {/* Live Demo button ONLY rendered when a verified live URL exists */}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#171717]/25 bg-[#F5F2EC] px-3.5 py-2 text-xs font-medium text-[#171717] transition-colors duration-150 hover:border-[#171717] whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D8CFC2] bg-white px-3.5 py-2 text-xs font-medium text-[#171717] transition-colors duration-150 hover:border-[#171717] whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Details</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onEditProject(project)}
                      aria-label={`Edit details for ${project.title}`}
                      className="ml-auto inline-flex min-h-[40px] items-center gap-1 px-2 py-2 text-xs font-medium text-[#8A8178] transition-colors hover:text-[#8B5CF6] whitespace-nowrap shrink-0"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
