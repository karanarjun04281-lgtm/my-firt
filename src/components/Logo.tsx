import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showSubtitle = true }) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-14 h-14' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <div className="flex items-center gap-3 select-none group">
      <div className={`relative ${iconSize} flex items-center justify-center`}>
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 via-indigo-600 to-pink-500 rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition-opacity" />
        <div className="relative w-full h-full rounded-2xl bg-slate-900 border border-cyan-400/50 p-1.5 flex items-center justify-center shadow-inner overflow-hidden">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <polygon
              points="50,6 92,28 92,72 50,94 8,72 8,28"
              stroke="url(#logo_grad_accent)"
              strokeWidth="4"
              strokeLinejoin="round"
              className="opacity-80"
            />
            <path d="M50 20 L80 34 L50 48 L20 34 Z" fill="url(#logo_grad_primary)" stroke="#38bdf8" strokeWidth="2.5" />
            <path d="M30 38 L30 52 C30 56 34 60 40 60" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M32 64 H44 M38 58 V70" stroke="#06b6d4" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="64" cy="62" r="3.5" fill="#f43f5e" />
            <circle cx="72" cy="68" r="3.5" fill="#10b981" />
            <circle cx="58" cy="70" r="3" fill="#eab308" />
            <circle cx="50" cy="48" r="2.5" fill="#ffffff" />
            <defs>
              <linearGradient id="logo_grad_primary" x1="20" y1="20" x2="80" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6366f1" />
                <stop offset="0.5" stopColor="#a855f7" />
                <stop offset="1" stopColor="#ec4899" />
              </linearGradient>
              <linearGradient id="logo_grad_accent" x1="8" y1="6" x2="92" y2="94" gradientUnits="userSpaceOnUse">
                <stop stopColor="#06b6d4" />
                <stop offset="0.5" stopColor="#3b82f6" />
                <stop offset="1" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className={`font-black tracking-wider uppercase bg-gradient-to-r from-white via-cyan-100 to-indigo-200 bg-clip-text text-transparent font-['Fredoka'] ${textSize}`}>
            STUDENT GAMING ZONE
          </span>
          <span className="hidden lg:inline-block px-2 py-0.5 text-[10px] font-black uppercase tracking-wider bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded">
            PRO EDU
          </span>
        </div>
        {showSubtitle && (
          <p className="text-[11px] font-semibold text-slate-400 tracking-wide">
            Interactive Learning &amp; Quiz Platform • Class 1–10
          </p>
        )}
      </div>
    </div>
  );
};
