import React from 'react';
import type { ProjectPreviewType } from '../types/portfolio';

interface ProjectPreviewGraphicProps {
  type: ProjectPreviewType;
  title: string;
}

const ProjectPreviewGraphic: React.FC<ProjectPreviewGraphicProps> = ({ type, title }) => {
  if (type === 'gym-nfc') {
    return (
      <div
        role="img"
        aria-label={`${title} architecture schematic`}
        className="w-full h-full bg-gradient-to-br from-[#0F1429] via-[#101426] to-[#171C36] p-6 flex flex-col justify-between relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#6366F1]/15 blur-2xl"
        />
        <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
          <span>NFC TERMINAL · POS CORE</span>
          <span className="text-[#A78BFA]">C# / LARAVEL / REACT</span>
        </div>

        <svg
          viewBox="0 0 360 150"
          className="w-full h-36 my-2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* NFC Card Reader Node */}
          <rect x="12" y="28" width="96" height="94" rx="10" fill="#151B30" stroke="#6366F1" strokeOpacity="0.6" />
          <circle cx="60" cy="64" r="18" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="60" cy="64" r="9" fill="#6366F1" fillOpacity="0.35" stroke="#6366F1" />
          <text x="60" y="106" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="monospace">
            NFC Check-In
          </text>

          {/* Connector 1 */}
          <path d="M108 75 H138" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="138,71 145,75 138,79" fill="#3B82F6" />

          {/* API Gateway / Laravel + MySQL */}
          <rect x="146" y="18" width="100" height="114" rx="10" fill="#151B30" stroke="#3B82F6" strokeOpacity="0.55" />
          <rect x="158" y="34" width="76" height="20" rx="4" fill="#080A12" stroke="#3B82F6" strokeOpacity="0.4" />
          <text x="196" y="47" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
            REST API
          </text>
          <rect x="158" y="64" width="76" height="20" rx="4" fill="#080A12" stroke="#6366F1" strokeOpacity="0.4" />
          <text x="196" y="77" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
            Member DB
          </text>
          <rect x="158" y="94" width="76" height="22" rx="4" fill="#080A12" stroke="#A78BFA" strokeOpacity="0.35" />
          <text x="196" y="108" textAnchor="middle" fill="#F8FAFC" fontSize="9" fontFamily="monospace">
            Billing Engine
          </text>

          {/* Connector 2 */}
          <path d="M246 75 H272" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="272,71 279,75 272,79" fill="#A78BFA" />

          {/* React Admin & POS */}
          <rect x="280" y="28" width="68" height="94" rx="10" fill="#151B30" stroke="#A78BFA" strokeOpacity="0.5" />
          <rect x="290" y="42" width="48" height="24" rx="4" fill="#6366F1" fillOpacity="0.2" />
          <rect x="290" y="74" width="48" height="10" rx="2" fill="#94A3B8" fillOpacity="0.2" />
          <rect x="290" y="90" width="32" height="10" rx="2" fill="#3B82F6" fillOpacity="0.35" />
          <text x="314" y="113" textAnchor="middle" fill="#F8FAFC" fontSize="9" fontFamily="monospace">
            React POS
          </text>
        </svg>

        <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
          <span>Attendance · Memberships · Inventory</span>
          <span className="font-mono text-[#6366F1]">System Architecture</span>
        </div>
      </div>
    );
  }

  if (type === 'brayton-church') {
    return (
      <div
        role="img"
        aria-label={`${title} mobile interface schematic`}
        className="w-full h-full bg-gradient-to-br from-[#0F1429] via-[#101426] to-[#191635] p-6 flex flex-col justify-between relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -left-10 -bottom-10 w-44 h-44 rounded-full bg-[#3B82F6]/15 blur-2xl"
        />
        <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
          <span>CROSS-PLATFORM APP</span>
          <span className="text-[#A78BFA]">IOS · ANDROID</span>
        </div>

        <div className="flex items-center justify-center gap-5 my-2">
          <div className="w-28 h-36 rounded-2xl bg-[#080A12] border border-[#6366F1]/45 p-2.5 flex flex-col justify-between shadow-lg">
            <div className="w-8 h-1 rounded-full bg-white/15 mx-auto" />
            <div className="space-y-1.5">
              <div className="h-8 rounded-md bg-gradient-to-r from-[#6366F1]/30 to-[#3B82F6]/20 border border-white/10" />
              <div className="h-2.5 w-4/5 rounded bg-white/15" />
              <div className="h-2 w-3/5 rounded bg-white/10" />
            </div>
            <div className="grid grid-cols-3 gap-1 pt-1 border-t border-white/10">
              <div className="h-2 rounded bg-[#6366F1]/50" />
              <div className="h-2 rounded bg-white/10" />
              <div className="h-2 rounded bg-white/10" />
            </div>
          </div>

          <div className="w-28 h-36 rounded-2xl bg-[#080A12] border border-[#3B82F6]/40 p-2.5 flex flex-col justify-between opacity-90 translate-y-2">
            <div className="w-8 h-1 rounded-full bg-white/15 mx-auto" />
            <div className="space-y-2">
              <div className="h-4 rounded bg-[#3B82F6]/25 border border-[#3B82F6]/30" />
              <div className="h-4 rounded bg-white/5 border border-white/10" />
              <div className="h-4 rounded bg-white/5 border border-white/10" />
            </div>
            <div className="h-3 rounded bg-[#A78BFA]/30" />
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
          <span>Announcements · Sermons · Community</span>
          <span className="font-mono text-[#3B82F6]">Mobile UX</span>
        </div>
      </div>
    );
  }

  if (type === 'mobile-hike') {
    return (
      <div
        role="img"
        aria-label={`${title} mobile trail schematic`}
        className="w-full h-full bg-gradient-to-br from-[#0F1429] to-[#151B30] p-5 flex flex-col justify-between"
      >
        <span className="text-xs font-mono text-[#94A3B8]">REACT NATIVE · KOTLIN</span>
        <svg viewBox="0 0 280 110" className="w-full h-24" fill="none">
          <path
            d="M15 88 C65 78, 85 32, 138 48 C185 62, 212 20, 265 28"
            stroke="#3B82F6"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="15" cy="88" r="5" fill="#6366F1" />
          <circle cx="138" cy="48" r="5" fill="#A78BFA" />
          <circle cx="265" cy="28" r="5" fill="#3B82F6" />
        </svg>
        <span className="text-xs text-[#94A3B8]">Route Tracking & Trail Logs</span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} wireframe schematic`}
      className="w-full h-full bg-gradient-to-br from-[#101426] to-[#151B30] p-5 flex flex-col justify-between"
    >
      <span className="text-xs font-mono text-[#94A3B8]">AXURE RP · UX PROTOTYPE</span>
      <div className="grid grid-cols-3 gap-2.5 my-2">
        <div className="h-16 rounded-lg border border-dashed border-[#6366F1]/45 bg-[#080A12]/50 p-2">
          <div className="h-2 w-2/3 bg-white/15 rounded mb-2" />
          <div className="h-6 bg-[#6366F1]/15 rounded" />
        </div>
        <div className="h-16 rounded-lg border border-dashed border-[#3B82F6]/45 bg-[#080A12]/50 p-2">
          <div className="h-2 w-1/2 bg-white/15 rounded mb-2" />
          <div className="h-2 w-full bg-white/10 rounded mb-1" />
          <div className="h-2 w-4/5 bg-white/10 rounded" />
        </div>
        <div className="h-16 rounded-lg border border-dashed border-[#A78BFA]/45 bg-[#080A12]/50 p-2">
          <div className="h-2 w-3/4 bg-white/15 rounded mb-2" />
          <div className="h-6 bg-[#A78BFA]/15 rounded" />
        </div>
      </div>
      <span className="text-xs text-[#94A3B8]">Interactive Wireframes & Flows</span>
    </div>
  );
};

export default ProjectPreviewGraphic;
