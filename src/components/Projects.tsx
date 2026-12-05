import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, X, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { TiltCard } from './motion/MotionPrimitives';
import ProjectPreviewGraphic from './ProjectPreviewGraphic';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const filterOptions: Array<{ label: string; value: 'All' | ProjectCategory }> = [
  { label: 'All Projects', value: 'All' },
  { label: 'Featured', value: 'Featured' },
  { label: 'Frontend', value: 'Frontend' },
  { label: 'Full-Stack', value: 'Full-Stack' },
  { label: 'Mobile', value: 'Mobile' },
  { label: 'UI/UX', value: 'UI/UX' },
];

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    [],
  );

  const filteredOtherProjects = useMemo(() => {
    if (activeFilter === 'Featured') return [];
    const pool = projects.filter((p) => !p.featured);
    if (activeFilter === 'All') return pool;
    return pool.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.featured-project-card',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.featured-projects-grid',
            start: 'top 80%',
            once: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const renderPreview = (project: ProjectItem, heightClass: string) => {
    if (project.image) {
      return (
        <div className={`relative w-full ${heightClass} overflow-hidden bg-[#080A12]`}>
          <img
            src={project.image}
            alt={`${project.title} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080A12]/80 via-transparent to-transparent"
          />
        </div>
      );
    }

    if (project.previewType) {
      return (
        <div className={`relative w-full ${heightClass} overflow-hidden bg-[#080A12]`}>
          <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
            <ProjectPreviewGraphic type={project.previewType} title={project.title} />
          </div>
        </div>
      );
    }

    return (
      <div
        className={`w-full ${heightClass} bg-gradient-to-br from-[#101426] to-[#151B30] flex items-center justify-center p-6`}
      >
        <span className="font-display text-lg font-semibold text-[#F8FAFC]/80">
          {project.title}
        </span>
      </div>
    );
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 sm:py-28 bg-[#101426] border-t border-white/[0.06]"
    >
      <div className="container mx-auto px-5">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="projects-header-reveal text-xs font-mono tracking-wider uppercase text-[#A78BFA]">
              Selected Works
            </p>
            <h2 className="projects-header-reveal font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Featured Projects &amp; Practical Builds
            </h2>
            <p className="projects-header-reveal text-base text-[#94A3B8] leading-relaxed">
              Full-stack platforms, React interfaces, and cross-platform applications built across
              practical work and academic study—with active builds clearly distinguished from
              completed systems.
            </p>
          </div>
        </div>

        {/* Featured 01 - 03 Showcase */}
        <div className="featured-projects-grid space-y-8 mb-20">
          {featuredProjects.map((project, idx) => (
            <div key={project.id} className="featured-project-card">
              <TiltCard
                intensity={3.5}
                className="group rounded-2xl bg-[#151B30] border border-white/[0.09] hover:border-[#6366F1]/50 overflow-hidden"
              >
                <div className="grid lg:grid-cols-12 items-stretch">
                  <div
                    className={`lg:col-span-6 ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    } border-b lg:border-b-0 ${
                      idx % 2 === 1 ? 'lg:border-l' : 'lg:border-r'
                    } border-white/[0.08]`}
                  >
                    {renderPreview(project, 'h-64 sm:h-72 lg:h-full lg:min-h-[340px]')}
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#94A3B8]">
                        <span className="text-[#A78BFA] tabular-nums">
                          {project.indexLabel}.
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            project.status === 'In Development'
                              ? 'text-[#3B82F6] font-semibold'
                              : 'text-[#A78BFA]'
                          }
                        >
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-[#F8FAFC] leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                        {project.description}
                      </p>

                      {project.highlights && project.highlights.length > 0 && (
                        <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 pt-2">
                          {project.highlights.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[#F8FAFC]/85"
                            >
                              <Check size={14} className="text-[#6366F1] mt-1 shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="space-y-5 pt-4 border-t border-white/[0.08]">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-[#94A3B8]">
                        {project.technologies.map((tech, tIdx) => (
                          <React.Fragment key={tech}>
                            <span className="text-[#F8FAFC]/90">{tech}</span>
                            {tIdx < project.technologies.length - 1 && (
                              <span aria-hidden="true" className="text-white/25">
                                /
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.detailsUrl ? (
                          <Link
                            to={project.detailsUrl}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#6366F1] hover:bg-[#5558E6] text-[#F8FAFC] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                          >
                            View Details
                            <ArrowUpRight size={15} />
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#6366F1] hover:bg-[#5558E6] text-[#F8FAFC] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                          >
                            View Details
                            <ArrowUpRight size={15} />
                          </button>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-[#101426] hover:bg-white/5 text-[#F8FAFC] border border-white/15 transition-colors whitespace-nowrap"
                          >
                            <Github size={14} />
                            Repository
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>

        {/* Additional Archive Projects + Filter Tabs */}
        <div className="space-y-8 pt-8 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                Additional Web, Mobile &amp; UI Projects
              </h3>
              <p className="text-sm text-[#94A3B8] mt-1">
                Filter by discipline to explore earlier builds and system prototypes.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#080A12] border border-white/[0.08]"
            >
              {filterOptions.map((tab) => {
                const isActive = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#6366F1] text-[#F8FAFC]'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeFilter === 'Featured' ? (
            <p className="text-sm text-[#94A3B8] py-4">
              Showing the three featured projects above. Select &ldquo;All Projects&rdquo; or a specific category to view the remaining archive.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOtherProjects.map((project) => (
                <TiltCard
                  key={project.id}
                  intensity={5}
                  className="group rounded-2xl bg-[#151B30] border border-white/[0.09] hover:border-[#6366F1]/45 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {renderPreview(project, 'h-48')}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                        <span className="text-[#A78BFA] tabular-nums">
                          {project.indexLabel}.
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.status}</span>
                      </div>

                      <h4 className="font-display text-lg font-bold text-[#F8FAFC] leading-snug">
                        {project.title}
                      </h4>

                      <p className="text-sm text-[#94A3B8] leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-white/[0.07] space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#94A3B8]">
                      {project.technologies.map((tech, tIdx) => (
                        <React.Fragment key={tech}>
                          <span className="text-[#F8FAFC]/85">{tech}</span>
                          {tIdx < project.technologies.length - 1 && (
                            <span aria-hidden="true" className="text-white/25">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {project.detailsUrl ? (
                        <Link
                          to={project.detailsUrl}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#101426] hover:bg-[#6366F1] text-[#F8FAFC] border border-white/10 hover:border-[#6366F1] transition-colors whitespace-nowrap"
                        >
                          View Details
                          <ArrowUpRight size={14} />
                        </Link>
                      ) : project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#101426] hover:bg-[#6366F1] text-[#F8FAFC] border border-white/10 hover:border-[#6366F1] transition-colors whitespace-nowrap"
                        >
                          Live Preview
                          <ExternalLink size={14} />
                        </a>
                      ) : project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#101426] hover:bg-[#6366F1] text-[#F8FAFC] border border-white/10 hover:border-[#6366F1] transition-colors whitespace-nowrap"
                        >
                          <Github size={14} />
                          View Code
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#101426] hover:bg-[#6366F1] text-[#F8FAFC] border border-white/10 hover:border-[#6366F1] transition-colors whitespace-nowrap"
                        >
                          View Details
                          <ArrowUpRight size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Case Study Detail Modal for Projects Without Dedicated Sub-Route */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#101426] border border-white/10 overflow-hidden shadow-2xl"
            >
              <div className="h-56 w-full border-b border-white/10">
                {renderPreview(selectedProject, 'h-56')}
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#94A3B8] mb-2">
                      <span className="text-[#A78BFA]">{selectedProject.indexLabel}.</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProject.role}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#3B82F6] font-semibold">
                        {selectedProject.status}
                      </span>
                    </div>
                    <h3
                      id="project-modal-title"
                      className="font-display text-2xl font-bold text-[#F8FAFC]"
                    >
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  {selectedProject.description}
                </p>

                {selectedProject.highlights && (
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] mb-3">
                      Key Modules &amp; Scope
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-[#F8FAFC]/85"
                        >
                          <Check size={14} className="text-[#6366F1] mt-1 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs font-mono text-[#94A3B8]">
                    {selectedProject.technologies.join(' · ')}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#151B30] hover:bg-white/10 text-[#F8FAFC] border border-white/10 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;