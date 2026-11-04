/**
 * Voice Narrator Service for Student Gaming Zone
 * Reads questions in a clear, pleasant girl voice without cutting off words or pausing prematurely.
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
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private speechTimeout: ReturnType<typeof setTimeout> | null = null;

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
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch {
        // Ignored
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
    if (this.speechTimeout) {
      clearTimeout(this.speechTimeout);
      this.speechTimeout = null;
    }
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignored
      }
    }

    this.currentUtterance = null;
    this.isSpeaking = false;
    this.notify();
  }

  /**
   * Find female voice available in the browser for given language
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

    // English female voice search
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
   * Cleans and sanitizes text so TTS engine pronounces every word fully
   * and never freezes on brackets or mixed script words.
   */
  private sanitizeForSpeech(text: string, isHindi: boolean): string {
    if (!text) return '';
    let clean = text.trim();

    // 1. Remove markdown symbols
    clean = clean.replace(/[*_#`~^|]/g, ' ');

    if (isHindi) {
      // In Hindi text:
      // Remove English bracketed hints like "(Gold)", "(Hydrogen)", "(Water)"
      // because Hindi TTS engines freeze/cut off when encountering Latin letters inside Hindi text!
      clean = clean.replace(/\([A-Za-z0-9\s.,-]+\)/g, '');

      // Replace arithmetic operators with friendly Hindi terms
      clean = clean.replace(/\+/g, ' जमा ')
                   .replace(/ - /g, ' घटा ')
                   .replace(/×|\*/g, ' गुणा ')
                   .replace(/÷|\//g, ' भाग ')
                   .replace(/=/g, ' बराबर ')
                   .replace(/%/g, ' प्रतिशत ')
                   .replace(/cm²/g, ' वर्ग सेंटीमीटर ')
                   .replace(/cm/g, ' सेंटीमीटर ')
                   .replace(/m\/s²/g, ' मीटर प्रति सेकंड स्क्वायर ')
                   .replace(/m\/s/g, ' मीटर प्रति सेकंड ');

      // Remove leftover parentheses and special symbols
      clean = clean.replace(/[()[\]{}"'“”‘’]/g, ' ');
      clean = clean.replace(/\?/g, '');

      // Ensure proper end sentence terminator so the final word is never clipped
      clean = clean.replace(/\s+/g, ' ').trim();
      if (!clean.endsWith('।') && !clean.endsWith('.')) {
        clean = clean + '।';
      }
    } else {
      // In English text:
      // Clean arithmetic operators
      clean = clean.replace(/\+/g, ' plus ')
                   .replace(/ - /g, ' minus ')
                   .replace(/×|\*/g, ' times ')
                   .replace(/÷/g, ' divided by ')
                   .replace(/=/g, ' equals ')
                   .replace(/%/g, ' percent ')
                   .replace(/cm²/g, ' square centimeters ')
                   .replace(/cm/g, ' centimeters ')
                   .replace(/m\/s²/g, ' meters per second squared ')
                   .replace(/m\/s/g, ' meters per second ');

      // Remove parentheses and question mark
      clean = clean.replace(/[()[\]{}"'“”‘’]/g, ' ');
      clean = clean.replace(/\?/g, '');

      // Ensure proper end sentence terminator
      clean = clean.replace(/\s+/g, ' ').trim();
      if (!clean.endsWith('.')) {
        clean = clean + '.';
      }
    }

    return clean;
  }

  /**
   * Main method: Reads a question in a clear, pleasant girl voice.
   * Prevents premature cut-offs using persistent utterance pinning and heartbeat.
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

    // Stop any existing speech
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
        textToRead = question.questionHindi!;
      } else {
        targetLang = 'en';
        textToRead = question.question;
      }
    } else {
      // Auto mode:
      // If Hindi voice is available and question has Hindi, read Hindi!
      const hasHiVoice = this.voices.some(v => v.lang.toLowerCase().startsWith('hi'));
      if (hasHindi && (hasHiVoice || subject !== 'english')) {
        targetLang = 'hi';
        textToRead = question.questionHindi!;
      } else {
        targetLang = 'en';
        textToRead = question.question;
      }
    }

    const spokenText = this.sanitizeForSpeech(textToRead, targetLang === 'hi');
    if (!spokenText || spokenText.length < 2) return;

    try {
      const utterance = new SpeechSynthesisUtterance(spokenText);
      const voice = this.findFemaleVoice(targetLang);

      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = targetLang === 'hi' ? 'hi-IN' : 'en-US';
      }

      // Tuned parameters for smooth girl voice without syllable clipping
      utterance.pitch = 1.08;
      utterance.rate = 0.92;
      utterance.volume = 1.0;

      // CRITICAL FIX: Retain active utterance on window object
      // so Chrome/V8 garbage collector does NOT delete it mid-sentence!
      if (!(window as any).__voiceUtterances) {
        (window as any).__voiceUtterances = [];
      }
      (window as any).__voiceUtterances.push(utterance);

      const cleanupUtterance = () => {
        if ((window as any).__voiceUtterances) {
          const list: SpeechSynthesisUtterance[] = (window as any).__voiceUtterances;
          const idx = list.indexOf(utterance);
          if (idx !== -1) list.splice(idx, 1);
        }
        if (this.heartbeatTimer) {
          clearInterval(this.heartbeatTimer);
          this.heartbeatTimer = null;
        }
        this.isSpeaking = false;
        this.notify();
      };

      utterance.onstart = () => {
        this.isSpeaking = true;
        this.notify();

        // Heartbeat to prevent Chrome's 10-second speech silence freeze
        if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = setInterval(() => {
          if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
              window.speechSynthesis.pause();
              window.speechSynthesis.resume();
            }
          }
        }, 3500);
      };

      utterance.onend = () => {
        cleanupUtterance();
      };

      utterance.onerror = (e) => {
        // If canceled explicitly, don't log error
        if (e.error !== 'canceled' && e.error !== 'interrupted') {
          console.warn('Speech synthesis error:', e.error);
        }
        cleanupUtterance();
      };

      this.currentUtterance = utterance;

      // Small delay after cancel ensures queue is ready
      this.speechTimeout = setTimeout(() => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          try {
            window.speechSynthesis.speak(utterance);
          } catch (err) {
            console.warn('speak() failed:', err);
            cleanupUtterance();
          }
        }
      }, 120);
    } catch (err) {
      console.warn('VoiceNarrator error:', err);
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
