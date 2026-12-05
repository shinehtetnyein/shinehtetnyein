import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Maximize2 } from 'lucide-react';
import WeDayLightbox from './WeDayLightbox';
import Footer from './Footer';

export interface ProjectHighlightItem {
  title: string;
  detail: string;
}

interface ProjectDetailsLayoutProps {
  title: string;
  subtitle: string;
  status: 'Completed' | 'In Development';
  role: string;
  technologies: string[];
  images: string[];
  captions: string[];
  highlightsTitle: string;
  highlights: ProjectHighlightItem[];
}

const ProjectDetailsLayout: React.FC<ProjectDetailsLayoutProps> = ({
  title,
  subtitle,
  status,
  role,
  technologies,
  images,
  captions,
  highlightsTitle,
  highlights,
}) => {
  const [current, setCurrent] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#080A12] text-[#F8FAFC] flex flex-col justify-between">
      <main className="py-12 sm:py-16">
        <div className="container mx-auto px-5 max-w-5xl">
          <div className="mb-8">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <ArrowLeft size={15} />
              Back to Projects
            </Link>
          </div>

          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-10 space-y-4 pb-8 border-b border-white/[0.08]"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#94A3B8]">
              <span className="text-[#A78BFA]">{role}</span>
              <span aria-hidden="true">·</span>
              <span>{status}</span>
              <span aria-hidden="true">·</span>
              <span>{technologies.join(' / ')}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              {title}
            </h1>
            <p className="text-base text-[#94A3B8] max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          </motion.header>

          {/* Screenshot Gallery */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className={`grid grid-cols-1 ${
              images.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
            } gap-5 mb-12`}
          >
            {images.map((src, i) => (
              <div
                key={i}
                className="group rounded-2xl bg-[#151B30] border border-white/[0.08] hover:border-[#6366F1]/50 overflow-hidden transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setCurrent(i)}
                  className="relative w-full h-52 overflow-hidden bg-[#080A12] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
                >
                  <img
                    src={src}
                    alt={captions[i] || `${title} screenshot ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 p-2 rounded-lg bg-[#080A12]/80 text-[#F8FAFC] border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={14} />
                  </span>
                </button>
                {captions[i] && (
                  <p className="px-4 py-3 text-xs text-[#94A3B8] leading-relaxed border-t border-white/[0.06]">
                    {captions[i]}
                  </p>
                )}
              </div>
            ))}
          </motion.div>

          {/* Project Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="rounded-2xl bg-[#101426] border border-white/[0.08] p-6 sm:p-8"
          >
            <h2 className="font-display text-xl font-bold text-[#F8FAFC] mb-6">
              {highlightsTitle}
            </h2>

            <ul className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl bg-[#151B30]/75 border border-white/[0.06] p-4 flex items-start gap-3"
                >
                  <Check size={16} className="text-[#6366F1] mt-1 shrink-0" />
                  <div className="text-sm leading-relaxed">
                    <span className="font-semibold text-[#F8FAFC]">{item.title}: </span>
                    <span className="text-[#94A3B8]">{item.detail}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <Link
                to="/#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#6366F1] hover:bg-[#5558E6] text-[#F8FAFC] transition-colors"
              >
                <ArrowLeft size={16} />
                Back to Portfolio
              </Link>
            </div>
          </motion.div>
        </div>

        {current !== null && (
          <WeDayLightbox
            images={images}
            captions={captions}
            startIndex={current}
            onClose={() => setCurrent(null)}
            onChange={(idx) => setCurrent(idx)}
          />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetailsLayout;
