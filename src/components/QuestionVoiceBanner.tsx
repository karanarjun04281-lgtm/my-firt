import React, { useEffect, useState } from 'react';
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
  const [showLangMenu, setShowLangMenu] = useState(false);

  // Subscribe to speaking state updates
  useEffect(() => {
    const unsubscribe = voiceNarrator.subscribe(speaking => {
      setIsSpeaking(speaking);
    });
    return () => unsubscribe();
  }, []);

  // Whenever a new question arrives, read it out loud once in girl voice!
  useEffect(() => {
    if (!question) return;

    // Trigger girl voice reading
    voiceNarrator.readQuestion(question, subject);

    return () => {
      voiceNarrator.stop();
    };
  }, [questionIndex, question?.id, subject]);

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
    setShowLangMenu(false);
    voiceNarrator.readQuestion(question, subject);
  };

  return (
    <div className={`my-1.5 p-2.5 sm:p-3 rounded-2xl bg-gradient-to-r ${themeGradient} border shadow-xl shrink-0 backdrop-blur-md relative select-none`}>
      <div className="flex items-center justify-between gap-2 mb-1">
        {/* Question Counter Badge */}
        <div className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ${badgeColor} text-[10px] sm:text-xs font-black uppercase tracking-wider`}>
          <span>सवाल (Q {questionIndex + 1}/{totalQuestions})</span>
        </div>

        {/* Girl Voice Narrator Interactive Controller */}
        <div className="flex items-center gap-1.5 relative">
          <div
            onClick={handleReplay}
            title={isSpeaking ? 'दीदी पढ़ रही हैं... (Didi is reading)' : 'सवाल फिर से सुनें (Click to re-read question)'}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full cursor-pointer transition-all ${
              isSpeaking
                ? 'bg-gradient-to-r from-pink-500/30 to-purple-500/40 border border-pink-400 text-pink-200 ring-2 ring-pink-400/40 shadow-[0_0_12px_rgba(244,114,182,0.6)] animate-pulse'
                : 'bg-slate-900/80 hover:bg-slate-800 border border-pink-500/30 text-pink-300 hover:text-white hover:border-pink-400'
            }`}
          >
            {/* Animated Girl Avatar */}
            <div className="relative w-5 h-5 rounded-full bg-gradient-to-tr from-pink-400 via-rose-500 to-indigo-600 flex items-center justify-center text-xs overflow-hidden shadow-inner">
              <span className="text-[12px] leading-none">👧</span>
            </div>

            {/* Speaking Status / Replay text */}
            <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold">
              {isSpeaking ? (
                <>
                  <span className="text-pink-300 font-extrabold flex items-center gap-1">
                    <span>बोल रही हैं...</span>
                    {/* Animated sound equalizer bars */}
                    <span className="inline-flex items-end gap-0.5 h-3 ml-0.5">
                      <span className="w-0.5 h-2 bg-pink-300 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-0.5 h-3 bg-pink-200 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-0.5 h-1.5 bg-pink-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  </span>
                </>
              ) : (
                <>
                  <Volume2 size={12} className="text-pink-400 group-hover:scale-110" />
                  <span className="hidden xs:inline">फिर से सुनो</span>
                  <span className="xs:hidden">सुनो</span>
                </>
              )}
            </div>
          </div>

          {/* Quick Language Switcher Button */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowLangMenu(!showLangMenu);
              }}
              title="Voice language (आवाज़ की भाषा)"
              className="px-1.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-[10px] font-bold text-slate-300 hover:text-white transition cursor-pointer"
            >
              {preferredLang === 'hi' ? '🇮🇳 हिं' : preferredLang === 'en' ? '🇬🇧 En' : '🌐 Auto'}
            </button>

            {/* Language dropdown menu */}
            {showLangMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 top-7 z-50 bg-slate-900 border border-slate-700 rounded-xl p-1 shadow-2xl flex flex-col gap-1 w-28 text-left"
              >
                <button
                  onClick={(e) => handleSelectLang('auto', e)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold text-left transition ${
                    preferredLang === 'auto' ? 'bg-pink-600 text-white' : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  🌐 Auto (Best)
                </button>
                <button
                  onClick={(e) => handleSelectLang('hi', e)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold text-left transition ${
                    preferredLang === 'hi' ? 'bg-pink-600 text-white' : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  🇮🇳 Hindi (हिन्दी)
                </button>
                <button
                  onClick={(e) => handleSelectLang('en', e)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold text-left transition ${
                    preferredLang === 'en' ? 'bg-pink-600 text-white' : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  🇬🇧 English
                </button>
              </div>
            )}
          </div>

          {/* Voice Mute/Unmute toggle */}
          <button
            onClick={handleToggleVoice}
            title={voiceEnabled ? 'Mute girl voice (आवाज़ बंद करें)' : 'Unmute girl voice (आवाज़ चालू करें)'}
            className={`p-1 sm:p-1.5 rounded-lg border text-xs font-bold transition active:scale-90 cursor-pointer ${
              voiceEnabled
                ? 'bg-pink-500/10 border-pink-500/30 text-pink-300 hover:bg-pink-500/20'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
            }`}
          >
            {voiceEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          </button>
        </div>
      </div>

      {/* Main Question Text */}
      <h3 className="text-sm sm:text-base font-bold text-white font-['Fredoka'] leading-snug drop-shadow text-center">
        {question.question}
      </h3>

      {/* Hindi Translation Subtitle */}
      {question.questionHindi && question.questionHindi !== question.question && (
        <p className="text-xs font-medium text-amber-200 mt-0.5 line-clamp-2 text-center drop-shadow-sm flex items-center justify-center gap-1">
          <Sparkles size={11} className="text-amber-400 shrink-0" />
          <span>{question.questionHindi}</span>
        </p>
      )}
    </div>
  );
};
