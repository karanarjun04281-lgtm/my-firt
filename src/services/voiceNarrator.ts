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

  public hasHindiVoice(): boolean {
    if (this.voices.length === 0 && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.voices = window.speechSynthesis.getVoices();
    }
    return this.voices.some(v => v.lang.toLowerCase().startsWith('hi'));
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
  public findFemaleVoice(lang: 'hi' | 'en'): SpeechSynthesisVoice | null {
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
      // Note: do not fallback to English here; let the caller decide
      return null;
    }

    // English female voice search
    const enVoices = this.voices.filter(v => v.lang.toLowerCase().startsWith('en'));

    // Prefer Indian English female if available (sounds natural to Indian students)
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

    // Remove markdown symbols
    clean = clean.replace(/[*_#`~^|]/g, ' ');

    if (isHindi) {
      // 1. Replace scientific symbols and English abbreviations with Hindi phonetic words
      clean = clean.replace(/\bpH\b/gi, ' पी-एच ')
                   .replace(/25\s*°\s*C/gi, ' 25 डिग्री सेल्सियस ')
                   .replace(/°\s*C/gi, ' डिग्री सेल्सियस ')
                   .replace(/°\s*F/gi, ' डिग्री फारेनहाइट ')
                   .replace(/\bH2O\b/gi, ' एच-टू-ओ ')
                   .replace(/\bCO2\b/gi, ' सी-ओ-टू ')
                   .replace(/\bNaCl\b/gi, ' सोडियम क्लोराइड ')
                   .replace(/\bDNA\b/gi, ' डी-एन-ए ')
                   .replace(/\bRNA\b/gi, ' आर-एन-ए ')
                   .replace(/\bATP\b/gi, ' ए-टी-पी ')
                   .replace(/\bkm\/h\b/gi, ' किलोमीटर प्रति घंटा ')
                   .replace(/\bm\/s²/gi, ' मीटर प्रति सेकंड स्क्वायर ')
                   .replace(/\bm\/s\b/gi, ' मीटर प्रति सेकंड ')
                   .replace(/\bcm²\b/gi, ' वर्ग सेंटीमीटर ')
                   .replace(/\bcm\b/gi, ' सेंटीमीटर ')
                   .replace(/\bkg\b/gi, ' किलोग्राम ');

      // 2. Remove English bracketed hints like "(Gold)", "(Hydrogen)", "(Water)"
      clean = clean.replace(/\([A-Za-z0-9\s.,-]+\)/g, '');

      // 3. Replace arithmetic operators with friendly Hindi terms
      clean = clean.replace(/\+/g, ' जमा ')
                   .replace(/ - /g, ' घटा ')
                   .replace(/×|\*/g, ' गुणा ')
                   .replace(/÷|\//g, ' भाग ')
                   .replace(/=/g, ' बराबर ')
                   .replace(/%/g, ' प्रतिशत ');

      // 4. Remove leftover parentheses and special symbols
      clean = clean.replace(/[()[\]{}"'“”‘’]/g, ' ');
      clean = clean.replace(/\?/g, '');

      // 5. Ensure proper end sentence terminator so the final word is never clipped
      clean = clean.replace(/\s+/g, ' ').trim();
      if (!clean.endsWith('।') && !clean.endsWith('.')) {
        clean = clean + '।';
      }
    } else {
      // English pronunciation replacements
      clean = clean.replace(/\bpH\b/gi, ' p H ')
                   .replace(/25\s*°\s*C/gi, ' 25 degrees Celsius ')
                   .replace(/°\s*C/gi, ' degrees Celsius ')
                   .replace(/°\s*F/gi, ' degrees Fahrenheit ')
                   .replace(/\bH2O\b/gi, ' H 2 O ')
                   .replace(/\bCO2\b/gi, ' C O 2 ')
                   .replace(/\bNaCl\b/gi, ' sodium chloride ')
                   .replace(/\bDNA\b/gi, ' D N A ')
                   .replace(/\bRNA\b/gi, ' R N A ')
                   .replace(/\bATP\b/gi, ' A T P ')
                   .replace(/\bkm\/h\b/gi, ' kilometers per hour ')
                   .replace(/\bm\/s²/gi, ' meters per second squared ')
                   .replace(/\bm\/s\b/gi, ' meters per second ')
                   .replace(/\bcm²\b/gi, ' square centimeters ')
                   .replace(/\bcm\b/gi, ' centimeters ')
                   .replace(/\bkg\b/gi, ' kilograms ')
                   .replace(/\+/g, ' plus ')
                   .replace(/ - /g, ' minus ')
                   .replace(/×|\*/g, ' times ')
                   .replace(/÷/g, ' divided by ')
                   .replace(/=/g, ' equals ')
                   .replace(/%/g, ' percent ');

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
   * Ensures every single word is spoken completely without skipping.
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

    const hasHindi = Boolean(question.questionHindi && question.questionHindi.trim());
    const hasActualHiVoice = this.hasHindiVoice();

    let targetLang: 'hi' | 'en' = 'en';
    let textToRead = question.question;

    if (this.preferredLang === 'en' || subject === 'english') {
      targetLang = 'en';
      textToRead = question.question;
    } else if (this.preferredLang === 'hi' && hasActualHiVoice && hasHindi) {
      targetLang = 'hi';
      textToRead = question.questionHindi!;
    } else if (this.preferredLang === 'auto' && hasActualHiVoice && hasHindi) {
      // Auto mode: If the device HAS a real Hindi voice, read Hindi!
      targetLang = 'hi';
      textToRead = question.questionHindi!;
    } else {
      // Fallback: If device has NO Hindi voice, read the full English question
      // so English TTS will pronounce ALL words smoothly instead of only saying "pH"!
      targetLang = 'en';
      textToRead = question.question;
    }

    const spokenText = this.sanitizeForSpeech(textToRead, targetLang === 'hi');
    if (!spokenText || spokenText.length < 2) return;

    try {
      const utterance = new SpeechSynthesisUtterance(spokenText);
      const voice = this.findFemaleVoice(targetLang) || this.findFemaleVoice('en');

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

      // Retain active utterance on window object to prevent Chrome GC mid-word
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

        // Heartbeat to prevent Chrome's speech silence freeze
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
