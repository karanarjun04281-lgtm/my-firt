import React, { useState } from 'react';
import { Home, Trophy, Volume2, VolumeX, Zap } from 'lucide-react';
import { Logo } from './Logo';
import { soundManager } from '../services/soundManager';
import { voiceNarrator } from '../services/voiceNarrator';
import { StudentProfile } from '../types';

interface HeaderProps {
  student: StudentProfile | null;
  currentStep: string;
  onNavigateHome: () => void;
  onOpenLeaderboard: () => void;
  onOpenProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  student,
  currentStep,
  onNavigateHome,
  onOpenLeaderboard,
  onOpenProfile
}) => {
  const [isMuted, setIsMuted] = useState(soundManager.getMuted());

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 shadow-xl px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div
          onClick={() => {
            soundManager.playClick();
            onNavigateHome();
          }}
          className="cursor-pointer"
        >
          <Logo size="md" />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {student && (
            <div
              onClick={() => {
                soundManager.playClick();
                onOpenProfile();
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700/80 transition cursor-pointer shadow-inner"
              title="View student profile & stats"
            >
              <div className="w-6 h-6 rounded-full bg-indigo-600/30 border border-indigo-400/40 flex items-center justify-center text-xs font-black text-cyan-300">
                {student.name.charAt(0).toUpperCase()}
              </div>
              <div className="text-left hidden md:block">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span>{student.name}</span>
                  <span className="text-[10px] px-1.5 py-0.2 bg-indigo-500/20 text-indigo-300 rounded font-semibold border border-indigo-500/30">
                    Class {student.selectedClass}
                  </span>
                </div>
                <div className="text-[10px] text-amber-400 font-semibold flex items-center gap-1">
                  <Zap size={10} />
                  <span>{student.totalPoints} pts</span>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => {
              soundManager.playClick();
              onOpenLeaderboard();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold transition shadow-sm active:scale-95 cursor-pointer"
            title="High Scores & Leaderboard"
          >
            <Trophy size={15} className="text-amber-400" />
            <span className="hidden sm:inline">Leaderboard</span>
          </button>

          <button
            onClick={() => {
              const muted = soundManager.toggleMute();
              setIsMuted(muted);
              if (muted) {
                voiceNarrator.stop();
              } else {
                soundManager.playClick();
              }
            }}
            className={`p-2 rounded-xl border text-xs font-bold transition active:scale-95 cursor-pointer ${
              isMuted
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-300 hover:bg-rose-500/20'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'
            }`}
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>

          {currentStep !== 'login' && (
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigateHome();
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-200 border border-indigo-500/30 text-xs font-bold transition active:scale-95 cursor-pointer"
              title="Return to Menu"
            >
              <Home size={15} />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
