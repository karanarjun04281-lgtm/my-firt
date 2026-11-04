import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { Question } from '../types';
import { voiceNarrator, VoiceLanguageMode } from '../services/voiceNarrator';
import { soundManager } from '../services/soundManager';

interface QuestionVoiceBannerProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  subject: string;
  themeGradient?: string;
  badgeColor?: string;
}

export const QuestionVoiceBanner: React.FC<QuestionVoiceBannerProps> = ({
  question,
  questionIndex,
  totalQuestions,
  subject,
  themeGradient = 'from-blue-900/90 via-indigo-900/95 to-purple-900/90 border-cyan-400/50',
  badgeColor = 'bg-cyan-400/20 text-cyan-200'
}) => {
  const [isSpeaking, setIsSpeaking] = useState(voiceNarrator.getIsSpeaking());
  const [voiceEnabled, setVoiceEnabled] = useState(voiceNarrator.getIsEnabled());
  const [preferredLang, setPreferredLang] = useState<VoiceLanguageMode>(voiceNarrator.getPreferredLang());
  const lastSpokenKeyRef = useRef<string>('');

  // Subscribe to speaking state updates
  useEffect(() => {
    const unsubscribe = voiceNarrator.subscribe(speaking => {
      setIsSpeaking(speaking);
    });
    return () => unsubscribe();
  }, []);

  // Read aloud ONLY when question genuinely changes (avoids cutting off speech on re-renders)
  useEffect(() => {
    if (!question) return;

    const questionKey = `${questionIndex}_${question.id || question.question}`;
    if (lastSpokenKeyRef.current !== questionKey) {
      lastSpokenKeyRef.current = questionKey;
      voiceNarrator.readQuestion(question, subject);
    }
  }, [questionIndex, question, subject]);

  // Stop speech ONLY when unmounting the banner (exiting the game arena)
  useEffect(() => {
    return () => {
      voiceNarrator.stop();
    };
  }, []);

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playClick();
    voiceNarrator.readQuestion(question, subject);
  };

  const handleToggleVoice = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playClick();
    const updated = voiceNarrator.toggleEnabled();
    setVoiceEnabled(updated);
    if (updated) {
      voiceNarrator.readQuestion(question, subject);
    }
  };

  const handleSelectLang = (mode: VoiceLanguageMode, e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playClick();
    voiceNarrator.setPreferredLang(mode);
    setPreferredLang(mode);
    voiceNarrator.readQuestion(question, subject);
  };

  return (
    <div className={`my-1.5 p-2.5 sm:p-3 rounded-2xl bg-gradient-to-r ${themeGradient} border shadow-xl shrink-0 backdrop-blur-md relative select-none`}>
      <div className="flex items-center justify-between gap-2 mb-1">
        {/* Question Counter Badge */}
        <div className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ${badgeColor} text-[10px] sm:text-xs font-black uppercase tracking-wider`}>
          <span>सवाल (Q {questionIndex + 1}/{totalQuestions})</span>
        </div>

        {/* Girl Voice Narrator Controller */}
        <div className="flex items-center gap-1.5">
          {/* Language Switcher Buttons */}
          <div className="flex items-center bg-slate-900/90 rounded-full p-0.5 border border-slate-700/80 text-[10px]">
            <button
              onClick={(e) => handleSelectLang('auto', e)}
              className={`px-1.5 py-0.5 rounded-full font-bold transition ${
                preferredLang === 'auto'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="ऑटोमेटिक भाषा (Auto Language)"
            >
              Auto
            </button>
            <button
              onClick={(e) => handleSelectLang('hi', e)}
              className={`px-1.5 py-0.5 rounded-full font-bold transition ${
                preferredLang === 'hi'
                  ? 'bg-pink-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="हिन्दी आवाज़ (Hindi Voice)"
            >
              हिन्दी
            </button>
            <button
              onClick={(e) => handleSelectLang('en', e)}
              className={`px-1.5 py-0.5 rounded-full font-bold transition ${
                preferredLang === 'en'
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="English Voice"
            >
              Eng
            </button>
          </div>

          {/* Girl Voice Avatar & Status (Click to Replay) */}
          <button
            onClick={handleReplay}
            title={isSpeaking ? 'दीदी पढ़ रही हैं... (Speaking)' : 'दोबारा सुनें (Click to Re-read)'}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full cursor-pointer transition-all ${
              isSpeaking
                ? 'bg-gradient-to-r from-pink-500/30 to-purple-500/40 border border-pink-400 text-pink-200 ring-2 ring-pink-400/40 shadow-[0_0_12px_rgba(244,114,182,0.6)] animate-pulse'
                : 'bg-slate-900/80 hover:bg-slate-800 border border-pink-500/30 text-pink-300 hover:text-white hover:border-pink-400'
            }`}
          >
            <span className="text-[12px] leading-none">👧</span>
            <span className="text-[10px] sm:text-[11px] font-bold">
              {isSpeaking ? 'बोल रही हैं...' : 'फिर सुनें'}
            </span>
            {isSpeaking && (
              <span className="flex items-center gap-0.5 ml-0.5">
                <span className="w-1 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1 h-3.5 bg-pink-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </span>
            )}
          </button>

          {/* Mute / Unmute Button */}
          <button
            onClick={handleToggleVoice}
            className={`p-1 rounded-full border transition ${
              voiceEnabled
                ? 'bg-slate-900/80 text-pink-300 border-pink-500/30 hover:border-pink-400'
                : 'bg-slate-900/80 text-slate-500 border-slate-700'
            }`}
            title={voiceEnabled ? 'वॉइस बंद करें (Mute Voice)' : 'वॉइस चालू करें (Enable Voice)'}
          >
            {voiceEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          </button>
        </div>
      </div>

      {/* Primary Question Text (English) - Click to hear in English */}
      <div
        onClick={() => {
          soundManager.playClick();
          voiceNarrator.setPreferredLang('en');
          setPreferredLang('en');
          voiceNarrator.readQuestion(question, 'english');
        }}
        className="cursor-pointer group flex items-start justify-between gap-2 mt-0.5"
        title="अंग्रेज़ी में सुनने के लिए क्लिक करें (Click to read in English)"
      >
        <h3 className="text-sm sm:text-base font-bold text-white font-['Fredoka'] leading-snug drop-shadow-sm group-hover:text-cyan-200 transition">
          {question.question}
        </h3>
        <span className="text-[10px] text-slate-500 group-hover:text-cyan-300 font-mono shrink-0 opacity-0 group-hover:opacity-100 transition">
          🔊 Eng
        </span>
      </div>

      {/* Secondary Question Text (Hindi Translation) - Click to hear in Hindi */}
      {question.questionHindi && question.questionHindi !== question.question && (
        <div
          onClick={() => {
            soundManager.playClick();
            voiceNarrator.setPreferredLang('hi');
            setPreferredLang('hi');
            voiceNarrator.readQuestion(question, 'hindi');
          }}
          className="cursor-pointer group flex items-start justify-between gap-2 mt-1"
          title="हिन्दी में सुनने के लिए क्लिक करें (Click to read in Hindi)"
        >
          <p className="text-xs sm:text-sm font-semibold text-amber-200 flex items-start gap-1 leading-relaxed group-hover:text-amber-100 transition">
            <Sparkles size={12} className="text-amber-400 shrink-0 mt-0.5" />
            <span>{question.questionHindi}</span>
          </p>
          <span className="text-[10px] text-amber-500/70 group-hover:text-amber-300 font-mono shrink-0 opacity-0 group-hover:opacity-100 transition">
            🔊 हिन्दी
          </span>
        </div>
      )}
    </div>
  );
};
