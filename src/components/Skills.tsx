import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { skills, softSkills } from '../data/portfolioData';
import type { SkillCategoryId } from '../types/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import TechnologyGrid from './skills/TechnologyGrid';

gsap.registerPlugin(ScrollTrigger);

const categoryTabs: Array<{ label: string; value: 'all' | SkillCategoryId }> = [
  { label: 'All Stack', value: 'all' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Database', value: 'database' },
  { label: 'Tools', value: 'tools' },
];

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>('all');

  const visibleCategories = useMemo(() => {
    if (selectedCategory === 'all') return skills;
    return skills.filter((cat) => cat.id === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-section-reveal',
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
        '.skills-category-block',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-showcase-container',
            start: 'top 82%',
            once: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-28 bg-[#080A12] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle Ambient Accent Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#6366F1]/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-0 w-[380px] h-[380px] rounded-full bg-[#3B82F6]/[0.05] blur-[140px]"
      />

      <div className="container mx-auto px-5 relative z-10">
        {/* Header + Interactive Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="skills-section-reveal text-xs font-mono tracking-wider uppercase text-[#A78BFA]">
              Technical Capabilities
            </p>
            <h2 className="skills-section-reveal font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Technologies &amp; Engineering Stack
            </h2>
            <p className="skills-section-reveal text-base text-[#94A3B8] leading-relaxed">
              Every technology below reflects hands-on experience across my frontend interfaces,
              full-stack applications, databases, and daily development workflow.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="skills-section-reveal flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#101426] border border-white/[0.08] self-start lg:self-auto"
          >
            {categoryTabs.map((tab) => {
              const isActive = selectedCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.value)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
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

        {/* Interactive Categorized Technology Showcase */}
        <div className="skills-showcase-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-12"
            >
              {visibleCategories.map((category, catIdx) => (
                <div key={category.id} className="skills-category-block space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-white/[0.08]">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-mono tabular-nums text-[#A78BFA]">
                        0{catIdx + 1}.
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC]">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#94A3B8]">
                      {category.summary}
                    </p>
                  </div>

                  <TechnologyGrid technologies={category.items} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Engineering Strengths Strip */}
        <div className="skills-section-reveal mt-16 pt-10 border-t border-white/[0.08] grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {softSkills.map((item) => (
            <div key={item.title} className="space-y-1.5">
              <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;