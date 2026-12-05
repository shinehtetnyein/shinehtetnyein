import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

type Props = {
  images: string[];
  captions?: string[];
  startIndex: number;
  onClose: () => void;
  onChange: (index: number) => void;
};

const WeDayLightbox: React.FC<Props> = ({
  images,
  captions = [],
  startIndex,
  onClose,
  onChange,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((startIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChange((startIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, onChange, onClose, startIndex]);

  const prev = () => onChange((startIndex - 1 + images.length) % images.length);
  const next = () => onChange((startIndex + 1) % images.length);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Project screenshot gallery"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-6 right-6 text-[#F8FAFC] bg-[#151B30] hover:bg-[#6366F1] border border-white/15 rounded-full w-10 h-10 flex items-center justify-center transition-colors"
      >
        <X size={20} />
      </button>

      <button
        type="button"
        aria-label="Previous"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-6 text-[#F8FAFC] w-11 h-11 bg-[#151B30]/90 hover:bg-[#6366F1] border border-white/15 rounded-full hidden sm:flex items-center justify-center transition-colors"
      >
        <ChevronLeft size={22} />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-[90%] max-h-[85%] flex flex-col items-center"
      >
        <img
          src={images[startIndex]}
          alt={captions[startIndex] || `Screenshot ${startIndex + 1}`}
          className="max-w-full max-h-[78vh] object-contain rounded-xl border border-white/10 shadow-2xl"
        />
        {captions[startIndex] && (
          <div className="mt-4 text-sm text-[#94A3B8] bg-[#101426] border border-white/10 px-4 py-2 rounded-lg text-center">
            {captions[startIndex]}
          </div>
        )}
      </div>

      <button
        type="button"
        aria-label="Next"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-6 text-[#F8FAFC] w-11 h-11 bg-[#151B30]/90 hover:bg-[#6366F1] border border-white/15 rounded-full hidden sm:flex items-center justify-center transition-colors"
      >
        <ChevronRight size={22} />
      </button>
    </div>
  );
};

export default WeDayLightbox;
