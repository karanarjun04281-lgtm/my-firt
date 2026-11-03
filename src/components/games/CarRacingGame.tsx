import React, { useState, useEffect } from 'react';
import { ArrowLeft, Zap } from 'lucide-react';
import { Question } from '../../types';
import { CarSVG } from '../SVGs';
import { soundManager } from '../../services/soundManager';
import { voiceNarrator } from '../../services/voiceNarrator';
import { QuestionVoiceBanner } from '../QuestionVoiceBanner';

interface CarRacingGameProps {
  questions: Question[];
  subject: string;
  difficulty: string;
  classLevel: number;
  studentName: string;
  onFinishGame: (score: number, correct: number, wrong: number) => void;
  onExit: () => void;
}

interface CarLaneItem {
  id: number;
  carName: string;
  colorType: string;
  pedalColor: string;
  optionText: string;
  isCorrect: boolean;
  distance: number;
  isBoosting: boolean;
  isStalled: boolean;
}

export const CarRacingGame: React.FC<CarRacingGameProps> = ({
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
  const [isLocked, setIsLocked] = useState(false);

  const currentQ = questions[currentIdx] || questions[0];
  const carTypes = [
    { name: 'Red Viper', color: 'crimson', pedal: 'from-red-600 to-rose-700 border-red-400' },
    { name: 'Cobalt GT', color: 'cobalt', pedal: 'from-blue-600 to-indigo-700 border-blue-400' },
    { name: 'Emerald Apex', color: 'emerald', pedal: 'from-emerald-600 to-teal-700 border-emerald-400' },
    { name: 'Solar Fury', color: 'amber', pedal: 'from-amber-500 to-orange-600 border-amber-300' }
  ];

  const [cars, setCars] = useState<CarLaneItem[]>([]);

  useEffect(() => {
    if (!currentQ) return;
    const opts = currentQ.options.slice(0, 4);
    while (opts.length < 4) {
      opts.push(`Option ${opts.length + 1}`);
    }
    const items = opts.map((opt, idx) => {
      const ct = carTypes[idx % carTypes.length];
      return {
        id: idx,
        carName: ct.name,
        colorType: ct.color,
        pedalColor: ct.pedal,
        optionText: opt,
        isCorrect: opt.trim() === currentQ.correctAnswer.trim(),
        distance: 8,
        isBoosting: false,
        isStalled: false
      };
    });
    setCars(items);
    setIsLocked(false);
  }, [currentIdx, currentQ]);

  const handleAccelerate = (carIdx: number) => {
    if (isLocked) return;
    const chosen = cars[carIdx];
    if (!chosen) return;

    setIsLocked(true);
    if (chosen.isCorrect) {
      soundManager.playCarRev();
      soundManager.playCarScreech();
      setCars(prev =>
        prev.map((c, i) =>
          i === carIdx ? { ...c, distance: 75, isBoosting: true } : { ...c, distance: 18 }
        )
      );
      const pts = difficulty === 'difficult' ? 20 : difficulty === 'medium' ? 15 : 10;
      setScore(s => s + pts);
      setCorrectCount(c => c + 1);
      setTimeout(() => {
        handleNextQuestion(true);
      }, 2000);
    } else {
      soundManager.playWrong();
      setWrongCount(w => w + 1);
      setCars(prev => prev.map((c, i) => (i === carIdx ? { ...c, isStalled: true } : c)));
      setTimeout(() => {
        handleNextQuestion(false);
      }, 900);
    }
  };

  const handleNextQuestion = (lastWasCorrect: boolean) => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(i => i + 1);
    } else {
      voiceNarrator.stop();
      soundManager.playFanfare();
      onFinishGame(score, correctCount + (lastWasCorrect ? 1 : 0), wrongCount + (lastWasCorrect ? 0 : 1));
    }
  };

  return (
    <div className="h-[calc(100dvh-60px)] max-h-[100dvh] flex flex-col justify-between p-2 sm:p-3 overflow-hidden select-none bg-gradient-to-b from-teal-950 via-slate-900 to-emerald-950">
      <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-teal-950/60 border border-emerald-500/40 backdrop-blur-md shadow-lg shrink-0">
        <button
          onClick={() => {
            soundManager.playClick();
            voiceNarrator.stop();
            onExit();
          }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-emerald-200 border border-slate-700 transition cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Menu</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-emerald-200 uppercase tracking-wider">Question:</span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-xs font-black">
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
        themeGradient="from-emerald-950/90 via-teal-900/95 to-slate-900/90 border-emerald-400/50"
        badgeColor="bg-emerald-400/20 text-emerald-300"
      />

      <div className="relative flex-1 rounded-3xl border-2 border-emerald-500/40 bg-gradient-to-b from-[#064e3b]/30 via-[#022c22]/40 to-[#0f172a] overflow-hidden flex flex-col justify-between p-2 sm:p-3 shadow-2xl">
        <div className="grid grid-cols-4 gap-1.5 sm:gap-3 flex-1 relative bg-slate-950/90 rounded-2xl p-1.5 border border-emerald-500/30 overflow-hidden">
          <div className="absolute top-1 left-1 right-1 h-6 bg-[repeating-linear-gradient(45deg,#fff,#fff_10px,#047857_10px,#047857_20px)] rounded border-b-2 border-amber-300 z-10 flex items-center justify-center opacity-90 shadow">
            <span className="text-[9px] font-black bg-black/85 px-2 py-0.5 rounded text-amber-300 uppercase tracking-widest border border-amber-400/40">
              FINISH GATE 🏁
            </span>
          </div>

          {cars.map((car, idx) => (
            <div
              key={car.id}
              className="relative flex flex-col justify-between items-center rounded-xl bg-gradient-to-b from-emerald-950/40 to-slate-950 border-x border-dashed border-emerald-700/50 pt-7 pb-1 px-0.5"
            >
              <div className="w-full z-20 mb-1">
                <div className="p-1 sm:p-1.5 rounded-xl bg-slate-900/95 border border-emerald-500/40 text-center shadow">
                  <span className="text-[8px] font-bold text-emerald-300 uppercase block">
                    Car #{idx + 1}
                  </span>
                  <p className="text-[10px] sm:text-xs font-bold text-white leading-tight break-words line-clamp-2">
                    {car.optionText}
                  </p>
                </div>
              </div>

              <div className="relative flex-1 w-full flex items-center justify-center">
                <div className="absolute inset-y-0 w-0.5 border-r border-dashed border-emerald-500/30 pointer-events-none" />
                <div
                  style={{
                    bottom: `${car.distance}%`,
                    transition: car.isBoosting
                      ? 'bottom 2.0s cubic-bezier(0.2, 0.8, 0.2, 1)'
                      : 'bottom 0.4s ease'
                  }}
                  className="absolute flex flex-col items-center select-none"
                >
                  <CarSVG
                    color={car.colorType}
                    isBoosting={car.isBoosting}
                    isStalled={car.isStalled}
                    className="w-10 sm:w-14 h-20 sm:h-26"
                  />
                </div>
              </div>

              <div className="w-full mt-1.5 z-20">
                <button
                  onClick={() => handleAccelerate(idx)}
                  disabled={isLocked}
                  className={`w-full py-2 px-0.5 rounded-xl bg-gradient-to-b ${car.pedalColor} text-white border shadow-lg flex flex-col items-center justify-center transition active:scale-95 cursor-pointer`}
                >
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider font-['Fredoka']">
                    रेस दें
                  </span>
                  <span className="text-[8px] font-semibold text-slate-200">
                    Pedal #{idx + 1}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
