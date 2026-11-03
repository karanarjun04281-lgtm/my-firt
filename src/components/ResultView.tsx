import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, BookOpen, Grid3X3, RotateCcw, Trophy, Zap } from 'lucide-react';
import { BottleSVG, CarSVG, BasketballSVG } from './SVGs';
import { AdBanner160x300 } from './AdBanner160x300';
import { games, subjects } from '../data/subjectsAndGames';
import { soundManager } from '../services/soundManager';
import { GameScore, StudentProfile } from '../types';

interface ResultViewProps {
  student: StudentProfile;
  recentScore: GameScore;
  allScores: GameScore[];
  onPlayAgain: () => void;
  onChooseAnotherGame: () => void;
  onChangeSubject: () => void;
  onOpenReportCard: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  student,
  recentScore,
  allScores,
  onPlayAgain,
  onChooseAnotherGame,
  onChangeSubject,
  onOpenReportCard
}) => {
  const currentGame = games.find(g => g.id === recentScore.gameId);
  const currentSubject = subjects.find(s => s.id === recentScore.subject);

  const getBestScore = (gameId: string) => {
    const list = allScores.filter(s => s.gameId === gameId);
    return list.length ? Math.max(...list.map(s => s.score)) : 0;
  };

  const bubbleBest = getBestScore('bubble_shooter');
  const bottleBest = getBestScore('bottle_shooter');
  const carBest = getBestScore('car_racing');
  const bballBest = getBestScore('basketball');
  const totalCombined = bubbleBest + bottleBest + carBest + bballBest;

  const totalQuestions = recentScore.totalQuestions || 20;
  const accuracy = totalQuestions > 0 ? Math.round((recentScore.correctCount / totalQuestions) * 100) : 0;

  useEffect(() => {
    soundManager.playFanfare();
    confetti({ particleCount: 80, spread: 100, origin: { y: 0.35 } });
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 shadow-2xl overflow-hidden mb-8 text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-18 h-18 rounded-3xl bg-amber-500/10 border border-amber-400/40 flex items-center justify-center shadow-xl shadow-amber-500/10 mb-3 animate-bounce">
            <Trophy size={40} className="text-amber-400" />
          </div>

          <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 mb-2">
            ROUND COMPLETED • 20 QUESTIONS
          </span>

          <h2 className="text-3xl sm:text-4xl font-black text-white font-['Fredoka']">
            शानदार प्रदर्शन, {student.name}!
          </h2>
          <p className="text-xs sm:text-sm text-indigo-200 mt-1 font-medium">
            आपने {currentGame?.title} ({currentSubject?.nameHindi}) का राउंड सफलतापूर्वक पूरा किया!
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl mt-6">
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Final Score</span>
              <p className="text-2xl font-black text-amber-400 font-['Fredoka'] mt-0.5">
                {recentScore.score}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Accuracy</span>
              <p className="text-2xl font-black text-emerald-400 font-['Fredoka'] mt-0.5">
                {accuracy}%
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Correct</span>
              <p className="text-2xl font-black text-cyan-400 font-['Fredoka'] mt-0.5">
                {recentScore.correctCount} / {totalQuestions}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Missed</span>
              <p className="text-2xl font-black text-rose-400 font-['Fredoka'] mt-0.5">
                {recentScore.wrongCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl mb-8">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white font-['Fredoka'] flex items-center gap-2">
              <Award className="text-amber-400" />
              <span>विद्यार्थी प्रोग्रेस रिपोर्ट (Grand Scorecard)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              सभी चारों गेम्स का संचित स्कोर और क्लास रिकॉर्ड
            </p>
          </div>

          <button
            onClick={() => {
              soundManager.playClick();
              onOpenReportCard();
            }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/40 text-xs font-bold transition cursor-pointer"
          >
            <span>प्रमाण-पत्र (Certificate)</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 mb-6 text-sm">
          <div>
            <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Student Name:</span>
            <p className="font-extrabold text-white text-base mt-0.5">{student.name}</p>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Class:</span>
            <p className="font-extrabold text-cyan-400 text-base mt-0.5">कक्षा {student.selectedClass}</p>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Subject:</span>
            <p className="font-extrabold text-emerald-400 text-base mt-0.5">{currentSubject?.name}</p>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Difficulty:</span>
            <p className="font-extrabold text-amber-400 text-base mt-0.5 uppercase">{recentScore.difficulty}</p>
          </div>
        </div>

        <h4 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-3">
          4 Arenas Score Breakdown:
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-pink-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 border border-pink-300" />
              <div>
                <span className="text-xs font-bold text-pink-300">Bubble Shooter</span>
                <p className="text-lg font-black text-white font-['Fredoka']">{bubbleBest} pts</p>
              </div>
            </div>
            {recentScore.gameId === 'bubble_shooter' && (
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20">
                Latest
              </span>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-amber-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BottleSVG colorScheme="amber" className="w-5 h-8" />
              <div>
                <span className="text-xs font-bold text-amber-300">Bottle Shooter</span>
                <p className="text-lg font-black text-white font-['Fredoka']">{bottleBest} pts</p>
              </div>
            </div>
            {recentScore.gameId === 'bottle_shooter' && (
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Latest
              </span>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-emerald-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CarSVG color="emerald" className="w-5 h-8" />
              <div>
                <span className="text-xs font-bold text-emerald-300">Car Racing</span>
                <p className="text-lg font-black text-white font-['Fredoka']">{carBest} pts</p>
              </div>
            </div>
            {recentScore.gameId === 'car_racing' && (
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Latest
              </span>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-orange-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BasketballSVG className="w-7 h-7" />
              <div>
                <span className="text-xs font-bold text-orange-300">Basketball</span>
                <p className="text-lg font-black text-white font-['Fredoka']">{bballBest} pts</p>
              </div>
            </div>
            {recentScore.gameId === 'basketball' && (
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                Latest
              </span>
            )}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-amber-400/30 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Zap className="text-amber-400" />
            <span className="text-sm font-bold text-white">कुल संचित स्कोर (All Arenas Combined):</span>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-amber-300 font-['Fredoka']">
            {totalCombined} Points
          </span>
        </div>
      </div>

      {/* Sponsored Ad Banner (160x300) */}
      <div className="flex justify-center my-6">
        <AdBanner160x300 />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => {
            soundManager.playClick();
            onPlayAgain();
          }}
          className="py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:brightness-110 text-white font-extrabold text-sm shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer font-['Fredoka']"
        >
          <RotateCcw size={16} />
          <span>PLAY AGAIN (नया 20-सवाल राउंड)</span>
        </button>

        <button
          onClick={() => {
            soundManager.playClick();
            onChooseAnotherGame();
          }}
          className="py-4 px-6 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-extrabold text-sm flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer font-['Fredoka']"
        >
          <Grid3X3 size={16} />
          <span>OTHER ARENAS (दूसरा खेल)</span>
        </button>

        <button
          onClick={() => {
            soundManager.playClick();
            onChangeSubject();
          }}
          className="py-4 px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 font-extrabold text-sm flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer font-['Fredoka']"
        >
          <BookOpen size={16} />
          <span>CHANGE SUBJECT / CLASS</span>
        </button>
      </div>
    </div>
  );
};
