import React, { useState, useEffect } from 'react';
import {
  PlaySquare,
  Subtitles,
  BookMarked,
  GraduationCap,
  Gamepad2,
  ClipboardCheck,
  MessageCircle,
  Trophy,
  Menu,
  X,
} from 'lucide-react';
import { SectionId, LessonProgress, MistakeRecord } from './types';
import { VideoSection } from './VideoSection';
import { SubtitlesSection } from './SubtitlesSection';
import { VocabularySection } from './VocabularySection';
import { GrammarSection } from './GrammarSection';
import { GamesSection } from './GamesSection';
import { QuizSection } from './QuizSection';
import { ConversationSection } from './ConversationSection';
import { ResultsSection } from './ResultsSection';
import { stopSpanishSpeech } from './audioUtils';

const STORAGE_KEY = 'cuanto_vales_realmente_v1';

const INITIAL_PROGRESS: LessonProgress = {
  learnedVocabIds: [],
  completedGrammarExercises: {},
  gameScores: {},
  quizAnswers: {},
  quizFinished: false,
  conversationNotes: {},
  reflectionChecks: {},
  mistakes: [],
};

const MENU_ITEMS: { id: SectionId; label: string; icon: React.ReactNode }[] = [
  { id: 'video', label: 'Vídeo', icon: <PlaySquare className="w-4 h-4" /> },
  { id: 'subtitulos', label: 'Subtítulos', icon: <Subtitles className="w-4 h-4" /> },
  { id: 'vocabulario', label: 'Vocabulario', icon: <BookMarked className="w-4 h-4" /> },
  { id: 'gramatica', label: 'Gramática', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'juegos', label: 'Juegos', icon: <Gamepad2 className="w-4 h-4" /> },
  { id: 'quiz', label: 'Quiz', icon: <ClipboardCheck className="w-4 h-4" /> },
  { id: 'conversacion', label: 'Conversación', icon: <MessageCircle className="w-4 h-4" /> },
  { id: 'resultados', label: 'Resultados', icon: <Trophy className="w-4 h-4" /> },
];

function loadProgress(): LessonProgress {
  if (typeof window === 'undefined') return INITIAL_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw);
    return { ...INITIAL_PROGRESS, ...parsed };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('video');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [grammarTargetTopic, setGrammarTargetTopic] = useState<string | undefined>(undefined);
  const [progress, setProgress] = useState<LessonProgress>(loadProgress);

  // Shared manual subtitle sync state across Vídeo and Subtítulos sections
  const [syncTime, setSyncTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues
    }
  }, [progress]);

  const handleNavigate = (section: SectionId) => {
    stopSpanishSpeech();
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToGrammarNotes = () => {
    setGrammarTargetTopic('observaciones-texto');
    handleNavigate('gramatica');
  };

  const handleToggleLearnedVocab = (id: string) => {
    setProgress((prev) => {
      const exists = prev.learnedVocabIds.includes(id);
      return {
        ...prev,
        learnedVocabIds: exists
          ? prev.learnedVocabIds.filter((item) => item !== id)
          : [...prev.learnedVocabIds, id],
      };
    });
  };

  const upsertMistake = (mistakes: MistakeRecord[], mistake?: MistakeRecord, removeId?: string) => {
    const filtered = mistakes.filter((m) => m.id !== (mistake?.id || removeId));
    return mistake ? [mistake, ...filtered] : filtered;
  };

  const handleCompleteGrammarExercise = (
    exerciseId: string,
    correct: boolean,
    mistake?: MistakeRecord
  ) => {
    setProgress((prev) => ({
      ...prev,
      completedGrammarExercises: {
        ...prev.completedGrammarExercises,
        [exerciseId]: correct || !!prev.completedGrammarExercises[exerciseId],
      },
      mistakes: upsertMistake(prev.mistakes, mistake, `gram-${exerciseId}`),
    }));
  };

  const handleSaveGameScore = (gameId: string, score: number, maxScore: number) => {
    setProgress((prev) => {
      const existing = prev.gameScores[gameId];
      const bestScore = existing ? Math.max(existing.score, score) : score;
      return {
        ...prev,
        gameScores: {
          ...prev.gameScores,
          [gameId]: { score: bestScore, maxScore, completed: true },
        },
      };
    });
  };

  const handleAnswerQuiz = (questionId: number, optionIdx: number, mistake?: MistakeRecord) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [questionId]: optionIdx,
      },
      mistakes: upsertMistake(prev.mistakes, mistake, `quiz-${questionId}`),
    }));
  };

  const handleFinishQuiz = () => {
    setProgress((prev) => ({ ...prev, quizFinished: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetQuiz = () => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {},
      quizFinished: false,
      mistakes: prev.mistakes.filter((m) => m.source !== 'quiz'),
    }));
  };

  const handleSaveConversationNote = (questionId: number, text: string) => {
    setProgress((prev) => ({
      ...prev,
      conversationNotes: {
        ...prev.conversationNotes,
        [questionId]: text,
      },
    }));
  };

  const handleToggleReflection = (idx: number) => {
    setProgress((prev) => ({
      ...prev,
      reflectionChecks: {
        ...prev.reflectionChecks,
        [idx]: !prev.reflectionChecks[idx],
      },
    }));
  };

  const handleResetAll = () => {
    setProgress(INITIAL_PROGRESS);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7F1] text-[#2B181B]">
      {/* Compact Sticky Top Header (Single-Row 3-Zone Contract) */}
      <header className="sticky top-0 z-40 bg-[#FBF7F1]/95 backdrop-blur-sm border-b border-[#E7D8C5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('video')}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#3E0B16] hover:text-[#D45816] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ¿Cuánto vales realmente?
          </button>

          {/* Zone 2: Clean Desktop Primary Links (5 concise single-line links) */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#6C5156]"
          >
            {(['video', 'subtitulos', 'vocabulario', 'gramatica', 'juegos'] as SectionId[]).map(
              (id) => {
                const item = MENU_ITEMS.find((m) => m.id === id)!;
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleNavigate(id)}
                    className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'text-[#3E0B16] border-[#D45816] font-semibold'
                        : 'border-transparent hover:text-[#3E0B16] hover:border-[#DFCBB3]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              }
            )}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('resultados')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5 text-[#E5B95C]" />
              <span>Resultados</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E7D8C5] bg-white text-[#3E0B16] hover:bg-[#FAF3E8] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E7D8C5] px-4 py-3 shadow-sm">
            <div className="grid grid-cols-2 gap-2">
              {MENU_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#5C1222] text-white'
                        : 'bg-[#FAF3E8] text-[#3E0B16] hover:bg-[#F3E9DB]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Full 8-Section Interactive Lesson Menu Bar inside Workspace */}
      <div className="bg-[#FAF3E8] border-b border-[#E7D8C5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2.5">
          <div
            role="tablist"
            aria-label="Secciones de la lección"
            className="flex items-center gap-1.5 overflow-x-auto custom-scroll pb-0.5"
          >
            {MENU_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#5C1222] text-white shadow-xs'
                      : 'text-[#5C1222] hover:bg-white/80 hover:text-[#3E0B16]'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#E5B95C]' : 'text-[#9A7B69]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeSection === 'video' && (
          <VideoSection
            syncTime={syncTime}
            setSyncTime={setSyncTime}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'subtitulos' && (
          <SubtitlesSection
            syncTime={syncTime}
            setSyncTime={setSyncTime}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            onGoToGrammarNotes={handleGoToGrammarNotes}
          />
        )}

        {activeSection === 'vocabulario' && (
          <VocabularySection
            learnedIds={progress.learnedVocabIds}
            onToggleLearned={handleToggleLearnedVocab}
          />
        )}

        {activeSection === 'gramatica' && (
          <GrammarSection
            initialTopicId={grammarTargetTopic}
            completedExercises={progress.completedGrammarExercises}
            onCompleteExercise={handleCompleteGrammarExercise}
          />
        )}

        {activeSection === 'juegos' && (
          <GamesSection
            gameScores={progress.gameScores}
            onSaveGameScore={handleSaveGameScore}
          />
        )}

        {activeSection === 'quiz' && (
          <QuizSection
            quizAnswers={progress.quizAnswers}
            quizFinished={progress.quizFinished}
            onAnswerQuestion={handleAnswerQuiz}
            onFinishQuiz={handleFinishQuiz}
            onResetQuiz={handleResetQuiz}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'conversacion' && (
          <ConversationSection
            notes={progress.conversationNotes}
            onSaveNote={handleSaveConversationNote}
          />
        )}

        {activeSection === 'resultados' && (
          <ResultsSection
            progress={progress}
            onToggleReflection={handleToggleReflection}
            onResetAll={handleResetAll}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E7D8C5] bg-[#FAF3E8] mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6C5156]">
          <div className="space-y-0.5">
            <p className="font-display text-sm font-semibold text-[#3E0B16]">
              ¿Cuánto vales realmente?
            </p>
            <p className="armenian-text">
              El valor personal y la importancia del entorno · Սեփական արժեքը և շրջապատի կարևորությունը
            </p>
          </div>
          <p className="text-[#8C6D62]">Español B1–B2–C1 · Traducciones al armenio</p>
        </div>
      </footer>
    </div>
  );
}
