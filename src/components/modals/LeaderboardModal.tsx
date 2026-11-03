import React, { useState } from 'react';
import { Trophy, X } from 'lucide-react';
import { games } from '../../data/subjectsAndGames';
import { soundManager } from '../../services/soundManager';
import { GameScore } from '../../types';

interface LeaderboardModalProps {
  scores: GameScore[];
  onClose: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({ scores, onClose }) => {
  const [filterGame, setFilterGame] = useState('all');

  const filtered = (
    filterGame === 'all'
      ? [...scores].sort((a, b) => b.score - a.score)
      : scores.filter(s => s.gameId === filterGame).sort((a, b) => b.score - a.score)
  ).slice(0, 10);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-xl bg-slate-900 border-2 border-amber-500/40 rounded-3xl p-6 shadow-2xl relative">
        <button
          onClick={() => {
            soundManager.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-2xl shadow-inner">
            <Trophy className="text-amber-400" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white font-['Fredoka']">
              लीडरबोर्ड व हाई-स्कोर (Leaderboard)
            </h3>
            <p className="text-xs text-purple-200">
              सर्वश्रेष्ठ अंक प्राप्त करने वाले छात्र! 🌟
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4 scrollbar-none">
          <button
            onClick={() => {
              soundManager.playClick();
              setFilterGame('all');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
              filterGame === 'all'
                ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All Games
          </button>
          {games.map(g => (
            <button
              key={g.id}
              onClick={() => {
                soundManager.playClick();
                setFilterGame(g.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                filterGame === g.id
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>{g.icon}</span>
              <span>{g.title.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              अभी कोई स्कोर दर्ज नहीं हुआ है। खेलें और पहला स्थान पाएं! 🎮
            </div>
          ) : (
            filtered.map((s, idx) => {
              const gameObj = games.find(g => g.id === s.gameId);
              const rank = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
              return (
                <div
                  key={s.id}
                  className={`p-3 rounded-2xl flex items-center justify-between transition ${
                    idx === 0
                      ? 'bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-slate-800 border border-amber-400/40'
                      : 'bg-slate-800/80 border border-slate-700/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl font-bold w-7 text-center">{rank}</span>
                    <span className="text-2xl">{s.avatar}</span>
                    <div>
                      <p className="text-sm font-bold text-white flex items-center gap-1.5">
                        <span>{s.studentName}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/30 text-purple-200">
                          Class {s.classLevel}
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-400 flex items-center gap-1">
                        <span>
                          {gameObj?.icon} {gameObj?.title}
                        </span>
                        <span>•</span>
                        <span className="capitalize">{s.subject}</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-lg font-black text-amber-300 font-['Fredoka']">
                      {s.score} pts
                    </span>
                    <p className="text-[10px] text-emerald-400 font-semibold">
                      {s.correctCount}/{s.totalQuestions} Correct
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
