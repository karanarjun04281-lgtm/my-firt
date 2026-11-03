import React from 'react';
import { Printer, Sparkles, X, Zap } from 'lucide-react';
import { soundManager } from '../../services/soundManager';
import { GameScore, StudentProfile } from '../../types';

interface ReportCardModalProps {
  student: StudentProfile;
  recentScore: GameScore;
  allScores: GameScore[];
  onClose: () => void;
}

export const ReportCardModal: React.FC<ReportCardModalProps> = ({
  student,
  recentScore,
  allScores,
  onClose
}) => {
  const accuracy = Math.round((recentScore.correctCount / recentScore.totalQuestions) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-2xl bg-slate-900 border-2 border-purple-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={() => {
            soundManager.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
        >
          <X size={18} />
        </button>

        <div
          id="printable-certificate"
          className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-purple-950/60 via-slate-900 to-amber-950/40 border-4 border-amber-400/80 text-center relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl opacity-5 pointer-events-none">
            🎓
          </div>

          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-widest mb-3">
            <Zap size={14} />
            <span>CERTIFICATE OF ACHIEVEMENT</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white font-['Fredoka'] mb-1">
            विद्यार्थी खेल एवं ज्ञान प्रमाण-पत्र
          </h2>
          <p className="text-xs sm:text-sm text-purple-200 mb-6 font-medium">
            Student Learning &amp; Gaming Zone • Official Report
          </p>

          <p className="text-xs sm:text-sm text-slate-300">This certificate is proudly awarded to</p>

          <div className="my-3 py-2 border-b-2 border-dashed border-amber-400/40 inline-block px-8">
            <h3 className="text-3xl sm:text-4xl font-black text-amber-300 font-['Fredoka'] flex items-center justify-center gap-2">
              <span>{student.avatar}</span>
              <span>{student.name}</span>
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-purple-200 max-w-md mx-auto mb-6">
            of <span className="text-white font-bold">Class {student.selectedClass}</span> for successfully completing educational game challenges in{' '}
            <span className="text-white font-bold capitalize">{recentScore.subject}</span> with an outstanding score!
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto p-4 rounded-2xl bg-black/40 border border-white/10 mb-6 text-center">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">Score</span>
              <p className="text-xl font-black text-amber-300 font-['Fredoka']">
                {recentScore.score} Pts
              </p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">Accuracy</span>
              <p className="text-xl font-black text-emerald-400 font-['Fredoka']">
                {accuracy}%
              </p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">Total Games</span>
              <p className="text-xl font-black text-purple-300 font-['Fredoka']">
                {allScores.length}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-4 border-t border-white/10">
            <span>Date: {new Date().toLocaleDateString()}</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <Sparkles size={13} /> Certified Gamer &amp; Scholar
            </span>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => {
              soundManager.playClick();
              window.print();
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20 transition active:scale-95 cursor-pointer font-['Fredoka']"
          >
            <Printer size={16} />
            <span>प्रिंट या सेव करें (Print / Save PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
