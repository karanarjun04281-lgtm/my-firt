import React from 'react';
import { BookOpen, LogOut, X } from 'lucide-react';
import { soundManager } from '../../services/soundManager';
import { GameScore, StudentProfile } from '../../types';

interface ProfileModalProps {
  student: StudentProfile;
  scores: GameScore[];
  onClose: () => void;
  onLogout: () => void;
  onChangeClass: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  student,
  scores,
  onClose,
  onLogout,
  onChangeClass
}) => {
  const userScores = scores.filter(s => s.studentId === student.id || s.studentName === student.name);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border-2 border-purple-500/40 rounded-3xl p-6 shadow-2xl relative">
        <button
          onClick={() => {
            soundManager.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-20 h-20 rounded-3xl bg-purple-600/30 border-2 border-purple-400 flex items-center justify-center text-4xl shadow-xl shadow-purple-600/30 mb-3">
            {student.avatar}
          </div>
          <h3 className="text-2xl font-black text-white font-['Fredoka']">{student.name}</h3>
          <p className="text-xs font-semibold text-purple-300 mt-0.5">
            Class {student.selectedClass} Student • Gamer
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Total Points</span>
            <p className="text-xl font-black text-amber-300 font-['Fredoka'] mt-0.5">
              {student.totalPoints} pts
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Games Played</span>
            <p className="text-xl font-black text-emerald-300 font-['Fredoka'] mt-0.5">
              {userScores.length}
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
              onChangeClass();
            }}
            className="w-full py-3 px-4 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 border border-purple-500/40 text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <BookOpen size={16} />
            <span>कक्षा बदलें (Change Class)</span>
          </button>

          <button
            onClick={() => {
              soundManager.playClick();
              onLogout();
            }}
            className="w-full py-3 px-4 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <LogOut size={16} />
            <span>लॉगआउट / नया छात्र (Switch User)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
