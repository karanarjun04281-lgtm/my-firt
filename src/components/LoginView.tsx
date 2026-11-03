import React, { useState } from 'react';
import { ArrowRight, User, Zap } from 'lucide-react';
import { Logo } from './Logo';
import { playerCrests } from '../data/subjectsAndGames';
import { soundManager } from '../services/soundManager';
import { StudentProfile } from '../types';

interface LoginViewProps {
  onLogin: (name: string, avatar: string) => void;
  savedProfiles: StudentProfile[];
  onSelectExistingProfile: (profile: StudentProfile) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLogin,
  savedProfiles,
  onSelectExistingProfile
}) => {
  const [name, setName] = useState('');
  const [selectedCrest, setSelectedCrest] = useState(playerCrests[0].id);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      soundManager.playWrong();
      setError('कृपया अपना नाम दर्ज करें (Please enter your name)!');
      return;
    }
    soundManager.playCorrect();
    const crest = playerCrests.find(p => p.id === selectedCrest) || playerCrests[0];
    onLogin(name.trim(), crest.iconSvg);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="w-full max-w-lg bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 text-center">
        <div className="flex justify-center mb-4">
          <Logo size="lg" showSubtitle={false} />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-bold mb-4">
          <Zap size={13} />
          <span>Professional Student Arcade • 20 Questions Per Round</span>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 mb-6 font-medium">
          कक्षा और विषय चुनें, गेम खेलें और 20 सवालों के अंत में अपना पूरा स्कोरकार्ड देखें!
        </p>

        {savedProfiles.length > 0 && (
          <div className="mb-6 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-left">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Previous Player Profiles:
            </span>
            <div className="flex flex-wrap gap-2">
              {savedProfiles.slice(0, 4).map(p => (
                <button
                  key={p.id}
                  onClick={() => {
                    soundManager.playClick();
                    onSelectExistingProfile(p);
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white transition active:scale-95 cursor-pointer"
                >
                  <span className="text-base">{p.avatar}</span>
                  <span>{p.name}</span>
                  <span className="text-[10px] text-amber-400">({p.totalPoints} pts)</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2.5 text-left uppercase tracking-wider">
              Choose Player Crest (खिलाड़ी अवतार):
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {playerCrests.map(crest => {
                const isSelected = selectedCrest === crest.id;
                return (
                  <button
                    key={crest.id}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setSelectedCrest(crest.id);
                    }}
                    className={`p-2.5 rounded-2xl flex flex-col items-center justify-center transition border cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600/20 border-cyan-400 ring-2 ring-cyan-400/40 shadow-lg'
                        : 'bg-slate-800/60 hover:bg-slate-800 border-slate-700/80'
                    }`}
                  >
                    <span className="text-xl mb-1">{crest.iconSvg}</span>
                    <span className="text-[10px] font-bold text-white leading-tight">
                      {crest.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-left">
            <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
              Student Name (विद्यार्थी का नाम):
            </label>
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={e => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="उदा. राहुल, प्रिया, आर्यन..."
                maxLength={30}
                className="w-full px-4 py-3.5 pl-11 rounded-2xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-base font-semibold focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition shadow-inner"
              />
              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
            {error && <p className="text-xs text-rose-400 mt-1.5 font-semibold">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-pink-500 hover:brightness-110 text-white font-extrabold text-base tracking-wide shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-3 transition active:scale-95 cursor-pointer font-['Fredoka']"
          >
            <span>START PLAYING (खेल शुरू करें)</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-8 pt-5 border-t border-slate-800/80 grid grid-cols-4 gap-2 text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
          <div className="p-2 rounded-xl bg-slate-950/40 border border-slate-800/50">Bubble Shooter</div>
          <div className="p-2 rounded-xl bg-slate-950/40 border border-slate-800/50">Bottle Shooter</div>
          <div className="p-2 rounded-xl bg-slate-950/40 border border-slate-800/50">Car Racing</div>
          <div className="p-2 rounded-xl bg-slate-950/40 border border-slate-800/50">Basketball</div>
        </div>
      </div>
    </div>
  );
};
