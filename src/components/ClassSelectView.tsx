import React from 'react';
import { ArrowLeft, GraduationCap, Zap } from 'lucide-react';
import { soundManager } from '../services/soundManager';

interface ClassSelectViewProps {
  selectedClass: number;
  studentName: string;
  avatar: string;
  onSelectClass: (c: number) => void;
  onBack: () => void;
}

export const ClassSelectView: React.FC<ClassSelectViewProps> = ({
  selectedClass,
  studentName,
  avatar,
  onSelectClass,
  onBack
}) => {
  const classes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const getTier = (c: number) => {
    if (c <= 5) {
      return {
        badge: 'Primary (प्राथमिक)',
        badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50',
        cardGradient: 'from-emerald-900/60 via-teal-900/40 to-slate-900/90',
        accentBorder: 'hover:border-emerald-300 hover:shadow-emerald-500/30',
        numberColor: 'text-emerald-300',
        ringColor: 'ring-emerald-400'
      };
    }
    if (c <= 8) {
      return {
        badge: 'Middle (उच्च प्राथमिक)',
        badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-400/50',
        cardGradient: 'from-blue-900/60 via-indigo-900/40 to-slate-900/90',
        accentBorder: 'hover:border-cyan-300 hover:shadow-cyan-500/30',
        numberColor: 'text-cyan-300',
        ringColor: 'ring-cyan-400'
      };
    }
    return {
      badge: 'Secondary (माध्यमिक)',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-400/50',
      cardGradient: 'from-purple-900/60 via-pink-900/40 to-slate-900/90',
      accentBorder: 'hover:border-pink-300 hover:shadow-pink-500/30',
      numberColor: 'text-pink-300',
      ringColor: 'ring-pink-400'
    };
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-bold transition active:scale-95 shadow-md cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>पीछे जाएं (Back)</span>
        </button>

        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-600/30 to-purple-600/30 border border-indigo-400/40 text-xs sm:text-sm font-bold text-white shadow-inner">
          <span className="text-lg">{avatar}</span>
          <span>नमस्ते, {studentName}!</span>
        </div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-black uppercase tracking-wider mb-2">
          <GraduationCap size={15} />
          <span>Step 2 of 4 • Select Your Grade</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white font-['Fredoka'] tracking-wide">
          अपनी कक्षा चुनें (Select Your Class)
        </h2>
        <p className="text-xs sm:text-sm text-indigo-200 mt-1 font-medium">
          आप जिस कक्षा में पढ़ते हैं, उस पर क्लिक करें। सवाल आपकी कक्षा के अनुसार आएंगे! 🎯
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {classes.map(c => {
          const tier = getTier(c);
          const isSelected = selectedClass === c;
          return (
            <button
              key={c}
              onClick={() => {
                soundManager.playHeavyCorrect();
                onSelectClass(c);
              }}
              className={`relative group p-5 rounded-3xl border-2 transition-all duration-300 flex flex-col items-center justify-between text-center cursor-pointer bg-gradient-to-b ${tier.cardGradient} ${tier.accentBorder} shadow-lg ${
                isSelected
                  ? `border-white ring-4 ${tier.ringColor} scale-105 shadow-2xl`
                  : 'border-slate-700/80 hover:scale-105 hover:shadow-xl'
              }`}
            >
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border mb-3 ${tier.badgeColor}`}>
                {tier.badge.split(' ')[0]}
              </span>

              <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-white/20 flex flex-col items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Class</span>
                <span className={`text-2xl font-black font-['Fredoka'] ${tier.numberColor}`}>{c}</span>
              </div>

              <div className="mt-3">
                <span className="text-xs font-bold text-white">कक्षा {c}</span>
              </div>

              {isSelected && (
                <div className="absolute top-2 right-2">
                  <Zap size={16} className="text-amber-400 animate-spin" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
