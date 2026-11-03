import React, { useState, useEffect } from 'react';
import { ArrowLeft, Zap } from 'lucide-react';
import { Question } from '../../types';
import { BasketballSVG } from '../SVGs';
import { soundManager } from '../../services/soundManager';
import { voiceNarrator } from '../../services/voiceNarrator';
import { QuestionVoiceBanner } from '../QuestionVoiceBanner';

interface BasketballGameProps {
  questions: Question[];
  subject: string;
  difficulty: string;
  classLevel: number;
  studentName: string;
  onFinishGame: (score: number, correct: number, wrong: number) => void;
  onExit: () => void;
}

interface BallOption {
  id: number;
  text: string;
  isCorrect: boolean;
}

export const BasketballGame: React.FC<BasketballGameProps> = ({
  questions,
  subject,
  difficulty,
  onFinishGame,
  onExit
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [isShooting, setIsShooting] = useState(false);
  const [ballPos, setBallPos] = useState({ x: 50, y: 80, inFlight: false });
  const [netSwish, setNetSwish] = useState(false);

  const currentQ = questions[currentIdx] || questions[0];
  const [ballOptions, setBallOptions] = useState<BallOption[]>([]);

  useEffect(() => {
    if (!currentQ) return;
    const opts = currentQ.options.slice(0, 4);
    while (opts.length < 4) {
      opts.push(`Option ${opts.length + 1}`);
    }
    const items = opts.map((opt, idx) => ({
      id: idx,
      text: opt,
      isCorrect: opt.trim() === currentQ.correctAnswer.trim()
    }));
    setBallOptions(items);
    setIsShooting(false);
    setNetSwish(false);
    setBallPos({ x: 50, y: 80, inFlight: false });
  }, [currentIdx, currentQ]);

  const handleShootBall = (idx: number) => {
    if (isShooting) return;
    const chosen = ballOptions[idx];
    if (!chosen) return;

    setIsShooting(true);
    setBallPos({ x: 50, y: 20, inFlight: true });

    setTimeout(() => {
      const isRight = chosen.isCorrect;
      if (isRight) {
        soundManager.playBasketballSwish();
        soundManager.playHeavyCorrect();
        setNetSwish(true);
        const pts = difficulty === 'difficult' ? 20 : difficulty === 'medium' ? 15 : 10;
        setScore(s => s + pts);
        setCorrectCount(c => c + 1);
      } else {
        soundManager.playWrong();
        setWrongCount(w => w + 1);
        setBallPos({ x: 72, y: 45, inFlight: true });
      }

      setTimeout(() => {
        handleNextQuestion(isRight);
      }, 350);
    }, 400);
  };

  const handleNextQuestion = (lastWasCorrect: boolean) => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(i => i + 1);
    } else {
      voiceNarrator.stop();
      soundManager.playFanfare();
      const bonus = lastWasCorrect ? (difficulty === 'difficult' ? 20 : 15) : 0;
      onFinishGame(score + bonus, correctCount + (lastWasCorrect ? 1 : 0), wrongCount + (lastWasCorrect ? 0 : 1));
    }
  };

  return (
    <div className="h-[calc(100dvh-60px)] max-h-[100dvh] flex flex-col justify-between p-2 sm:p-3 overflow-hidden select-none bg-gradient-to-b from-orange-950 via-slate-900 to-amber-950">
      <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-orange-950/60 border border-orange-500/40 backdrop-blur-md shadow-lg shrink-0">
        <button
          onClick={() => {
            soundManager.playClick();
            voiceNarrator.stop();
            onExit();
          }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-orange-200 border border-slate-700 transition cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Menu</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-orange-200 uppercase tracking-wider">Question:</span>
          <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-400/40 text-xs font-black">
            {currentIdx + 1} / {questions.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black">
          <Zap size={13} className="text-amber-400" />
          <span>{score} PTS</span>
        </div>
      </div>

      <QuestionVoiceBanner
        question={currentQ}
        questionIndex={currentIdx}
        totalQuestions={questions.length}
        subject={subject}
        themeGradient="from-orange-950/90 via-amber-900/95 to-red-950/90 border-orange-400/50"
        badgeColor="bg-orange-400/20 text-orange-200"
      />

      <div className="relative flex-1 rounded-3xl border-2 border-orange-500/40 bg-gradient-to-b from-[#7c2d12]/30 via-[#c2410c]/20 to-[#451a03] overflow-hidden flex flex-col justify-between p-3 shadow-2xl">
        <div className="absolute inset-x-8 top-12 bottom-12 border-2 border-dashed border-orange-400/20 rounded-2xl pointer-events-none" />

        <div className="relative w-full h-32 flex flex-col items-center justify-center z-15 mt-1">
          <div className="relative w-36 h-24 rounded-xl bg-slate-900/80 backdrop-blur-md border-2 border-slate-300 shadow-2xl flex flex-col items-center justify-center">
            <div className="w-14 h-10 border-2 border-orange-500/90 rounded-sm" />
            <div className="absolute -bottom-2 flex flex-col items-center">
              <div className="w-14 h-3 rounded-full border-4 border-orange-600 bg-orange-700/60 shadow-lg" />
              <div
                className={`w-10 h-12 border-x border-b border-dashed border-white/90 rounded-b-xl bg-gradient-to-b from-white/20 to-transparent transition-transform duration-300 ${
                  netSwish ? 'scale-y-125 scale-x-90 animate-pulse' : ''
                }`}
              />
            </div>
          </div>
        </div>

        {ballPos.inFlight && (
          <div
            style={{
              left: `${ballPos.x}%`,
              top: `${ballPos.y}%`,
              transform: 'translate(-50%, -50%)',
              transition: 'all 0.38s cubic-bezier(0.18, 0.89, 0.32, 1.28)'
            }}
            className="absolute z-25 pointer-events-none"
          >
            <BasketballSVG className="w-9 h-9 animate-spin" />
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 z-20 my-2">
          {ballOptions.map((ball, idx) => (
            <button
              key={ball.id}
              onClick={() => handleShootBall(idx)}
              disabled={isShooting}
              className="p-2 sm:p-2.5 rounded-2xl bg-slate-900/95 border border-orange-500/40 hover:border-orange-400 flex flex-col items-center text-center group cursor-pointer transition active:scale-95 shadow-xl hover:scale-102"
            >
              <BasketballSVG className="w-8 h-8 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-[9px] font-black uppercase text-orange-300">
                Ball #{idx + 1}
              </span>
              <p className="text-[11px] sm:text-xs font-bold text-white leading-tight break-words line-clamp-2 mt-0.5">
                {ball.text}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
