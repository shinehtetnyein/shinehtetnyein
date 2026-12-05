import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { MagneticWrapper } from './motion/MotionPrimitives';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HeroScene = lazy(() => import('./three/HeroScene'));

const SceneBackdropFallback: React.FC = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="w-64 h-64 rounded-full bg-gradient-to-br from-[#6366F1]/25 via-[#3B82F6]/15 to-[#A78BFA]/20 border border-[#6366F1]/30 animate-pulse" />
  </div>
);

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = heroRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-kicker',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 },
      )
        .fromTo(
          '.hero-title-line',
          { y: 42, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 },
          '-=0.38',
        )
        .fromTo(
          '.hero-copy',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          '-=0.52',
        )
        .fromTo(
          '.hero-cta',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 },
          '-=0.45',
        )
        .fromTo(
          '.hero-scroll-cue',
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          '-=0.25',
        );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen pt-20 pb-12 flex flex-col justify-center overflow-hidden bg-[#080A12]"
    >
      {/* Restrained Atmospheric Lighting Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#6366F1]/[0.11] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 w-[460px] h-[460px] rounded-full bg-[#3B82F6]/[0.09] blur-[130px]"
      />

      <div className="container mx-auto px-5 relative z-10 flex-1 flex items-center">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="hero-kicker flex flex-wrap items-center gap-2 text-sm text-[#A78BFA] font-medium">
              <span>{personalInfo.fullName}</span>
              <span aria-hidden="true" className="text-[#94A3B8]">·</span>
              <span className="text-[#94A3B8]">{personalInfo.role}</span>
            </div>

            <h1 className="font-display font-bold tracking-tight text-[#F8FAFC] leading-[1.06] text-[clamp(2.35rem,4.3vw,3.9rem)] max-w-2xl">
              <span className="block overflow-hidden">
                <span className="hero-title-line block">Building Digital Experiences</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-title-line block">
                  Through{' '}
                  <span className="bg-gradient-to-r from-[#6366F1] via-[#3B82F6] to-[#A78BFA] bg-clip-text text-transparent">
                    Code &amp; Creativity.
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero-copy text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
              {personalInfo.supportingText}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticWrapper>
                <a
                  href="#projects"
                  className="hero-cta group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#6366F1] hover:bg-[#5558E6] text-[#F8FAFC] shadow-lg shadow-[#6366F1]/20 transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A12]"
                >
                  Explore My Work
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href="#contact"
                  className="hero-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#101426] hover:bg-[#151B30] text-[#F8FAFC] border border-white/15 hover:border-[#6366F1]/50 transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
                >
                  Let&apos;s Connect
                </a>
              </MagneticWrapper>
            </div>
          </div>

          {/* Right Interactive 3D Viewport */}
          <div className="lg:col-span-6 relative">
            <div className="w-full h-[340px] sm:h-[430px] lg:h-[540px] relative">
              <Suspense fallback={<SceneBackdropFallback />}>
                <HeroScene />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Scroll Indicator */}
      <div className="hero-scroll-cue container mx-auto px-5 pt-4 flex justify-center lg:justify-start relative z-10">
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded-sm"
        >
          <span>Scroll to explore</span>
          <ChevronDown size={14} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
