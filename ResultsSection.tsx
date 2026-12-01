import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  RotateCcw,
  ArrowRight,
  Check,
} from 'lucide-react';
import { VOCABULARY, MAIN_IDEA, FINAL_REFLECTION_QUESTIONS } from './lessonData';
import { GRAMMAR_TOPICS } from './grammarData';
import { GAMES_LIST } from './gamesData';
import { QUIZ_QUESTIONS } from './quizData';
import { LessonProgress, SectionId } from './types';
import { TranslateBlock } from './TranslateBlock';

interface ResultsSectionProps {
  progress: LessonProgress;
  onToggleReflection: (idx: number) => void;
  onResetAll: () => void;
  onNavigate: (section: SectionId) => void;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({
  progress,
  onToggleReflection,
  onResetAll,
  onNavigate,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  // Vocab stats
  const vocabDone = progress.learnedVocabIds.length;
  const vocabTotal = VOCABULARY.length;

  // Grammar stats
  const grammarTotal = GRAMMAR_TOPICS.reduce((sum, t) => sum + t.exercises.length, 0);
  const grammarDone = Object.values(progress.completedGrammarExercises).filter(Boolean).length;

  // Games stats
  const gamesCompleted = GAMES_LIST.filter((g) => progress.gameScores[g.id]?.completed).length;
  const gamesPoints = Object.values(progress.gameScores).reduce((sum, g) => sum + g.score, 0);
  const gamesMaxPoints = GAMES_LIST.reduce((sum, g) => sum + g.maxScore, 0);

  // Quiz stats
  const quizCorrect = QUIZ_QUESTIONS.filter(
    (q) => progress.quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizAnswered = Object.keys(progress.quizAnswers).length;
  const quizTotal = QUIZ_QUESTIONS.length;

  // Total weighted points
  const earnedPoints = vocabDone * 2 + grammarDone * 4 + gamesPoints * 2 + quizCorrect * 5;
  const maxPoints = vocabTotal * 2 + grammarTotal * 4 + gamesMaxPoints * 2 + quizTotal * 5;
  const overallPct = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

  // Dynamic recommendations
  const recommendations: { es: string; hy: string; target: SectionId; actionLabel: string }[] = [];

  if (vocabDone < Math.ceil(vocabTotal * 0.6)) {
    recommendations.push({
      es: `Has marcado ${vocabDone} de ${vocabTotal} expresiones en Vocabulario. Repasa las tarjetas restantes y escucha sus ejemplos.`,
      hy: `Բառապաշարում նշել ես ${vocabDone}-ը ${vocabTotal}-ից։ Կրկնիր մնացած քարտերը և լսիր օրինակները։`,
      target: 'vocabulario',
      actionLabel: 'Ir a Vocabulario',
    });
  }
  if (grammarDone < grammarTotal) {
    recommendations.push({
      es: `Te faltan ${grammarTotal - grammarDone} mini-ejercicios de Gramática (incluyendo Observaciones sobre el texto).`,
      hy: `Քերականությունից մնացել է ${grammarTotal - grammarDone} կարճ վարժություն (ներառյալ տեքստի դիտարկումները)։`,
      target: 'gramatica',
      actionLabel: 'Ir a Gramática',
    });
  }
  if (gamesCompleted < GAMES_LIST.length) {
    recommendations.push({
      es: `Has completado ${gamesCompleted} de los 10 juegos interactivos. Prueba los juegos pendientes para fijar las estructuras.`,
      hy: `Ավարտել ես 10 խաղերից ${gamesCompleted}-ը։ Փորձիր մնացած խաղերը՝ գիտելիքը ամրապնդելու համար։`,
      target: 'juegos',
      actionLabel: 'Ir a Juegos',
    });
  }
  if (quizAnswered < quizTotal) {
    recommendations.push({
      es: `Responde las ${quizTotal - quizAnswered} preguntas pendientes del Quiz para obtener tu evaluación completa.`,
      hy: `Պատասխանիր թեստի մնացած ${quizTotal - quizAnswered} հարցերին՝ ամբողջական գնահատական ստանալու համար։`,
      target: 'quiz',
      actionLabel: 'Ir al Quiz',
    });
  }
  if (recommendations.length === 0) {
    recommendations.push({
      es: '¡Trabajo sobresaliente! Has completado todas las prácticas principales. Sigue desarrollando tus ideas en Conversación.',
      hy: 'Գերազանց աշխատանք։ Ավարտել ես բոլոր հիմնական առաջադրանքները։ Շարունակիր զարգացնել մտքերդ «Conversación» բաժնում։',
      target: 'conversacion',
      actionLabel: 'Ir a Conversación',
    });
  }

  return (
    <section className="space-y-8">
      {/* Header + Overview Scoreboard */}
      <div className="rounded-2xl bg-[#3E0B16] text-white p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs text-[#E5B95C]">
              <Award className="w-4 h-4" />
              <span>Resumen de tu progreso · Արդյունքներ</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Tus resultados en la lección
            </h2>
            <p className="text-sm text-[#E9D5C3] leading-relaxed">
              Aquí puedes ver tus puntos acumulados, tu porcentaje global de avance, los errores pendientes de repasar y la reflexión final.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 shrink-0">
            <div className="rounded-xl bg-[#511120] border border-[#7A2A3B] px-5 py-4 text-center">
              <p className="text-xs text-[#E5B95C]">Puntos totales</p>
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-white mt-1">
                {earnedPoints}
              </p>
              <p className="font-mono text-xs tabular-nums text-[#E9D5C3]">
                de {maxPoints} pts
              </p>
            </div>
            <div className="rounded-xl bg-[#511120] border border-[#7A2A3B] px-5 py-4 text-center">
              <p className="text-xs text-[#E5B95C]">Progreso</p>
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-white mt-1">
                {overallPct}%
              </p>
              <p className="armenian-text text-xs text-[#E9D5C3]">Առաջընթաց</p>
            </div>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-2.5 rounded-full bg-[#5C1222] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#E5B95C] to-[#D45816] transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-[#D6BCA7] font-mono tabular-nums">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* 4 Breakdown Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: 'Vocabulario',
            hy: 'Բառապաշար',
            value: `${vocabDone} / ${vocabTotal}`,
            pct: Math.round((vocabDone / vocabTotal) * 100),
            section: 'vocabulario' as SectionId,
          },
          {
            title: 'Gramática',
            hy: 'Քերականություն',
            value: `${grammarDone} / ${grammarTotal}`,
            pct: Math.round((grammarDone / grammarTotal) * 100),
            section: 'gramatica' as SectionId,
          },
          {
            title: 'Juegos',
            hy: 'Խաղեր',
            value: `${gamesCompleted} / ${GAMES_LIST.length}`,
            pct: Math.round((gamesCompleted / GAMES_LIST.length) * 100),
            section: 'juegos' as SectionId,
          },
          {
            title: 'Quiz final',
            hy: 'Թեստ',
            value: `${quizCorrect} / ${quizTotal}`,
            pct: Math.round((quizCorrect / quizTotal) * 100),
            section: 'quiz' as SectionId,
          },
        ].map((card) => (
          <button
            key={card.title}
            type="button"
            onClick={() => onNavigate(card.section)}
            className="text-left bg-white border border-[#E7D8C5] hover:border-[#C58F28] rounded-2xl p-5 space-y-3 transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-[#3E0B16]">{card.title}</p>
                <p className="armenian-text text-xs text-[#6C5156]">{card.hy}</p>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#D45816] font-semibold">
                {card.pct}%
              </span>
            </div>
            <p className="font-mono text-2xl font-semibold tabular-nums text-[#5C1222]">
              {card.value}
            </p>
            <div className="w-full h-1.5 rounded-full bg-[#EFE4D5] overflow-hidden">
              <div
                className="h-full bg-[#D45816] rounded-full transition-all duration-300"
                style={{ width: `${card.pct}%` }}
              />
            </div>
          </button>
        ))}
      </div>

      {/* Two Columns: Mistakes to Review + Recommendations */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Mistakes */}
        <div className="lg:col-span-7 bg-white border border-[#E7D8C5] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#3E0B16]">
                Errores para repasar
              </h3>
              <p className="armenian-text text-xs text-[#6C5156] mt-0.5">
                🇦🇲 Սխալներ, որոնք արժե կրկնել
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#7E1D31]">
              {progress.mistakes.length} registrados
            </span>
          </div>

          {progress.mistakes.length === 0 ? (
            <div className="rounded-xl bg-[#F3FAF4] border border-[#B7DFB9] p-5 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#1B5E20] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#1B5E20]">
                  Sin errores registrados por ahora.
                </p>
                <p className="armenian-text text-xs text-[#2E5934]">
                  🇦🇲 Առայժմ գրանցված սխալներ չկան։ Եթե թեստում կամ քերականությունում սխալվես, դրանք կհայտնվեն այստեղ՝ հեշտ կրկնելու համար։
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3 max-h-[380px] overflow-y-auto custom-scroll pr-1">
              {progress.mistakes.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl bg-[#FCF9F4] border border-[#EDE1D0] p-4 space-y-2"
                >
                  <div className="flex items-center gap-1.5 text-xs text-[#7F1D1D] font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{m.sourceLabel}</span>
                  </div>
                  <TranslateBlock
                    es={m.promptEs}
                    hy={m.promptHy}
                    esClassName="text-sm font-medium text-[#3E0B16]"
                    compact
                  />
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs pt-1">
                    <span className="text-[#7F1D1D]">
                      Tu respuesta: <strong className="line-through">{m.yourAnswer}</strong>
                    </span>
                    <span className="text-[#1B5E20]">
                      Correcta: <strong>{m.correctAnswer}</strong>
                    </span>
                  </div>
                  <TranslateBlock
                    es={m.explanationEs}
                    hy={m.explanationHy}
                    esClassName="text-xs text-[#6C5156]"
                    compact
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recommendations */}
        <div className="lg:col-span-5 bg-white border border-[#E7D8C5] rounded-2xl p-6 space-y-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#3E0B16]">
              Recomendaciones personalizadas
            </h3>
            <p className="armenian-text text-xs text-[#6C5156] mt-0.5">
              🇦🇲 Անհատական խորհուրդներ
            </p>
          </div>

          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <div
                key={i}
                className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-4 space-y-2.5"
              >
                <TranslateBlock
                  es={rec.es}
                  hy={rec.hy}
                  esClassName="text-sm text-[#2B181B] leading-relaxed"
                  compact
                />
                <button
                  type="button"
                  onClick={() => onNavigate(rec.target)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D45816] hover:text-[#5C1222] transition-colors cursor-pointer"
                >
                  <span>{rec.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Motivational Final Quote (Exact Required Text) */}
      <div className="rounded-2xl bg-gradient-to-br from-[#5C1222] via-[#4A0E1C] to-[#3E0B16] text-white p-6 sm:p-10 space-y-5 relative overflow-hidden">
        <div className="inline-flex items-center gap-2 text-xs text-[#E5B95C]">
          <Sparkles className="w-4 h-4" />
          <span>Mensaje final para recordar siempre</span>
        </div>

        <blockquote className="space-y-4 max-w-3xl">
          <p className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-white">
            {MAIN_IDEA.es}
          </p>
          <p className="armenian-text text-base sm:text-lg text-[#F6E6C2] leading-relaxed pt-3 border-t border-[#7A2A3B]">
            🇦🇲 {MAIN_IDEA.hy}
          </p>
        </blockquote>
      </div>

      {/* Final Reflexión Block (3 Exact Questions) */}
      <div className="bg-white border border-[#E7D8C5] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#D45816]">Reflexión final · Վերջնական մտորում</p>
          <h3 className="font-display text-2xl font-semibold text-[#3E0B16]">
            Tres preguntas para llevar contigo hoy
          </h3>
          <p className="text-sm text-[#6C5156]">
            Pulsa cada pregunta para ver su traducción al armenio y márcala cuando te hayas detenido a reflexionar sobre ella.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {FINAL_REFLECTION_QUESTIONS.map((item, idx) => {
            const checked = !!progress.reflectionChecks[idx];
            return (
              <div
                key={item.es}
                className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  checked
                    ? 'bg-[#FFF9EE] border-[#C58F28]'
                    : 'bg-[#FCF9F4] border-[#E7D8C5]'
                }`}
              >
                <div className="space-y-2">
                  <span className="font-mono text-xs tabular-nums text-[#D45816]">
                    0{idx + 1}.
                  </span>
                  <TranslateBlock
                    es={item.es}
                    hy={item.hy}
                    withAudio
                    esClassName="font-display text-xl font-semibold text-[#3E0B16]"
                    hintLabel
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onToggleReflection(idx)}
                  aria-pressed={checked}
                  className={`w-full py-2 px-3 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    checked
                      ? 'bg-[#5C1222] text-white border-[#5C1222]'
                      : 'bg-white text-[#5C1222] border-[#DFCBB3] hover:border-[#C58F28]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{checked ? 'Reflexionado' : 'Marcar reflexión'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reset Progress Control (2-step inline confirmation) */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#DFCBB3] bg-white text-xs font-medium text-[#6C5156] hover:text-[#7F1D1D] hover:border-[#B71C1C] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar progreso</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2 bg-[#FFF3F3] border border-[#F2C2C2] rounded-xl px-4 py-2.5 text-xs">
            <span className="text-[#7F1D1D] font-medium">
              ¿Seguro que deseas borrar tus puntos y notas?
            </span>
            <button
              type="button"
              onClick={() => {
                onResetAll();
                setConfirmReset(false);
              }}
              className="px-3 py-1.5 rounded-lg bg-[#7F1D1D] text-white font-medium hover:bg-[#5C1222] cursor-pointer"
            >
              Sí, reiniciar
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 rounded-lg bg-white border border-[#DFCBB3] text-[#2B181B] cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
