import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download } from 'lucide-react';
import {
  personalInfo,
  education,
  experience,
  skills,
  projects,
} from '../data/portfolioData';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleDownloadHtml = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${personalInfo.fullName} - CV</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0 0 4px; font-size: 28px; }
  .role { color: #4f46e5; font-weight: 600; margin-bottom: 8px; }
  .meta { color: #475569; font-size: 14px; margin-bottom: 24px; }
  h2 { font-size: 16px; text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 24px; }
  .item { margin-bottom: 14px; }
  .item-head { display: flex; justify-content: space-between; font-weight: 600; }
  ul { margin: 6px 0 0 18px; }
</style>
</head>
<body>
  <h1>${personalInfo.fullName}</h1>
  <div class="role">${personalInfo.role}</div>
  <div class="meta">${personalInfo.email} · ${personalInfo.phone} · ${personalInfo.location} · https://github.com/shinehtetnyein</div>
  <p>${personalInfo.supportingText}</p>
  <h2>Education</h2>
  ${education
    .map(
      (e) => `<div class="item"><div class="item-head"><span>${e.degree} — ${e.institution}</span><span>${e.period}</span></div><p>${e.description}</p></div>`,
    )
    .join('')}
  <h2>Experience</h2>
  ${experience
    .map(
      (exp) => `<div class="item"><div class="item-head"><span>${exp.role} — ${exp.organization}</span><span>${exp.period}</span></div><ul>${exp.bullets.map((b) => `<li>${b}</li>`).join('')}</ul></div>`,
    )
    .join('')}
  <h2>Technical Skills</h2>
  ${skills
    .map((cat) => `<p><strong>${cat.title}:</strong> ${cat.items.map((i) => i.name).join(', ')}</p>`)
    .join('')}
  <h2>Selected Projects</h2>
  ${projects
    .slice(0, 6)
    .map(
      (p) => `<div class="item"><div class="item-head"><span>${p.title} (${p.status})</span><span>${p.technologies.join(' · ')}</span></div><p>${p.description}</p></div>`,
    )
    .join('')}
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sa_Shine_Htet_Nyein_CV.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-[#101426] border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#151B30] no-print">
              <div>
                <h2 id="cv-modal-title" className="text-lg font-bold text-[#F8FAFC]">
                  Curriculum Vitae — {personalInfo.shortName}
                </h2>
                <p className="text-xs text-[#94A3B8]">
                  Generated from centralized portfolio profile
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-white/15 text-[#F8FAFC] hover:bg-white/5 transition-colors whitespace-nowrap"
                >
                  <Printer size={15} />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#6366F1] hover:bg-[#5558E6] text-[#F8FAFC] transition-colors whitespace-nowrap"
                >
                  <Download size={15} />
                  Download CV
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* CV Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-8 text-sm text-[#94A3B8]">
              <div className="border-b border-white/10 pb-6">
                <h3 className="text-2xl font-bold text-[#F8FAFC]">{personalInfo.fullName}</h3>
                <p className="text-[#A78BFA] font-medium mt-1">{personalInfo.role}</p>
                <p className="mt-2 text-xs text-[#94A3B8] flex flex-wrap gap-x-3 gap-y-1">
                  <span>{personalInfo.email}</span>
                  <span aria-hidden="true">·</span>
                  <span>{personalInfo.phone}</span>
                  <span aria-hidden="true">·</span>
                  <span>{personalInfo.location}</span>
                </p>
                <p className="mt-4 leading-relaxed text-[#F8FAFC]/85">
                  {personalInfo.supportingText}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] mb-3">
                  Education
                </h4>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <div>
                        <p className="font-semibold text-[#F8FAFC]">{edu.degree}</p>
                        <p className="text-xs text-[#94A3B8]">{edu.institution}</p>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-[#94A3B8] shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] mb-3">
                  Experience
                </h4>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <p className="font-semibold text-[#F8FAFC]">
                          {exp.role} · <span className="font-normal text-[#94A3B8]">{exp.organization}</span>
                        </p>
                        <span className="text-xs font-mono tabular-nums text-[#94A3B8] shrink-0">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1 list-disc list-inside text-xs">
                        {exp.bullets.slice(0, 3).map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] mb-3">
                  Technical Skills
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {skills.map((cat) => (
                    <div key={cat.id} className="p-3 rounded-lg bg-[#080A12]/60 border border-white/[0.06]">
                      <p className="font-semibold text-[#F8FAFC] text-xs mb-1">{cat.title}</p>
                      <p className="text-xs text-[#94A3B8]">
                        {cat.items.map((item) => item.name).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CVModal;
