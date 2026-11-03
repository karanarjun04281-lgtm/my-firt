import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Target, Zap } from 'lucide-react';
import { Question } from '../../types';
import { BottleSVG, GunSVG } from '../SVGs';
import { soundManager } from '../../services/soundManager';
import { voiceNarrator } from '../../services/voiceNarrator';
import { QuestionVoiceBanner } from '../QuestionVoiceBanner';

interface BottleShooterGameProps {
  questions: Question[];
  subject: string;
  difficulty: string;
  classLevel: number;
  studentName: string;
  onFinishGame: (score: number, correct: number, wrong: number) => void;
  onExit: () => void;
}

interface BottleItem {
  id: number;
  text: string;
  isCorrect: boolean;
  colorScheme: string;
  isShattered: boolean;
  xPercent: number;
}

export const BottleShooterGame: React.FC<BottleShooterGameProps> = ({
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
  const [isFiring, setIsFiring] = useState(false);
  const [crosshairPos, setCrosshairPos] = useState({ x: 50, y: 22 });
  const [gunAngle, setGunAngle] = useState(0);
  const [muzzleFlash, setMuzzleFlash] = useState(false);
  const [laserBeam, setLaserBeam] = useState<{ startX: number; startY: number; endX: number; endY: number } | null>(null);
  const arenaRef = useRef<HTMLDivElement>(null);

  const currentQ = questions[currentIdx] || questions[0];
  const [bottles, setBottles] = useState<BottleItem[]>([]);
  const colorSchemes = ['emerald', 'amber', 'cyan', 'rose', 'purple'];

  useEffect(() => {
    if (!currentQ) return;
    const opts = currentQ.options;
    const total = opts.length;
    const items = opts.map((opt, idx) => {
      const scheme = colorSchemes[idx % colorSchemes.length];
      const posX = total === 1 ? 50 : 12 + (idx / (total - 1)) * 76;
      return {
        id: idx,
        text: opt,
        isCorrect: opt.trim() === currentQ.correctAnswer.trim(),
        colorScheme: scheme,
        isShattered: false,
        xPercent: posX
      };
    });
    setBottles(items);
    setIsFiring(false);
    setLaserBeam(null);
  }, [currentIdx, currentQ]);

  const handlePointerAim = (clientX: number, clientY: number) => {
    if (isFiring || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * 100;
    const relY = ((clientY - rect.top) / rect.height) * 100;
    setCrosshairPos({
      x: Math.max(8, Math.min(92, relX)),
      y: Math.max(10, Math.min(48, relY))
    });
    const deltaX = relX - 50;
    const deltaY = 88 - relY;
    const deg = (Math.atan2(deltaX, deltaY) * 180) / Math.PI;
    setGunAngle(Math.max(-48, Math.min(48, deg)));
  };

  const handleShoot = (targetIdx: number) => {
    if (isFiring) return;
    const target = bottles[targetIdx];
    if (!target || target.isShattered) return;

    setIsFiring(true);
    setCrosshairPos({ x: target.xPercent, y: 22 });
    const targetDeg = (target.xPercent - 50) * 0.95;
    setGunAngle(targetDeg);

    soundManager.playGunShot();
    setMuzzleFlash(true);
    setLaserBeam({ startX: 50, startY: 85, endX: target.xPercent, endY: 24 });

    setTimeout(() => {
      setMuzzleFlash(false);
    }, 90);

    setTimeout(() => {
      const isRight = target.isCorrect;
      if (isRight) {
        soundManager.playBottleBlastHeavy();
        soundManager.playHeavyCorrect();
        const pts = difficulty === 'difficult' ? 20 : difficulty === 'medium' ? 15 : 10;
        setScore(s => s + pts);
        setCorrectCount(c => c + 1);
        setBottles(prev => prev.map((b, i) => (i === targetIdx ? { ...b, isShattered: true } : b)));
      } else {
        soundManager.playWrong();
        setWrongCount(w => w + 1);
      }

      setTimeout(() => {
        handleNextQuestion(isRight);
      }, 350);
    }, 180);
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
    <div className="h-[calc(100dvh-60px)] max-h-[100dvh] flex flex-col justify-between p-2 sm:p-3 overflow-hidden select-none bg-gradient-to-b from-amber-950 via-stone-900 to-amber-950">
      <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-amber-950/60 border border-amber-500/40 backdrop-blur-md shadow-lg shrink-0">
        <button
          onClick={() => {
            soundManager.playClick();
            voiceNarrator.stop();
            onExit();
          }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-bold text-amber-200 border border-stone-700 transition cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Menu</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-amber-200 uppercase tracking-wider">Question:</span>
          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 text-xs font-black">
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
        themeGradient="from-red-950/90 via-amber-950/95 to-yellow-950/90 border-amber-400/50"
        badgeColor="bg-amber-400/20 text-amber-300"
      />

      <div
        ref={arenaRef}
        onMouseMove={e => handlePointerAim(e.clientX, e.clientY)}
        onTouchMove={e => {
          if (e.touches[0]) handlePointerAim(e.touches[0].clientX, e.touches[0].clientY);
        }}
        className="relative flex-1 rounded-3xl border-2 border-amber-500/40 bg-gradient-to-b from-[#78350f]/30 via-[#451a03]/40 to-[#1c1917] overflow-hidden flex flex-col justify-between p-3 shadow-2xl cursor-crosshair"
      >
        <div className="flex justify-between items-center px-2 z-10 opacity-80">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300 animate-ping" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <span className="text-[10px] font-black text-amber-300 uppercase tracking-widest">
            CARNIVAL TARGET GALLERY
          </span>
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-300 animate-pulse" />
            <span className="w-2.5 h-2.5 rounded-full bg-pink-400 animate-ping" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-300 animate-pulse" />
          </div>
        </div>

        <div className="relative w-full h-36 z-20 mt-1">
          <div className="absolute top-[115px] left-0 right-0 h-4 bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 rounded border-t-2 border-amber-300 shadow-2xl flex items-center justify-around">
            <div className="w-2 h-2 rounded-full bg-black/60" />
            <div className="w-2 h-2 rounded-full bg-black/60" />
            <div className="w-2 h-2 rounded-full bg-black/60" />
          </div>

          {bottles.map((b, idx) => (
            <div
              key={b.id}
              style={{ left: `${b.xPercent}%`, transform: 'translateX(-50%)' }}
              className="absolute top-0 flex flex-col items-center select-none"
            >
              <button
                onClick={() => handleShoot(idx)}
                disabled={isFiring}
                className="group relative cursor-crosshair flex flex-col items-center transition-transform hover:scale-105 active:scale-95"
              >
                <BottleSVG colorScheme={b.colorScheme} isShattered={b.isShattered} className="w-12 sm:w-14 h-26 sm:h-30" />
                {!b.isShattered && (
                  <div className="mt-0.5 px-2 py-1 rounded-xl bg-amber-950/90 border border-amber-500/50 group-hover:border-amber-300 shadow-lg max-w-[105px] sm:max-w-[130px] text-center transition">
                    <span className="text-[8px] font-black text-amber-300 uppercase block">
                      Target #{idx + 1}
                    </span>
                    <p className="text-[11px] sm:text-xs font-bold text-white leading-tight break-words line-clamp-2">
                      {b.text}
                    </p>
                  </div>
                )}
              </button>
            </div>
          ))}
        </div>

        {laserBeam && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-25">
            <line
              x1={`${laserBeam.startX}%`}
              y1={`${laserBeam.startY}%`}
              x2={`${laserBeam.endX}%`}
              y2={`${laserBeam.endY}%`}
              stroke="#fbbf24"
              strokeWidth="3.5"
              strokeDasharray="6 4"
              className="animate-pulse"
            />
          </svg>
        )}

        <div
          style={{ left: `${crosshairPos.x}%`, top: `${crosshairPos.y}%`, transform: 'translate(-50%, -50%)' }}
          className="absolute z-30 pointer-events-none transition-all duration-75"
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            <Target size={32} className="text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
            <div className="w-1 h-1 rounded-full bg-red-400" />
          </div>
        </div>

        <div className="relative flex flex-col items-center justify-end z-20 pb-2">
          <GunSVG angle={gunAngle} muzzleFlash={muzzleFlash} />
          <div className="flex gap-1.5 mt-2 overflow-x-auto max-w-full pb-0.5 scrollbar-none">
            {bottles.map((b, idx) => (
              <button
                key={idx}
                onClick={() => handleShoot(idx)}
                disabled={isFiring || b.isShattered}
                className="px-3 py-1 text-[11px] font-bold rounded-xl bg-amber-700/70 hover:bg-amber-600 text-white border border-amber-400/50 shadow-md active:scale-95 transition whitespace-nowrap cursor-pointer"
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
