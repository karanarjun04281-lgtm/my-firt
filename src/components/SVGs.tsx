import React from 'react';

interface CarSVGProps {
  color?: string;
  isBoosting?: boolean;
  isStalled?: boolean;
  className?: string;
}

export const CarSVG: React.FC<CarSVGProps> = ({
  color = 'crimson',
  isBoosting = false,
  isStalled = false,
  className = 'w-16 h-28'
}) => {
  const palette: Record<string, { body: string; accent: string; dark: string; glow: string; stripe: string }> = {
    crimson: { body: '#dc2626', accent: '#f87171', dark: '#991b1b', glow: '#ef4444', stripe: '#ffffff' },
    cobalt: { body: '#2563eb', accent: '#60a5fa', dark: '#1e40af', glow: '#3b82f6', stripe: '#38bdf8' },
    emerald: { body: '#059669', accent: '#34d399', dark: '#065f46', glow: '#10b981', stripe: '#a7f3d0' },
    amber: { body: '#d97706', accent: '#fbbf24', dark: '#92400e', glow: '#f59e0b', stripe: '#fef3c7' }
  };

  const c = palette[color] || palette.crimson;

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      {isBoosting && (
        <div className="absolute -bottom-8 flex gap-2 animate-pulse">
          <div className="w-3 h-8 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent rounded-full blur-[1px]" />
          <div className="w-4 h-11 bg-gradient-to-b from-amber-300 via-orange-500 to-transparent rounded-full blur-[1px]" />
          <div className="w-3 h-8 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent rounded-full blur-[1px]" />
        </div>
      )}
      {isStalled && (
        <div className="absolute -bottom-6 flex gap-1 animate-ping opacity-60">
          <div className="w-5 h-5 rounded-full bg-slate-500 blur-sm" />
          <div className="w-6 h-6 rounded-full bg-slate-400 blur-sm" />
        </div>
      )}
      <svg viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
        <rect x="6" y="32" width="16" height="34" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
        <rect x="78" y="32" width="16" height="34" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
        <rect x="6" y="134" width="16" height="38" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
        <rect x="78" y="134" width="16" height="38" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
        <path d="M32 10 L68 10 Q78 18 80 44 L78 174 Q74 192 50 192 Q26 192 22 174 L20 44 Q22 18 32 10 Z" fill={c.body} stroke={c.accent} strokeWidth="3" />
        <path d="M30 10 L70 10 L64 26 L36 26 Z" fill={c.dark} />
        <polygon points="26,24 38,20 34,26" fill="#38bdf8" />
        <polygon points="74,24 62,20 66,26" fill="#38bdf8" />
        <rect x="47" y="14" width="6" height="170" fill={c.stripe} opacity="0.85" />
        <path d="M36 68 Q50 60 64 68 L60 114 Q50 120 40 114 Z" fill="#090d16" stroke="#38bdf8" strokeWidth="2" />
        <path d="M40 72 L50 66 L48 110 L42 110 Z" fill="#38bdf8" opacity="0.3" />
        <rect x="25" y="118" width="8" height="20" rx="2" fill={c.dark} />
        <rect x="67" y="118" width="8" height="20" rx="2" fill={c.dark} />
        <rect x="14" y="180" width="72" height="10" rx="3" fill="#020617" stroke={c.accent} strokeWidth="1.5" />
        <rect x="12" y="174" width="5" height="22" rx="1" fill={c.dark} />
        <rect x="83" y="174" width="5" height="22" rx="1" fill={c.dark} />
      </svg>
    </div>
  );
};

interface BottleSVGProps {
  colorScheme?: string;
  isShattered?: boolean;
  className?: string;
}

export const BottleSVG: React.FC<BottleSVGProps> = ({
  colorScheme = 'emerald',
  isShattered = false,
  className = 'w-16 h-36'
}) => {
  const schemes: Record<string, { glass: string; liquid: string; rim: string }> = {
    emerald: { glass: '#059669', liquid: '#10b981', rim: '#34d399' },
    amber: { glass: '#d97706', liquid: '#f59e0b', rim: '#fcd34d' },
    cyan: { glass: '#0284c7', liquid: '#06b6d4', rim: '#38bdf8' },
    rose: { glass: '#e11d48', liquid: '#f43f5e', rim: '#fda4af' },
    purple: { glass: '#7c3aed', liquid: '#8b5cf6', rim: '#c4b5fd' }
  };

  const scheme = schemes[colorScheme] || schemes.emerald;

  if (isShattered) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 100 200" fill="none" className="w-full h-full animate-ping opacity-70">
          <polygon points="40,30 20,70 50,60" fill={scheme.glass} />
          <polygon points="60,40 85,80 55,90" fill={scheme.rim} />
          <polygon points="30,110 10,150 45,130" fill={scheme.liquid} />
          <polygon points="65,120 90,165 55,170" fill={scheme.glass} />
          <polygon points="45,80 55,100 40,110" fill="#ffffff" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative select-none ${className}`}>
      <svg viewBox="0 0 100 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xl">
        <path d="M42 4 H58 L55 18 H45 Z" fill="#92400e" stroke="#78350f" strokeWidth="1" />
        <rect x="40" y="18" width="20" height="6" rx="3" fill={scheme.rim} opacity="0.9" />
        <path d="M43 24 H57 V56 L68 76 L68 204 Q68 214 50 214 Q32 214 32 204 L32 76 L43 56 Z" fill={scheme.glass} fillOpacity="0.4" stroke={scheme.rim} strokeWidth="3" />
        <path d="M35 110 Q50 106 65 110 L65 202 Q65 211 50 211 Q35 211 35 202 Z" fill={scheme.liquid} fillOpacity="0.75" />
        <path d="M38 80 L38 200" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        <path d="M45 30 L45 52" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      </svg>
    </div>
  );
};

interface GunSVGProps {
  angle: number;
  muzzleFlash?: boolean;
}

export const GunSVG: React.FC<GunSVGProps> = ({ angle, muzzleFlash = false }) => {
  return (
    <div className="relative w-36 h-28 flex flex-col items-center justify-end select-none">
      {muzzleFlash && (
        <div
          style={{ transform: `rotate(${angle}deg) translateY(-54px)` }}
          className="absolute z-30 flex items-center justify-center animate-ping pointer-events-none"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-300 blur-sm opacity-95" />
        </div>
      )}
      <div
        style={{ transform: `rotate(${angle}deg)`, transformOrigin: '50% 90%' }}
        className="relative w-16 h-24 flex flex-col items-center transition-transform duration-75"
      >
        <svg viewBox="0 0 100 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
          <line x1="50" y1="0" x2="50" y2="20" stroke="#ef4444" strokeWidth="3" strokeDasharray="2 3" opacity="0.8" />
          <rect x="42" y="8" width="16" height="14" rx="2" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
          <rect x="46" y="4" width="8" height="6" fill="#f59e0b" />
          <rect x="44" y="22" width="12" height="50" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="42" y1="34" x2="58" y2="34" stroke="#64748b" strokeWidth="2" />
          <line x1="42" y1="46" x2="58" y2="46" stroke="#64748b" strokeWidth="2" />
          <line x1="42" y1="58" x2="58" y2="58" stroke="#64748b" strokeWidth="2" />
          <rect x="28" y="40" width="14" height="30" rx="3" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="35" cy="55" r="4" fill="#0284c7" />
          <path d="M36 72 H64 V112 H36 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <circle cx="50" cy="92" r="5" fill="#06b6d4" />
          <path d="M42 112 L46 156 Q50 160 56 156 L54 112 Z" fill="#0f172a" stroke="#334155" strokeWidth="2" />
          <line x1="44" y1="126" x2="52" y2="124" stroke="#475569" strokeWidth="1.5" />
          <line x1="45" y1="138" x2="53" y2="136" stroke="#475569" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
};

interface BasketballSVGProps {
  className?: string;
}

export const BasketballSVG: React.FC<BasketballSVGProps> = ({ className = 'w-12 h-12' }) => {
  return (
    <div className={`relative ${className} select-none`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
        <circle cx="50" cy="50" r="46" fill="url(#bball_grad)" stroke="#c2410c" strokeWidth="3" />
        <path d="M4 50 H96" stroke="#7c2d12" strokeWidth="3" />
        <path d="M50 4 V96" stroke="#7c2d12" strokeWidth="3" />
        <path d="M18 16 Q50 50 18 84" stroke="#7c2d12" strokeWidth="3" fill="none" />
        <path d="M82 16 Q50 50 82 84" stroke="#7c2d12" strokeWidth="3" fill="none" />
        <circle cx="32" cy="28" r="16" fill="#ffffff" opacity="0.18" />
        <defs>
          <radialGradient id="bball_grad" cx="35%" cy="35%" r="65%">
            <stop stopColor="#fb923c" />
            <stop offset="0.6" stopColor="#ea580c" />
            <stop offset="1" stopColor="#9a3412" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};
