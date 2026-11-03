import React from 'react';
import { ArrowLeft, CheckCircle2, ChevronRight, Target } from 'lucide-react';
import { subjects } from '../data/subjectsAndGames';
import { soundManager } from '../services/soundManager';

interface DifficultySelectViewProps {
  selectedDifficulty: string;
  selectedClass: number;
  selectedSubject: string;
  studentName: string;
  avatar: string;
  onSelectDifficulty: (difficulty: 'normal' | 'medium' | 'difficult') => void;
  onBack: () => void;
}

export const DifficultySelectView: React.FC<DifficultySelectViewProps> = ({
  selectedDifficulty,
  selectedClass,
  selectedSubject,
  studentName,
  avatar,
  onSelectDifficulty,
  onBack
}) => {
  const currentSubject = subjects.find(s => s.id === selectedSubject);

  const levels = [
    {
      id: 'normal' as const,
      title: 'Normal (Easy)',
      titleHindi: 'आसान (Normal)',
      tagline: 'शुरुआती खिलाड़ियों के लिए सरल सवाल और स्पष्ट 3 विकल्प',
      optionsCount: '3 विकल्प (3 Options)',
      icon: '🌱',
      color: 'text-emerald-300',
      badge: 'Beginner Friendly',
      borderColor: 'border-emerald-500/60 hover:border-emerald-300 hover:shadow-emerald-500/30',
      bgGradient: 'from-emerald-950 via-teal-900/60 to-slate-900',
      scoreBonus: '+10 Pts per hit'
    },
    {
      id: 'medium' as const,
      title: 'Medium',
      titleHindi: 'मध्यम (Medium)',
      tagline: 'कक्षा के स्तर के अनुसार मानक सवाल और संतुलित 4 विकल्प',
      optionsCount: '4 विकल्प (4 Options)',
      icon: '⚡',
      color: 'text-amber-300',
      badge: 'Standard School Level',
      borderColor: 'border-amber-500/60 hover:border-amber-300 hover:shadow-amber-500/30',
      bgGradient: 'from-amber-950 via-yellow-900/60 to-slate-900',
      scoreBonus: '+15 Pts per hit'
    },
    {
      id: 'difficult' as const,
      title: 'Difficult (Hard)',
      titleHindi: 'कठिन (Difficult)',
      tagline: 'चैंपियंस के लिए सोचने वाले सवाल और चुनौतीपूर्ण 5 विकल्प',
      optionsCount: '5 विकल्प (5 Options)',
      icon: '🔥',
      color: 'text-rose-300',
      badge: 'Master Challenge',
      borderColor: 'border-rose-500/60 hover:border-rose-300 hover:shadow-rose-500/30',
      bgGradient: 'from-rose-950 via-red-900/60 to-slate-900',
      scoreBonus: '+20 Pts + Combo Bonus'
    }
  ];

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
          <span>विषय बदलें (Change Subject)</span>
        </button>

        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-600/30 to-purple-600/30 border border-indigo-400/40 text-xs sm:text-sm font-bold text-white shadow-inner">
          <span className="text-lg">{avatar}</span>
          <span>{studentName}</span>
          <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-400/40">
            Class {selectedClass} • {currentSubject?.name}
          </span>
        </div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-black uppercase tracking-wider mb-2">
          <Target size={15} />
          <span>Step 4 of 4 • Set Challenge Level</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white font-['Fredoka'] tracking-wide">
          कठिनाई का स्तर चुनें (Select Difficulty)
        </h2>
        <p className="text-xs sm:text-sm text-indigo-200 mt-1 font-medium">
          आपके चुने स्तर के अनुसार 3, 4 या 5 विकल्प सामने आएंगे!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {levels.map(lvl => {
          const isSelected = selectedDifficulty === lvl.id;
          return (
            <button
              key={lvl.id}
              onClick={() => {
                soundManager.playHeavyCorrect();
                onSelectDifficulty(lvl.id);
              }}
              className={`relative text-left p-6 rounded-3xl border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between group bg-gradient-to-b ${lvl.bgGradient} ${lvl.borderColor} shadow-xl ${
                isSelected ? 'border-white ring-4 ring-cyan-400/60 scale-103 shadow-2xl' : 'hover:scale-103'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl p-2.5 rounded-2xl bg-slate-900/80 border border-white/20 group-hover:scale-110 transition-transform shadow-inner">
                    {lvl.icon}
                  </span>
                  <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-slate-900/90 text-white border border-white/20">
                    {lvl.badge}
                  </span>
                </div>

                <h3 className={`text-2xl font-black font-['Fredoka'] mb-1 ${lvl.color}`}>{lvl.titleHindi}</h3>
                <p className="text-xs font-bold text-slate-300 mb-3 uppercase tracking-wider">{lvl.title}</p>

                <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-white/10 space-y-2 mb-4 shadow-inner">
                  <div className="flex items-center justify-between text-xs font-semibold text-white">
                    <span className="text-slate-400">विकल्प संख्या:</span>
                    <span className="text-amber-300 font-bold">{lvl.optionsCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-white">
                    <span className="text-slate-400">स्कोर दर:</span>
                    <span className="text-emerald-300 font-bold">{lvl.scoreBonus}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300">{lvl.tagline}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-bold text-white group-hover:text-cyan-300 transition flex items-center gap-1">
                  <span>यह स्तर चुनें</span>
                  <ChevronRight size={14} />
                </span>
                {isSelected && <CheckCircle2 className="text-cyan-400" size={20} />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
