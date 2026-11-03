/**
 * Voice Narrator Service for Student Gaming Zone
 * Reads every new question in a pleasant, clear girl voice (Hindi / English).
 */

import { Question } from '../types';
import { soundManager } from './soundManager';

export type VoiceLanguageMode = 'auto' | 'hi' | 'en';

class VoiceNarrator {
  private isEnabled: boolean = true;
  private isSpeaking: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private lastQuestion: Question | null = null;
  private lastSubject: string = 'general';
  private preferredLang: VoiceLanguageMode = 'auto';
  private listeners: Set<(isSpeaking: boolean) => void> = new Set();
  private voices: SpeechSynthesisVoice[] = [];
  private isInitialized: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('student_voice_narrator_enabled');
        if (stored !== null) {
          this.isEnabled = stored === 'true';
        }
        const storedLang = localStorage.getItem('student_voice_narrator_lang');
        if (storedLang === 'auto' || storedLang === 'hi' || storedLang === 'en') {
          this.preferredLang = storedLang;
        }
      } catch {
        // localStorage error ignored
      }

      this.initVoices();
    }
  }

  private initVoices(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const updateVoices = () => {
      this.voices = window.speechSynthesis.getVoices();
    };

    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }

  public unlock(): void {
    if (this.isInitialized) return;
    this.isInitialized = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.initVoices();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }
  }

  public subscribe(listener: (isSpeaking: boolean) => void): () => void {
    this.listeners.add(listener);
    listener(this.isSpeaking);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach(fn => fn(this.isSpeaking));
  }

  public getIsEnabled(): boolean {
    return this.isEnabled;
  }

  public setIsEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
    try {
      localStorage.setItem('student_voice_narrator_enabled', String(enabled));
    } catch {
      // Ignored
    }
    if (!enabled) {
      this.stop();
    }
  }

  public toggleEnabled(): boolean {
    this.setIsEnabled(!this.isEnabled);
    return this.isEnabled;
  }

  public getPreferredLang(): VoiceLanguageMode {
    return this.preferredLang;
  }

  public setPreferredLang(mode: VoiceLanguageMode): void {
    this.preferredLang = mode;
    try {
      localStorage.setItem('student_voice_narrator_lang', mode);
    } catch {
      // Ignored
    }
  }

  public getIsSpeaking(): boolean {
    return this.isSpeaking;
  }

  public stop(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
    this.notify();
  }

  /**
   * Find best female voice available in the browser for given language
   */
  private findFemaleVoice(lang: 'hi' | 'en'): SpeechSynthesisVoice | null {
    if (this.voices.length === 0 && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.voices = window.speechSynthesis.getVoices();
    }

    const femaleNames = [
      'swara', 'neerja', 'kalpana', 'geeta', 'shruti', 'priya', 'heera',
      'veena', 'zira', 'samantha', 'victoria', 'karen', 'susan', 'fiona',
      'tessa', 'moira', 'lekha', 'google हिन्दी', 'female', 'girl', 'woman',
      'natural', 'online'
    ];

    if (lang === 'hi') {
      // 1. Look for Hindi female voice
      const hiVoices = this.voices.filter(v => v.lang.toLowerCase().startsWith('hi'));
      const hiFemale = hiVoices.find(v =>
        femaleNames.some(name => v.name.toLowerCase().includes(name))
      );
      if (hiFemale) return hiFemale;
      if (hiVoices.length > 0) return hiVoices[0];

      // 2. Fallback to Indian English female
      const inVoices = this.voices.filter(v => v.lang.toLowerCase().includes('in'));
      const inFemale = inVoices.find(v =>
        femaleNames.some(name => v.name.toLowerCase().includes(name))
      );
      if (inFemale) return inFemale;
    }

    // English voice search
    const enVoices = this.voices.filter(v => v.lang.toLowerCase().startsWith('en'));
    
    // Prefer Indian English female if available
    const enInFemale = enVoices.find(v =>
      (v.lang.toLowerCase().includes('in') || v.name.toLowerCase().includes('india')) &&
      femaleNames.some(name => v.name.toLowerCase().includes(name))
    );
    if (enInFemale) return enInFemale;

    // Any female English voice
    const enFemale = enVoices.find(v =>
      femaleNames.some(name => v.name.toLowerCase().includes(name))
    );
    if (enFemale) return enFemale;

    if (enVoices.length > 0) return enVoices[0];
    return this.voices[0] || null;
  }

  /**
   * Cleans text to sound natural when read out loud
   */
  private sanitizeForSpeech(text: string, isHindi: boolean): string {
    let clean = text;

    // Remove markdown symbols and extra spaces
    clean = clean.replace(/[*_#`~]/g, ' ');

    if (isHindi) {
      // Replace arithmetic operators with friendly Hindi terms
      clean = clean.replace(/\+/g, ' जमा ')
                   .replace(/ - /g, ' घटा ')
                   .replace(/×|\*/g, ' गुणा ')
                   .replace(/÷|\//g, ' भाग ')
                   .replace(/=/g, ' बराबर ')
                   .replace(/\?/g, '')
                   .replace(/%/g, ' प्रतिशत ')
                   .replace(/cm²/g, ' वर्ग सेंटीमीटर ')
                   .replace(/cm/g, ' सेंटीमीटर ')
                   .replace(/m\/s²/g, ' मीटर प्रति सेकंड स्क्वायर ')
                   .replace(/m\/s/g, ' मीटर प्रति सेकंड ');
    } else {
      // Clean up English math symbols
      clean = clean.replace(/\+/g, ' plus ')
                   .replace(/ - /g, ' minus ')
                   .replace(/×|\*/g, ' times ')
                   .replace(/÷/g, ' divided by ')
                   .replace(/=/g, ' equals ')
                   .replace(/\?/g, '')
                   .replace(/%/g, ' percent ')
                   .replace(/cm²/g, ' square centimeters ')
                   .replace(/cm/g, ' centimeters ')
                   .replace(/m\/s²/g, ' meters per second squared ')
                   .replace(/m\/s/g, ' meters per second ');
    }

    // Clean up excessive whitespace
    clean = clean.replace(/\s+/g, ' ').trim();
    return clean;
  }

  /**
   * Main method: Reads a question once in a girl's voice
   */
  public readQuestion(question: Question, subject: string = 'general'): void {
    this.lastQuestion = question;
    this.lastSubject = subject;

    if (!this.isEnabled || soundManager.getMuted()) {
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    this.stop();

    // Determine target language and text
    const hasHindi = Boolean(question.questionHindi && question.questionHindi.trim());
    let targetLang: 'hi' | 'en' = 'en';
    let textToRead = question.question;

    if (this.preferredLang === 'en' || subject === 'english') {
      targetLang = 'en';
      textToRead = question.question;
    } else if (this.preferredLang === 'hi' || subject === 'hindi') {
      if (hasHindi) {
        targetLang = 'hi';
        textToRead = question.questionHindi;
      } else {
        targetLang = 'en';
        textToRead = question.question;
      }
    } else {
      // Auto mode:
      // If Hindi text exists and there's a Hindi voice or subject is non-English, read Hindi!
      const hasHiVoice = this.voices.some(v => v.lang.toLowerCase().startsWith('hi'));
      if (hasHindi && (hasHiVoice || subject !== 'english')) {
        targetLang = 'hi';
        textToRead = question.questionHindi;
      } else {
        targetLang = 'en';
        textToRead = question.question;
      }
    }

    const spokenText = this.sanitizeForSpeech(textToRead, targetLang === 'hi');
    if (!spokenText) return;

    try {
      const utterance = new SpeechSynthesisUtterance(spokenText);
      const voice = this.findFemaleVoice(targetLang);

      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = targetLang === 'hi' ? 'hi-IN' : 'en-US';
      }

      // Girl voice tuning:
      // Higher pitch gives a cheerful, friendly young female tone
      utterance.pitch = 1.18;
      // Gentle, clear pace for students
      utterance.rate = 0.94;
      utterance.volume = 1.0;

      utterance.onstart = () => {
        this.isSpeaking = true;
        this.notify();
      };

      utterance.onend = () => {
        this.isSpeaking = false;
        this.notify();
      };

      utterance.onerror = () => {
        this.isSpeaking = false;
        this.notify();
      };

      this.currentUtterance = utterance;

      // Small delay prevents speech interruption in Chrome
      setTimeout(() => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.speak(utterance);
        }
      }, 80);
    } catch {
      this.isSpeaking = false;
      this.notify();
    }
  }

  /**
   * Replay the current question on demand
   */
  public replay(): void {
    if (this.lastQuestion) {
      const wasEnabled = this.isEnabled;
      this.isEnabled = true;
      this.readQuestion(this.lastQuestion, this.lastSubject);
      this.isEnabled = wasEnabled;
    }
  }
}

export const voiceNarrator = new VoiceNarrator();
