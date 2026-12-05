import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Award, X, Maximize2 } from 'lucide-react';
import { certifications } from '../data/portfolioData';

const Certifications: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % certifications.length);
      }
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev === 0 ? certifications.length - 1 : prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  if (certifications.length === 0) return null;

  const currentCert = certifications[currentIndex];

  const next = () => setCurrentIndex((prev) => (prev + 1) % certifications.length);
  const prev = () =>
    setCurrentIndex((prev) => (prev === 0 ? certifications.length - 1 : prev - 1));

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 bg-[#101426] border-t border-white/[0.06]"
    >
      <div className="container mx-auto px-5">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-mono tracking-wider uppercase text-[#A78BFA]">
            Credentials
          </p>
          <div className="flex items-center gap-3">
            <Award size={26} className="text-[#6366F1] shrink-0" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Degrees &amp; Certifications
            </h2>
          </div>
          <p className="text-base text-[#94A3B8]">
            Verified academic degrees, NCC diplomas, and React developer coursework.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {certifications.map((cert, index) => {
              const isSelected = index === currentIndex;
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  className={`w-full text-left rounded-xl p-4 border transition-colors ${
                    isSelected
                      ? 'bg-[#151B30] border-[#6366F1]/60'
                      : 'bg-[#080A12]/50 border-white/[0.07] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#94A3B8] mb-1">
                    <span className={isSelected ? 'text-[#A78BFA]' : ''}>{cert.issuer}</span>
                    <span className="tabular-nums">{cert.date}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                    {cert.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Certificate Preview */}
          <div className="lg:col-span-7 rounded-2xl bg-[#151B30] border border-white/[0.09] overflow-hidden">
            <div className="relative aspect-[4/3] bg-[#080A12] flex items-center justify-center p-4">
              <img
                src={currentCert.image}
                alt={currentCert.title}
                onClick={() => setIsLightboxOpen(true)}
                className="max-w-full max-h-full object-contain rounded-lg cursor-pointer transition-opacity hover:opacity-95"
              />

              <button
                type="button"
                onClick={prev}
                aria-label="Previous certification"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#080A12]/80 hover:bg-[#6366F1] text-[#F8FAFC] border border-white/15 flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Next certification"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#080A12]/80 hover:bg-[#6366F1] text-[#F8FAFC] border border-white/15 flex items-center justify-center transition-colors"
              >
                <ChevronRight size={20} />
              </button>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label="Expand certificate view"
                className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-[#080A12]/80 hover:bg-[#6366F1] text-xs font-mono text-[#F8FAFC] border border-white/15 inline-flex items-center gap-1.5 transition-colors"
              >
                <Maximize2 size={13} />
                <span className="tabular-nums">
                  {currentIndex + 1} / {certifications.length}
                </span>
              </button>
            </div>

            <div className="px-6 py-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-display font-semibold text-[#F8FAFC] text-sm">
                  {currentCert.title}
                </p>
                <p className="text-xs text-[#94A3B8]">
                  {currentCert.issuer} · {currentCert.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="text-xs font-medium text-[#A78BFA] hover:text-[#F8FAFC] transition-colors"
              >
                Inspect full certificate
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={currentCert.title}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close lightbox"
                className="absolute -top-11 right-0 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F8FAFC] transition-colors"
              >
                <X size={22} />
              </button>
              <img
                src={currentCert.image}
                alt={currentCert.title}
                className="max-w-full max-h-[78vh] object-contain rounded-xl border border-white/10 shadow-2xl"
              />
              <div className="mt-4 text-center">
                <p className="font-display text-base font-semibold text-[#F8FAFC]">
                  {currentCert.title}
                </p>
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  {currentCert.issuer} · {currentCert.date}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
