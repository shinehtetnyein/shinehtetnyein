import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const Footer: React.FC = () => {
  const githubLink = socialLinks.find((l) => l.id === 'github');
  const linkedinLink = socialLinks.find((l) => l.id === 'linkedin');
  const emailLink = socialLinks.find((l) => l.id === 'email');

  return (
    <footer className="bg-[#080A12] border-t border-white/[0.08] py-12 no-print">
      <div className="container mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/[0.08]">
          <div>
            <p className="font-display text-lg font-bold text-[#F8FAFC]">
              {personalInfo.fullName}
            </p>
            <p className="text-sm text-[#94A3B8] mt-1">
              {personalInfo.role} · {personalInfo.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {githubLink && (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg bg-[#101426] border border-white/[0.08] hover:border-[#6366F1]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Github size={18} />
              </a>
            )}
            {linkedinLink && (
              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-[#101426] border border-white/[0.08] hover:border-[#3B82F6]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Linkedin size={18} />
              </a>
            )}
            {emailLink && (
              <a
                href={emailLink.href}
                aria-label="Email"
                className="w-10 h-10 rounded-lg bg-[#101426] border border-white/[0.08] hover:border-[#A78BFA]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Mail size={18} />
              </a>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>
          <p>Built with React, TypeScript, Three.js &amp; GSAP.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;