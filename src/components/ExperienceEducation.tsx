import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Check } from 'lucide-react';
import { education, experience } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const ExperienceEducation: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-reveal',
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
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 sm:py-28 bg-[#080A12] border-t border-white/[0.06]"
    >
      <div className="container mx-auto px-5">
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="exp-reveal text-xs font-mono tracking-wider uppercase text-[#A78BFA]">
            Background &amp; Foundation
          </p>
          <h2 className="exp-reveal font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Experience &amp; Education
          </h2>
          <p className="exp-reveal text-base text-[#94A3B8] leading-relaxed">
            Academic computing qualifications paired with practical React development, Python
            instruction, and technical support experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="exp-reveal flex items-center gap-2.5 text-sm font-semibold text-[#F8FAFC] pb-2 border-b border-white/[0.08]">
              <Briefcase size={18} className="text-[#6366F1]" />
              <span>Practical &amp; Teaching Experience</span>
            </div>

            <div className="space-y-5">
              {experience.map((item) => (
                <article
                  key={item.id}
                  className="exp-reveal rounded-2xl bg-[#151B30] border border-white/[0.08] hover:border-[#6366F1]/40 p-6 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                        {item.role}
                      </h3>
                      <p className="text-sm text-[#A78BFA] mt-0.5">{item.organization}</p>
                    </div>
                    <div className="text-xs font-mono tabular-nums text-[#94A3B8] shrink-0">
                      <span>{item.period}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{item.focus}</span>
                    </div>
                  </div>

                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">
                    {item.summary}
                  </p>

                  <ul className="space-y-2">
                    {item.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#F8FAFC]/85"
                      >
                        <Check size={15} className="text-[#3B82F6] mt-1 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="exp-reveal flex items-center gap-2.5 text-sm font-semibold text-[#F8FAFC] pb-2 border-b border-white/[0.08]">
              <GraduationCap size={18} className="text-[#3B82F6]" />
              <span>Academic Education</span>
            </div>

            <div className="space-y-5">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="exp-reveal rounded-2xl bg-[#101426] border border-white/[0.08] hover:border-[#3B82F6]/40 p-6 transition-colors"
                >
                  <div className="text-xs font-mono tabular-nums text-[#3B82F6] mb-2">
                    {edu.period}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] leading-snug mb-1.5">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#A78BFA] mb-3">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {edu.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceEducation;
