import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Zap } from 'lucide-react';
import { Question } from '../../types';
import { soundManager } from '../../services/soundManager';
import { voiceNarrator } from '../../services/voiceNarrator';
import { QuestionVoiceBanner } from '../QuestionVoiceBanner';

interface BubbleShooterGameProps {
  questions: Question[];
  subject: string;
  difficulty: string;
  classLevel: number;
  studentName: string;
  onFinishGame: (score: number, correct: number, wrong: number) => void;
  onExit: () => void;
}

interface BubbleItem {
  id: number;
  text: string;
  isCorrect: boolean;
  colorGrad: string;
  borderCol: string;
  x: number;
  y: number;
  popped: boolean;
}

export const BubbleShooterGame: React.FC<BubbleShooterGameProps> = ({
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
  const [angle, setAngle] = useState(0);
  const [isFiring, setIsFiring] = useState(false);
  const [bullet, setBullet] = useState<{ x: number; y: number; active: boolean } | null>(null);
  const arenaRef = useRef<HTMLDivElement>(null);

  const currentQ = questions[currentIdx] || questions[0];
  const [bubbles, setBubbles] = useState<BubbleItem[]>([]);

  const colorPalettes = [
    { bg: 'from-blue-600 via-indigo-600 to-blue-800', border: 'border-blue-300' },
    { bg: 'from-pink-500 via-rose-600 to-purple-700', border: 'border-pink-300' },
    { bg: 'from-emerald-500 via-teal-600 to-emerald-800', border: 'border-emerald-300' },
    { bg: 'from-amber-400 via-orange-500 to-amber-700', border: 'border-amber-200' },
    { bg: 'from-purple-500 via-violet-600 to-indigo-800', border: 'border-purple-300' }
  ];

  useEffect(() => {
    if (!currentQ) return;
    const opts = currentQ.options;
    const total = opts.length;
    const items = opts.map((opt, idx) => {
      const pal = colorPalettes[idx % colorPalettes.length];
      const posX = total === 1 ? 50 : 12 + (idx / (total - 1)) * 76;
      const posY = 12 + (idx % 2 === 0 ? 0 : 20);
      return {
        id: idx,
        text: opt,
        isCorrect: opt.trim() === currentQ.correctAnswer.trim(),
        colorGrad: pal.bg,
        borderCol: pal.border,
        x: posX,
        y: posY,
        popped: false
      };
    });
    setBubbles(items);
    setIsFiring(false);
    setBullet(null);
  }, [currentIdx, currentQ]);

  const handlePointerAim = (clientX: number, clientY: number) => {
    if (isFiring || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const relX = clientX - rect.left;
    const relY = clientY - rect.top;
    const originX = rect.width / 2;
    const originY = rect.height - 75;
    const deltaX = relX - originX;
    const deltaY = originY - relY;
    const deg = (Math.atan2(deltaX, deltaY) * 180) / Math.PI;
    setAngle(Math.max(-55, Math.min(55, deg)));
  };

  const handleShoot = (targetIdx: number) => {
    if (isFiring) return;
    const target = bubbles[targetIdx];
    if (!target || target.popped) return;

    soundManager.playBubbleShoot();
    setIsFiring(true);
    const targetDeg = (target.x - 50) * 1.05;
    setAngle(targetDeg);
    setBullet({ x: 50, y: 86, active: true });

    setTimeout(() => {
      setBullet({ x: target.x, y: 15, active: false });
      const isRight = target.isCorrect;
      if (isRight) {
        soundManager.playHeavyBubblePop();
        soundManager.playHeavyCorrect();
        const pts = difficulty === 'difficult' ? 20 : difficulty === 'medium' ? 15 : 10;
        setScore(s => s + pts);
        setCorrectCount(c => c + 1);
        setBubbles(prev => prev.map((b, i) => (i === targetIdx ? { ...b, popped: true } : b)));
      } else {
        soundManager.playWrong();
        setWrongCount(w => w + 1);
      }

      setTimeout(() => {
        handleNextQuestion(isRight);
      }, 350);
    }, 320);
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

  const trajectoryDots = Array.from({ length: 8 }, (_, idx) => {
    const dist = ((idx + 1) / 9) * 180;
    const rad = (angle * Math.PI) / 180;
    const dx = Math.sin(rad) * dist;
    const dy = -Math.cos(rad) * dist;
    const size = Math.max(4, 8 - idx * 0.4);
    return {
      id: idx,
      x: dx,
      y: dy,
      size,
      opacity: 0.95 - idx * 0.08
    };
  });

  return (
    <div className="h-[calc(100dvh-60px)] max-h-[100dvh] flex flex-col justify-between p-2 sm:p-3 overflow-hidden select-none bg-gradient-to-b from-indigo-950 via-slate-900 to-blue-950">
      <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-indigo-900/40 border border-indigo-400/30 backdrop-blur-md shadow-lg shrink-0">
        <button
          onClick={() => {
            soundManager.playClick();
            voiceNarrator.stop();
            onExit();
          }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Menu</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-indigo-200 uppercase tracking-wider">Question:</span>
          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-xs font-black">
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
        themeGradient="from-blue-900/90 via-indigo-900/95 to-purple-900/90 border-cyan-400/50"
        badgeColor="bg-cyan-400/20 text-cyan-200"
      />

      <div
        ref={arenaRef}
        onMouseMove={e => handlePointerAim(e.clientX, e.clientY)}
        onTouchMove={e => {
          if (e.touches[0]) handlePointerAim(e.touches[0].clientX, e.touches[0].clientY);
        }}
        className="relative flex-1 rounded-3xl border-2 border-indigo-400/40 bg-gradient-to-b from-[#818cf8]/25 via-[#6366f1]/20 to-[#3b82f6]/30 overflow-hidden flex flex-col justify-between p-3 shadow-2xl"
      >
        <div className="absolute inset-0 bg-[radial-gradient(#c7d2fe_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-25 pointer-events-none" />

        <div className="relative w-full h-32 sm:h-36 z-20">
          {bubbles.map((b, idx) => (
            <button
              key={b.id}
              onClick={() => handleShoot(idx)}
              disabled={isFiring || b.popped}
              style={{
                left: `${b.x}%`,
                top: `${b.y}px`,
                transform: `translateX(-50%) scale(${b.popped ? 0 : 1})`,
                transition: 'transform 0.25s cubic-bezier(0.18, 0.89, 0.32, 1.28)'
              }}
              className={`absolute cursor-pointer flex flex-col items-center justify-center p-1.5 rounded-full border-2 shadow-2xl active:scale-95 group select-none ${
                b.popped
                  ? 'opacity-0 pointer-events-none'
                  : `w-18 h-18 sm:w-22 sm:h-22 bg-gradient-to-br ${b.colorGrad} ${b.borderCol} hover:scale-105 hover:shadow-cyan-400/60`
              }`}
            >
              <div className="absolute top-1.5 left-2 w-4 h-2 bg-white/60 rounded-full blur-[0.5px] -rotate-30" />
              <span className="text-[9px] font-black uppercase text-white/80 group-hover:text-amber-200">
                #{idx + 1}
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-white text-center leading-tight drop-shadow px-1 break-words line-clamp-2">
                {b.text}
              </span>
            </button>
          ))}
        </div>

        {bullet && bullet.active && (
          <div
            style={{
              left: `${bullet.x}%`,
              top: `${bullet.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            className="absolute z-25 w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-300 via-blue-500 to-indigo-600 border-2 border-white shadow-xl shadow-cyan-400 animate-ping transition-all duration-300"
          />
        )}

        <div className="relative flex flex-col items-center justify-end z-20 pb-2">
          <div className="relative w-16 h-16 flex items-center justify-center">
            {!isFiring && (
              <div className="absolute bottom-8 pointer-events-none">
                {trajectoryDots.map(dot => (
                  <div
                    key={dot.id}
                    style={{
                      transform: `translate(${dot.x}px, ${dot.y}px)`,
                      width: `${dot.size}px`,
                      height: `${dot.size}px`,
                      opacity: dot.opacity
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-300 border border-white/80 shadow-[0_0_8px_rgba(56,189,248,0.9)] animate-pulse"
                  />
                ))}
              </div>
            )}

            <div
              style={{ transform: `rotate(${angle}deg)`, transformOrigin: '50% 90%' }}
              className="absolute bottom-5 w-1 h-14 bg-gradient-to-t from-transparent via-cyan-400 to-white/90 rounded-full opacity-60 transition-transform duration-75 pointer-events-none"
            />

            <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-400 border-3 border-white/90 shadow-2xl shadow-blue-500/80 flex items-center justify-center active:scale-90 transition-transform">
              <div className="absolute top-2 left-2.5 w-4 h-2.5 bg-white/70 rounded-full blur-[0.5px] -rotate-30" />
              <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
            </div>
          </div>

          <div className="flex gap-1.5 mt-2 overflow-x-auto max-w-full pb-0.5 scrollbar-none">
            {bubbles.map((b, idx) => (
              <button
                key={idx}
                onClick={() => handleShoot(idx)}
                disabled={isFiring || b.popped}
                className="px-3 py-1 text-[11px] font-bold rounded-xl bg-indigo-700/60 hover:bg-indigo-600 text-white border border-indigo-400/50 shadow-md active:scale-95 transition whitespace-nowrap cursor-pointer"
              >
                Shoot #{idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
