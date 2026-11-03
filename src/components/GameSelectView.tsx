import React from 'react';
import { ArrowLeft, HelpCircle, Play, Trophy, Zap } from 'lucide-react';
import { BottleSVG, CarSVG, BasketballSVG } from './SVGs';
import { AdBanner160x300 } from './AdBanner160x300';
import { games, subjects } from '../data/subjectsAndGames';
import { soundManager } from '../services/soundManager';
import { GameScore } from '../types';

interface GameSelectViewProps {
  selectedClass: number;
  selectedSubject: string;
  selectedDifficulty: string;
  studentName: string;
  avatar: string;
  scores: GameScore[];
  onSelectGame: (gameId: string) => void;
  onBack: () => void;
}

export const GameSelectView: React.FC<GameSelectViewProps> = ({
  selectedClass,
  selectedSubject,
  selectedDifficulty,
  studentName,
  avatar,
  scores,
  onSelectGame,
  onBack
}) => {
  const currentSub = subjects.find(s => s.id === selectedSubject);

  const getBestScore = (gameId: string) => {
    const list = scores.filter(s => s.gameId === gameId);
    return list.length ? Math.max(...list.map(s => s.score)) : null;
  };

  const renderGameThumbnail = (gameId: string) => {
    if (gameId === 'bubble_shooter') {
      return (
        <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-pink-500/40 flex items-center justify-center relative overflow-hidden shadow-inner">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-500 via-purple-600 to-cyan-400 border border-white/60 shadow-lg animate-pulse" />
        </div>
      );
    }
    if (gameId === 'bottle_shooter') {
      return (
        <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-amber-500/40 flex items-center justify-center shadow-inner p-1">
          <BottleSVG colorScheme="amber" className="w-8 h-14" />
        </div>
      );
    }
    if (gameId === 'car_racing') {
      return (
        <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-emerald-500/40 flex items-center justify-center shadow-inner p-1">
          <CarSVG color="emerald" className="w-8 h-14" />
        </div>
      );
    }
    return (
      <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-orange-500/40 flex items-center justify-center shadow-inner p-2">
        <BasketballSVG className="w-10 h-10" />
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold transition active:scale-95 cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>कठिनाई बदलें (Change Level)</span>
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-bold text-white">
            <span>{avatar}</span>
            <span>{studentName}</span>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-bold text-blue-300">
            Class {selectedClass}
          </div>
          <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-300">
            {currentSub?.nameHindi}
          </div>
          <div className="px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold text-cyan-300 uppercase">
            {selectedDifficulty} (20 Questions)
          </div>
        </div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-black uppercase tracking-wider mb-2">
          <Zap size={13} />
          <span>Step 4: Select Game Mode • 20 Questions Challenge</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white font-['Fredoka'] tracking-wide">
          अपना खेल चुनें (Choose Your Arena)
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
          20 सवालों का सटीक उत्तर दें और अंत में अपना पूरा स्कोरकार्ड देखें!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {games.map((game, idx) => {
          const best = getBestScore(game.id);
          return (
            <div
              key={game.id}
              className="relative rounded-3xl p-6 border transition-all duration-300 flex flex-col justify-between overflow-hidden bg-slate-900/90 border-slate-800 hover:border-slate-700 hover:scale-[1.01] hover:shadow-2xl shadow-xl"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    {renderGameThumbnail(game.id)}
                    <div>
                      <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-slate-800 text-cyan-400 border border-slate-700 uppercase tracking-wider">
                        Arena #{idx + 1}
                      </span>
                      <h3 className="text-2xl font-black text-white font-['Fredoka'] mt-0.5">
                        {game.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-400">
                        {game.titleHindi}
                      </p>
                    </div>
                  </div>

                  {best === null ? (
                    <div className="text-[10px] font-bold text-slate-500 px-2 py-1 rounded-xl bg-slate-950 border border-slate-800">
                      20 Qs Round
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold shadow-sm">
                      <Trophy size={14} className="text-amber-400" />
                      <span>Best: {best} pts</span>
                    </div>
                  )}
                </div>

                <p className="text-sm font-bold text-slate-200 mb-2">{game.tagline}</p>
                <p className="text-xs text-slate-400 mb-4 line-clamp-2">{game.description}</p>

                <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 mb-4 space-y-1">
                  <div className="text-[9px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                    <HelpCircle size={11} />
                    <span>नियम (Rules):</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    {game.instructions[0]} {game.instructions[2]}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  soundManager.playClick();
                  onSelectGame(game.id);
                }}
                className={`w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r ${game.accentColor} hover:brightness-110 text-white font-black text-sm shadow-lg shadow-black/40 flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer font-['Fredoka']`}
              >
                <Play size={16} fill="currentColor" />
                <span>START 20-QUESTION ARENA (खेलें)</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Sponsored 160x300 Ad Banner */}
      <div className="flex justify-center mt-8">
        <AdBanner160x300 />
      </div>
    </div>
  );
};
