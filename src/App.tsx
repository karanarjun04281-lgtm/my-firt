/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LoginView } from './components/LoginView';
import { ClassSelectView } from './components/ClassSelectView';
import { SubjectSelectView } from './components/SubjectSelectView';
import { DifficultySelectView } from './components/DifficultySelectView';
import { GameSelectView } from './components/GameSelectView';
import { BubbleShooterGame } from './components/games/BubbleShooterGame';
import { BottleShooterGame } from './components/games/BottleShooterGame';
import { CarRacingGame } from './components/games/CarRacingGame';
import { BasketballGame } from './components/games/BasketballGame';
import { ResultView } from './components/ResultView';
import { LeaderboardModal } from './components/modals/LeaderboardModal';
import { ReportCardModal } from './components/modals/ReportCardModal';
import { ProfileModal } from './components/modals/ProfileModal';
import { generateQuestions } from './data/questionBanks';
import { voiceNarrator } from './services/voiceNarrator';
import { AdBanner160x300 } from './components/AdBanner160x300';
import { GameScore, Question, StudentProfile } from './types';

const STORAGE_PROFILES = 'student_gaming_profiles_v1';
const STORAGE_CURRENT_STUDENT = 'student_gaming_current_student_v1';
const STORAGE_SCORES = 'student_gaming_scores_v1';

export default function App() {
  const [currentStudent, setCurrentStudent] = useState<StudentProfile | null>(null);
  const [profiles, setProfiles] = useState<StudentProfile[]>([]);
  const [currentStep, setCurrentStep] = useState<string>('login');
  const [selectedClass, setSelectedClass] = useState<number>(5);
  const [selectedSubject, setSelectedSubject] = useState<string>('mathematics');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'normal' | 'medium' | 'difficult'>('medium');
  const [selectedGame, setSelectedGame] = useState<string>('bubble_shooter');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [scores, setScores] = useState<GameScore[]>([]);
  const [recentScore, setRecentScore] = useState<GameScore | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState<boolean>(false);
  const [showProfile, setShowProfile] = useState<boolean>(false);
  const [showReportCard, setShowReportCard] = useState<boolean>(false);

  useEffect(() => {
    try {
      const storedProfiles = localStorage.getItem(STORAGE_PROFILES);
      if (storedProfiles) {
        setProfiles(JSON.parse(storedProfiles));
      }

      const storedStudent = localStorage.getItem(STORAGE_CURRENT_STUDENT);
      if (storedStudent) {
        const student: StudentProfile = JSON.parse(storedStudent);
        setCurrentStudent(student);
        setSelectedClass(student.selectedClass || 5);
        if (student.selectedSubject) setSelectedSubject(student.selectedSubject);
        if (student.selectedDifficulty) setSelectedDifficulty(student.selectedDifficulty);
        setCurrentStep('game_select');
      }

      const storedScores = localStorage.getItem(STORAGE_SCORES);
      if (storedScores) {
        setScores(JSON.parse(storedScores));
      }
    } catch {
      // LocalStorage load error ignored
    }
  }, []);

  const saveStudent = (student: StudentProfile) => {
    setCurrentStudent(student);
    try {
      localStorage.setItem(STORAGE_CURRENT_STUDENT, JSON.stringify(student));
      const updatedProfiles = [student, ...profiles.filter(p => p.id !== student.id)];
      setProfiles(updatedProfiles);
      localStorage.setItem(STORAGE_PROFILES, JSON.stringify(updatedProfiles));
    } catch {
      // LocalStorage save error ignored
    }
  };

  const handleLogin = (name: string, avatar: string) => {
    const existing = profiles.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      const updated = { ...existing, avatar };
      saveStudent(updated);
      setSelectedClass(updated.selectedClass || 5);
      setCurrentStep('class_select');
    } else {
      const newStudent: StudentProfile = {
        id: `std_${Date.now()}`,
        name,
        avatar,
        selectedClass: 5,
        totalPoints: 0,
        gamesPlayed: 0,
        createdAt: Date.now()
      };
      saveStudent(newStudent);
      setSelectedClass(5);
      setCurrentStep('class_select');
    }
  };

  const handleSelectExistingProfile = (p: StudentProfile) => {
    saveStudent(p);
    setSelectedClass(p.selectedClass || 5);
    setCurrentStep('class_select');
  };

  const handleSelectClass = (c: number) => {
    setSelectedClass(c);
    if (currentStudent) {
      saveStudent({ ...currentStudent, selectedClass: c });
    }
    setCurrentStep('subject_select');
  };

  const handleSelectSubject = (s: string) => {
    setSelectedSubject(s);
    if (currentStudent) {
      saveStudent({ ...currentStudent, selectedSubject: s });
    }
    setCurrentStep('difficulty_select');
  };

  const handleSelectDifficulty = (d: 'normal' | 'medium' | 'difficult') => {
    setSelectedDifficulty(d);
    if (currentStudent) {
      saveStudent({ ...currentStudent, selectedDifficulty: d });
    }
    setCurrentStep('game_select');
  };

  const handleSelectGame = (gameId: string) => {
    voiceNarrator.unlock();
    setSelectedGame(gameId);
    const qs = generateQuestions(selectedSubject, selectedClass, selectedDifficulty, 20);
    setQuestions(qs);
    setCurrentStep('playing');
  };

  const handleFinishGame = (finalScore: number, correct: number, wrong: number) => {
    const total = correct + wrong;
    const newScore: GameScore = {
      id: `score_${Date.now()}`,
      studentId: currentStudent?.id || 'guest',
      studentName: currentStudent?.name || 'Guest Player',
      avatar: currentStudent?.avatar || '🦁',
      gameId: selectedGame,
      score: finalScore,
      totalQuestions: total || 20,
      correctCount: correct,
      wrongCount: wrong,
      classLevel: selectedClass,
      subject: selectedSubject,
      difficulty: selectedDifficulty,
      timestamp: Date.now()
    };

    setRecentScore(newScore);
    const updatedScores = [newScore, ...scores];
    setScores(updatedScores);
    try {
      localStorage.setItem(STORAGE_SCORES, JSON.stringify(updatedScores));
    } catch {
      // LocalStorage error ignored
    }

    if (currentStudent) {
      const updatedStudent: StudentProfile = {
        ...currentStudent,
        totalPoints: (currentStudent.totalPoints || 0) + finalScore,
        gamesPlayed: (currentStudent.gamesPlayed || 0) + 1
      };
      saveStudent(updatedStudent);
    }

    setCurrentStep('result');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0c1222] via-[#0f172a] to-[#1e1b4b] text-slate-100 flex flex-col font-['Poppins'] selection:bg-cyan-500 selection:text-black">
      <Header
        student={currentStudent}
        currentStep={currentStep}
        onNavigateHome={() => {
          voiceNarrator.stop();
          setCurrentStep(currentStudent ? 'game_select' : 'login');
        }}
        onOpenLeaderboard={() => setShowLeaderboard(true)}
        onOpenProfile={() => setShowProfile(true)}
      />

      <main className="flex-1 flex flex-col">
        {currentStep === 'login' && (
          <LoginView
            onLogin={handleLogin}
            savedProfiles={profiles}
            onSelectExistingProfile={handleSelectExistingProfile}
          />
        )}

        {currentStep === 'class_select' && currentStudent && (
          <ClassSelectView
            selectedClass={selectedClass}
            studentName={currentStudent.name}
            avatar={currentStudent.avatar}
            onSelectClass={handleSelectClass}
            onBack={() => setCurrentStep('login')}
          />
        )}

        {currentStep === 'subject_select' && currentStudent && (
          <SubjectSelectView
            selectedClass={selectedClass}
            studentName={currentStudent.name}
            avatar={currentStudent.avatar}
            selectedSubject={selectedSubject}
            onSelectSubject={handleSelectSubject}
            onBack={() => setCurrentStep('class_select')}
          />
        )}

        {currentStep === 'difficulty_select' && currentStudent && (
          <DifficultySelectView
            selectedDifficulty={selectedDifficulty}
            selectedClass={selectedClass}
            selectedSubject={selectedSubject}
            studentName={currentStudent.name}
            avatar={currentStudent.avatar}
            onSelectDifficulty={handleSelectDifficulty}
            onBack={() => setCurrentStep('subject_select')}
          />
        )}

        {currentStep === 'game_select' && currentStudent && (
          <GameSelectView
            selectedClass={selectedClass}
            selectedSubject={selectedSubject}
            selectedDifficulty={selectedDifficulty}
            studentName={currentStudent.name}
            avatar={currentStudent.avatar}
            scores={scores.filter(s => s.studentName === currentStudent.name)}
            onSelectGame={handleSelectGame}
            onBack={() => setCurrentStep('difficulty_select')}
          />
        )}

        {currentStep === 'playing' && selectedGame === 'bubble_shooter' && currentStudent && (
          <BubbleShooterGame
            questions={questions}
            subject={selectedSubject}
            difficulty={selectedDifficulty}
            classLevel={selectedClass}
            studentName={currentStudent.name}
            onFinishGame={handleFinishGame}
            onExit={() => setCurrentStep('game_select')}
          />
        )}

        {currentStep === 'playing' && selectedGame === 'bottle_shooter' && currentStudent && (
          <BottleShooterGame
            questions={questions}
            subject={selectedSubject}
            difficulty={selectedDifficulty}
            classLevel={selectedClass}
            studentName={currentStudent.name}
            onFinishGame={handleFinishGame}
            onExit={() => setCurrentStep('game_select')}
          />
        )}

        {currentStep === 'playing' && selectedGame === 'car_racing' && currentStudent && (
          <CarRacingGame
            questions={questions}
            subject={selectedSubject}
            difficulty={selectedDifficulty}
            classLevel={selectedClass}
            studentName={currentStudent.name}
            onFinishGame={handleFinishGame}
            onExit={() => setCurrentStep('game_select')}
          />
        )}

        {currentStep === 'playing' && selectedGame === 'basketball' && currentStudent && (
          <BasketballGame
            questions={questions}
            subject={selectedSubject}
            difficulty={selectedDifficulty}
            classLevel={selectedClass}
            studentName={currentStudent.name}
            onFinishGame={handleFinishGame}
            onExit={() => setCurrentStep('game_select')}
          />
        )}

        {currentStep === 'result' && currentStudent && recentScore && (
          <ResultView
            student={currentStudent}
            recentScore={recentScore}
            allScores={scores.filter(s => s.studentName === currentStudent.name)}
            onPlayAgain={() => {
              const qs = generateQuestions(selectedSubject, selectedClass, selectedDifficulty, 20);
              setQuestions(qs);
              setCurrentStep('playing');
            }}
            onChooseAnotherGame={() => setCurrentStep('game_select')}
            onChangeSubject={() => setCurrentStep('subject_select')}
            onOpenReportCard={() => setShowReportCard(true)}
          />
        )}
      </main>

      {/* Side Desktop Banner Ad (160x300) */}
      {currentStep !== 'playing' && (
        <div className="hidden 2xl:flex fixed right-4 bottom-8 z-30 flex-col items-center bg-slate-900/90 p-2 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-md">
          <AdBanner160x300 />
        </div>
      )}

      {showLeaderboard && (
        <LeaderboardModal
          scores={scores}
          onClose={() => setShowLeaderboard(false)}
        />
      )}

      {showProfile && currentStudent && (
        <ProfileModal
          student={currentStudent}
          scores={scores}
          onClose={() => setShowProfile(false)}
          onLogout={() => {
            setCurrentStudent(null);
            localStorage.removeItem(STORAGE_CURRENT_STUDENT);
            setShowProfile(false);
            setCurrentStep('login');
          }}
          onChangeClass={() => {
            setShowProfile(false);
            setCurrentStep('class_select');
          }}
        />
      )}

      {showReportCard && currentStudent && recentScore && (
        <ReportCardModal
          student={currentStudent}
          recentScore={recentScore}
          allScores={scores.filter(s => s.studentName === currentStudent.name)}
          onClose={() => setShowReportCard(false)}
        />
      )}
    </div>
  );
}
