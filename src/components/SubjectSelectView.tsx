import React from 'react';
import { ArrowLeft, BookOpen, ChevronRight, Zap } from 'lucide-react';
import { subjects } from '../data/subjectsAndGames';
import { soundManager } from '../services/soundManager';

interface SubjectSelectViewProps {
  selectedClass: number;
  studentName: string;
  avatar: string;
  selectedSubject: string;
  onSelectSubject: (subjectId: string) => void;
  onBack: () => void;
}

export const SubjectSelectView: React.FC<SubjectSelectViewProps> = ({
  selectedClass,
  studentName,
  avatar,
  selectedSubject,
  onSelectSubject,
  onBack
}) => {
  const stylesMap: Record<string, { bg: string; border: string; glow: string; textCol: string }> = {
    mathematics: {
      bg: 'from-blue-900/70 via-indigo-900/60 to-slate-900',
      border: 'border-blue-400/50 hover:border-blue-300',
      glow: 'hover:shadow-blue-500/30',
      textCol: 'text-blue-300'
    },
    science: {
      bg: 'from-emerald-900/70 via-teal-900/60 to-slate-900',
      border: 'border-emerald-400/50 hover:border-emerald-300',
      glow: 'hover:shadow-emerald-500/30',
      textCol: 'text-emerald-300'
    },
    english: {
      bg: 'from-amber-900/70 via-orange-900/60 to-slate-900',
      border: 'border-amber-400/50 hover:border-amber-300',
      glow: 'hover:shadow-amber-500/30',
      textCol: 'text-amber-300'
    },
    hindi: {
      bg: 'from-rose-900/70 via-red-900/60 to-slate-900',
      border: 'border-rose-400/50 hover:border-rose-300',
      glow: 'hover:shadow-rose-500/30',
      textCol: 'text-rose-300'
    },
    social_studies: {
      bg: 'from-purple-900/70 via-fuchsia-900/60 to-slate-900',
      border: 'border-purple-400/50 hover:border-purple-300',
      glow: 'hover:shadow-purple-500/30',
      textCol: 'text-purple-300'
    },
    computer: {
      bg: 'from-cyan-900/70 via-blue-900/60 to-slate-900',
      border: 'border-cyan-400/50 hover:border-cyan-300',
      glow: 'hover:shadow-cyan-500/30',
      textCol: 'text-cyan-300'
    }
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
          <span>कक्षा बदलें (Change Class)</span>
        </button>

        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-600/30 to-purple-600/30 border border-indigo-400/40 text-xs sm:text-sm font-bold text-white shadow-inner">
          <span className="text-lg">{avatar}</span>
          <span>{studentName}</span>
          <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-400/40">
            कक्षा {selectedClass}
          </span>
        </div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-wider mb-2">
          <BookOpen size={15} />
          <span>Step 3 of 4 • Choose Your Discipline</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white font-['Fredoka'] tracking-wide">
          अपना पसंदीदा विषय चुनें (Select Subject)
        </h2>
        <p className="text-xs sm:text-sm text-indigo-200 mt-1 font-medium">
          आप किस विषय का गेम खेलना चाहते हैं? 20 सवाल इस विषय से पूछे जाएंगे!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {subjects.map(sub => {
          const isSelected = selectedSubject === sub.id;
          const st = stylesMap[sub.id] || stylesMap.mathematics;
          return (
            <button
              key={sub.id}
              onClick={() => {
                soundManager.playHeavyCorrect();
                onSelectSubject(sub.id);
              }}
              className={`relative text-left p-6 rounded-3xl border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between group overflow-hidden bg-gradient-to-br ${st.bg} ${st.border} ${st.glow} shadow-xl ${
                isSelected ? 'border-white ring-4 ring-cyan-400/60 scale-102 shadow-2xl' : 'hover:scale-102'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900/90 border border-white/20 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform">
                    {sub.icon}
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900/80 text-white border border-white/20 flex items-center gap-1 group-hover:bg-cyan-500 group-hover:text-black transition">
                    <span>चुनें</span>
                    <ChevronRight size={14} />
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white font-['Fredoka'] mb-0.5">{sub.name}</h3>
                <p className={`text-sm font-semibold mb-2 ${st.textCol}`}>{sub.nameHindi}</p>
                <p className="text-xs text-slate-300 line-clamp-2">{sub.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-slate-300">
                <span>Class {selectedClass} Curriculum</span>
                <span className="text-cyan-300 font-extrabold flex items-center gap-1">
                  <Zap size={11} /> 20 Questions
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
