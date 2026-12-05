import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutInfo, personalInfo } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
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
        '.about-portrait',
        { y: 36, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.9,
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
      id="about"
      ref={sectionRef}
      className="py-24 sm:py-28 bg-[#101426] border-t border-white/[0.06]"
    >
      <div className="container mx-auto px-5">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Portrait & Identity Column */}
          <div className="lg:col-span-4 about-portrait flex justify-center lg:justify-start">
            <div className="w-full max-w-[280px] sm:max-w-[300px] rounded-2xl overflow-hidden bg-[#151B30] border border-white/[0.1] p-2.5 shadow-xl shadow-black/30">
              <div className="aspect-square rounded-xl overflow-hidden bg-[#080A12] relative">
                <img
                  src={personalInfo.profileImage}
                  alt={`Portrait of ${personalInfo.fullName}, ${personalInfo.role}`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.06] rounded-xl"
                />
              </div>
              <div className="pt-3.5 pb-1.5 px-1.5 space-y-0.5">
                <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                  {personalInfo.fullName}
                </p>
                <p className="text-xs text-[#94A3B8]">
                  {personalInfo.role} · {personalInfo.location}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Bio & Highlights Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <p className="about-reveal text-xs font-mono tracking-wider uppercase text-[#A78BFA]">
                About Me
              </p>
              <h2 className="about-reveal font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#F8FAFC] leading-tight">
                {aboutInfo.heading}
              </h2>
            </div>

            <div className="space-y-4 text-[#94A3B8] text-base leading-relaxed max-w-2xl">
              {aboutInfo.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="about-reveal">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* 2x2 Architectural Highlights */}
            <div className="about-reveal grid sm:grid-cols-2 gap-4 pt-2">
              {aboutInfo.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#151B30]/75 border border-white/[0.08] p-5 hover:border-[#6366F1]/40 transition-colors duration-200"
                >
                  <p className="text-xs font-mono text-[#3B82F6] mb-1.5">{item.label}</p>
                  <h3 className="font-display text-base font-semibold text-[#F8FAFC] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
