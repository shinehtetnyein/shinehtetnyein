import React from 'react';
import type { TechnologyLogoId } from '../../types/portfolio';

interface TechnologyLogoProps {
  logoId: TechnologyLogoId;
  className?: string;
}

const TechnologyLogo: React.FC<TechnologyLogoProps> = ({
  logoId,
  className = 'w-10 h-10',
}) => {
  switch (logoId) {
    case 'html5':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M5.9 27.6 3.7 3h24.6l-2.2 24.6L16 30.4l-10.1-2.8Z" />
          <path fill="#EF652A" d="M16 28.3l8.1-2.2 1.9-21H16v23.2Z" />
          <path
            fill="#EBEBEB"
            d="M16 14.2h-4l-.3-3.1H16V8H8.4l.1.8.8 8.4H16v-3Zm0 7.9-.1.1-3.4-.9-.2-2.4H9.2l.4 4.8 6.3 1.8h.1v-3.4Z"
          />
          <path
            fill="#FFFFFF"
            d="M16 14.2v3h3.7l-.3 3.9-3.4.9v3.4l6.3-1.8.1-.5.7-8.1.1-.8H16Zm0-6.2v3.1h7.4l.1-.7.1-1.6.1-.8H16Z"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M5.9 27.6 3.7 3h24.6l-2.2 24.6L16 30.4l-10.1-2.8Z" />
          <path fill="#33A9DC" d="M16 28.3l8.1-2.2 1.9-21H16v23.2Z" />
          <path
            fill="#FFFFFF"
            d="M16 14.1h4.1l.3-3H16V8h7.7l-.1.8-.8 8.4H16v-3.1Zm0 8-.1.1-3.4-.9-.2-2.4H9.2l.4 4.8 6.3 1.8h.1v-3.4Z"
          />
          <path
            fill="#EBEBEB"
            d="M16 17.2v-3.1h-4l-.3-3.1H16V8H8.4l.1.8.8 8.4H16Zm3.6 3.9-3.6 1v3.4l6.3-1.8.1-.5.6-6h-3.1l-.3 3.9Z"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M18.6 23.4c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.7 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.6l2-1.3Zm-8.2.2c.4.7.8 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.8-3.7 3.8-2 0-3.1-1-3.7-2.3l2-1.3Z"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M17.3 17.3H14v9.6h-2.5v-9.6H8.2v-2.1h9.1v2.1Zm2.3 6.9c.7.5 1.7.8 2.8.8 1.2 0 1.9-.5 1.9-1.2 0-.7-.5-1.1-2-1.6-1.9-.7-3.1-1.6-3.1-3.4 0-1.9 1.6-3.3 4-3.3 1.4 0 2.5.3 3.2.8l-.7 2c-.6-.4-1.5-.7-2.4-.7-1.1 0-1.7.5-1.7 1.1 0 .7.6 1.1 2.2 1.6 2 .7 3 1.7 3 3.5 0 2-1.5 3.4-4.3 3.4-1.5 0-2.9-.4-3.6-.9l.7-2.1Z"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.4" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.5">
            <ellipse cx="16" cy="16" rx="12" ry="4.6" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );

    case 'mui':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#007FFF" d="M3 7.5v11.6l3.4 2v-7.7l6.4 3.8v4l6.4-3.8v-4l-9.6-5.7-3.2 1.9L3 7.5Z" />
          <path fill="#0059B2" d="M29 7.5v11.6l-6.4 3.8v-4l3-1.8v-5.7l-6.4 3.8v4l-6.4-3.8v-4l9.6-5.7L29 7.5Z" />
          <path fill="#007FFF" d="M22.6 22.9 29 19.1v-4l-6.4 3.8v4Z" />
          <path fill="#3399FF" d="M12.8 25l6.4 3.8 6.4-3.8-3.2-1.9-3.2 1.9-3.2-1.9-3.2 1.9Z" />
        </svg>
      );

    case 'responsive':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            x="3"
            y="6"
            width="19"
            height="14"
            rx="2.2"
            fill="#101426"
            stroke="#38BDF8"
            strokeWidth="1.8"
          />
          <path d="M9 24h7M12.5 20v4" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <rect
            x="20"
            y="11"
            width="9"
            height="15"
            rx="2"
            fill="#151B30"
            stroke="#A78BFA"
            strokeWidth="1.8"
          />
          <circle cx="24.5" cy="23.2" r="0.9" fill="#A78BFA" />
          <path d="M6.5 10.5h9M6.5 14h6" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <ellipse cx="16" cy="16" rx="14" ry="8.5" fill="#777BB4" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.6"
            ry="7.2"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />
          <text
            x="16"
            y="18.8"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case 'laravel':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="#FF2D20"
            strokeWidth="1.7"
            strokeLinejoin="round"
            d="M4.5 9.2 9.5 6.3l5 2.9v9.5l5-2.9v-5.7l5-2.9 5 2.9v5.7l-5 2.9v5.7l-10 5.8-10-5.8V9.2Z"
          />
          <path
            fill="none"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
            d="M9.5 6.3v9.5l5 2.9m-10-9.5 5 2.9 5-2.9m5 6.6 5 2.9m0-5.7-5 2.9m-5 2.8v5.8m0-5.8-5 2.9"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M16 3.2 27.1 9.6v12.8L16 28.8 4.9 22.4V9.6L16 3.2Z"
          />
          <path
            fill="#111827"
            fillOpacity="0.22"
            d="M16 3.2v25.6l11.1-6.4V9.6L16 3.2Z"
          />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );

    case 'rest-api':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="5.5"
            width="25"
            height="21"
            rx="4"
            fill="#101426"
            stroke="#6366F1"
            strokeWidth="1.6"
          />
          <path
            d="M11 12.5 7.5 16l3.5 3.5M21 12.5 24.5 16 21 19.5M17.5 10.5l-3 11"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#4479A1"
            d="M25.6 22.2c-1.5-.3-2.6-.2-3.7.2-.2.1-.6.1-.8 0-1.5-.8-2.6-2-3.4-3.5-.6-1.2-1.4-2.3-2.4-3.1-1.3-1-2.5-2.1-3.3-3.6-.5-.9-.9-1.9-1-3-.1-.8.2-1.6.9-2 .6-.4 1.4-.3 2 .2.9.7 1.6 1.7 2.2 2.7.2.4.5.5.9.3.8-.3 1.7-.3 2.5 0 .4.2.7.1 1-.2.5-.6 1.2-1.1 2-1.2.4 0 .6.2.4.6-.4.8-.9 1.5-1.7 2-.2.1-.3.4-.2.6.5 1.3 1.4 2.3 2.7 2.8.8.3 1.6.4 2.4.4.4 0 .7.2.5.6-.3.7-.9 1.2-1.7 1.4-.2 0-.4.2-.3.5.3.9.4 1.9.1 2.9-.1.5.1.8.6 1 .5.2.9.4 1.2.8.2.3.1.6-.3.6-.8 0-1.6 0-2.6-.1Z"
          />
          <path
            fill="#E48E00"
            d="M5.2 23.4h21.6"
            stroke="#E48E00"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M28.4 14.7 17.3 3.6a1.8 1.8 0 0 0-2.6 0l-2.3 2.3 2.9 2.9a2.1 2.1 0 0 1 2.7 2.7l2.8 2.8a2.1 2.1 0 1 1-1.3 1.2l-2.6-2.6v6.8a2.1 2.1 0 1 1-1.7-.1v-6.9a2.1 2.1 0 0 1-1.1-2.8L11.2 7.1 3.6 14.7a1.8 1.8 0 0 0 0 2.6l11.1 11.1a1.8 1.8 0 0 0 2.6 0l11.1-11.1a1.8 1.8 0 0 0 0-2.6Z"
          />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#F8FAFC"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3C8.8 3 3 8.8 3 16c0 5.7 3.7 10.6 8.9 12.3.6.1.9-.3.9-.6v-2.2c-3.6.8-4.4-1.7-4.4-1.7-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3.1 1.4 3.8 1.1.1-.8.5-1.4.8-1.7-2.9-.3-5.9-1.4-5.9-6.4 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.6.1-3.4 0 0 1.1-.3 3.6 1.3 1-.3 2.2-.4 3.3-.4 1.1 0 2.2.1 3.3.4 2.5-1.7 3.6-1.3 3.6-1.3.7 1.8.3 3.1.1 3.4.8.9 1.3 2.1 1.3 3.5 0 5-3 6.1-5.9 6.4.5.4.9 1.2.9 2.4v3.6c0 .4.2.8.9.6C25.3 26.6 29 21.7 29 16c0-7.2-5.8-13-13-13Z"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#0065A9"
            d="M23.2 3.2 9.4 15.8 4.9 12.4 3.2 13.3v5.4l1.7.9 4.5-3.4L23.2 28.8l5.6-2.7V5.9l-5.6-2.7Z"
          />
          <path fill="#007ACC" d="M23.2 3.2 9.4 15.8l13.8 13 5.6-2.7V5.9l-5.6-2.7Z" />
          <path fill="#1F9CF0" d="M23.2 3.2v25.6l5.6-2.7V5.9l-5.6-2.7Z" />
          <path
            fill="#080A12"
            d="M23.2 10.1 15.1 16l8.1 5.9V10.1Z"
          />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#F24E1E" d="M11.5 3h4.5v8.7h-4.5a4.35 4.35 0 1 1 0-8.7Z" />
          <path fill="#FF7262" d="M16 3h4.5a4.35 4.35 0 1 1 0 8.7H16V3Z" />
          <path fill="#A259FF" d="M11.5 11.7H16v8.7h-4.5a4.35 4.35 0 1 1 0-8.7Z" />
          <circle cx="20.35" cy="16.05" r="4.35" fill="#1ABCFE" />
          <path fill="#0ACF83" d="M11.5 20.4H16v4.35a4.35 4.35 0 1 1-4.5-4.35Z" />
        </svg>
      );
  }
};

export default TechnologyLogo;
