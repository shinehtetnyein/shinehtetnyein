import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { SkillItem } from '../../types/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import TechnologyLogo from './TechnologyLogo';

interface TechnologyCardProps {
  technology: SkillItem;
  index: number;
}

const TechnologyCard: React.FC<TechnologyCardProps> = ({ technology, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 240,
    damping: 24,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const cardInner = (
    <motion.div
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: reducedMotion ? 0 : Math.min(index * 0.04, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        reducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              transformPerspective: 900,
            }
      }
      className="group relative h-full min-h-[176px] rounded-2xl bg-[#101426]/80 backdrop-blur-md border border-white/[0.08] hover:border-[#6366F1]/55 p-5 flex flex-col justify-between overflow-hidden transition-colors duration-200"
    >
      {/* Subtle Blue/Purple Gradient Glow Layer on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: spotlight.active
            ? `radial-gradient(240px circle at ${spotlight.x}% ${spotlight.y}%, rgba(99, 102, 241, 0.18), rgba(59, 130, 246, 0.08) 45%, transparent 75%)`
            : 'radial-gradient(240px circle at 50% 20%, rgba(99, 102, 241, 0.14), transparent 75%)',
        }}
      />

      {/* Top Row: Authentic Brand Logo + Optional Link Indicator */}
      <div className="relative z-10 flex items-start justify-between gap-2">
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [0, -2.5, 0],
                }
          }
          transition={
            reducedMotion
              ? undefined
              : {
                  duration: 3.6 + (index % 4) * 0.45,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: (index % 5) * 0.25,
                }
          }
          className="relative w-12 h-12 rounded-xl bg-[#080A12]/90 border border-white/[0.09] group-hover:border-[#A78BFA]/45 flex items-center justify-center transition-colors duration-200"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-300"
            style={{ backgroundColor: technology.brandColor }}
          />
          <TechnologyLogo
            logoId={technology.logoId}
            className="relative z-10 w-7 h-7 transition-transform duration-200 ease-out group-hover:scale-110"
          />
        </motion.div>

        {technology.url && (
          <ArrowUpRight
            size={15}
            aria-hidden="true"
            className="text-[#94A3B8]/50 group-hover:text-[#A78BFA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
          />
        )}
      </div>

      {/* Bottom Row: Technology Name & Honest Context */}
      <div className="relative z-10 pt-5 space-y-1">
        <h4 className="font-display text-sm sm:text-base font-semibold text-[#F8FAFC] leading-snug">
          {technology.name}
        </h4>
        <p className="text-xs text-[#94A3B8] leading-relaxed">
          {technology.context}
        </p>
      </div>
    </motion.div>
  );

  if (technology.url) {
    return (
      <a
        href={technology.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${technology.name} official documentation`}
        className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A12]"
      >
        {cardInner}
      </a>
    );
  }

  return <article className="h-full">{cardInner}</article>;
};

export default TechnologyCard;
