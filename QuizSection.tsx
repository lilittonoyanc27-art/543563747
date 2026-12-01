import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  RotateCcw,
  Award,
  ArrowRight,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from './quizData';
import { TranslateBlock } from './TranslateBlock';
import { MistakeRecord, SectionId } from './types';

interface QuizSectionProps {
  quizAnswers: Record<number, number>;
  quizFinished: boolean;
  onAnswerQuestion: (questionId: number, optionIdx: number, mistake?: MistakeRecord) => void;
  onFinishQuiz: () => void;
  onResetQuiz: () => void;
  onNavigate: (section: SectionId) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  quizAnswers,
  quizFinished,
  onAnswerQuestion,
  onFinishQuiz,
  onResetQuiz,
  onNavigate,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [forceTranslate, setForceTranslate] = useState<boolean | null>(null);

  const q = QUIZ_QUESTIONS[currentIdx];
  const answeredCount = Object.keys(quizAnswers).length;
  const chosen = quizAnswers[q.id];
  const isAnswered = chosen !== undefined;
  const isCorrect = isAnswered && chosen === q.correctIndex;

  const correctTotal = QUIZ_QUESTIONS.filter(
    (item) => quizAnswers[item.id] === item.correctIndex
  ).length;
  const percentage = Math.round((correctTotal / QUIZ_QUESTIONS.length) * 100);

  const missedTopics = Array.from(
    new Map(
      QUIZ_QUESTIONS.filter(
        (item) => quizAnswers[item.id] !== undefined && quizAnswers[item.id] !== item.correctIndex
      ).map((item) => [item.topicTag, item.topicTagHy])
    ).entries()
  );

  const getGrade = (pct: number) => {
    if (pct >= 90) {
      return {
        labelEs: 'Sobresaliente · Dominio C1',
        labelHy: 'Գերազանց · C1 մակարդակի տիրապետում',
        msgEs: 'Has comprendido con gran precisión tanto el mensaje como los matices gramaticales y léxicos del vídeo.',
        msgHy: 'Դու մեծ ճշգրտությամբ յուրացրել ես թե՛ տեսանյութի ուղերձը, թե՛ քերականական ու բառապաշարային նրբերանգները։',
      };
    }
    if (pct >= 75) {
      return {
        labelEs: 'Notable · Nivel B2 sólido',
        labelHy: 'Շատ լավ · Կայուն B2 մակարդակ',
        msgEs: 'Muy buen dominio del contenido. Repasa los pequeños detalles señalados abajo para alcanzar la perfección.',
        msgHy: 'Շատ լավ արդյունք է։ Կրկնիր ներքևում նշված փոքր մանրամասները՝ կատարելության հասնելու համար։',
      };
    }
    if (pct >= 55) {
      return {
        labelEs: 'Bien · Nivel B1 en avance',
        labelHy: 'Լավ · B1 մակարդակի առաջընթաց',
        msgEs: 'Vas por muy buen camino. Vuelve a leer los subtítulos y practica los temas de gramática recomendados.',
        msgHy: 'Ճիշտ ուղու վրա ես։ Կրկին կարդա ենթագրերը և ամրապնդիր առաջարկվող քերականական թեմաները։',
      };
    }
    return {
      labelEs: 'En progreso · Sigue practicando',
      labelHy: 'Ընթացքի մեջ · Շարունակիր պարապել',
      msgEs: 'Te recomendamos revisar primero el vocabulario y la sección de gramática, y luego volver a intentar el test.',
      msgHy: 'Խորհուրդ ենք տալիս նախ վերանայել բառապաշարը և քերականությունը, ապա կրկին փորձել թեստը։',
    };
  };

  const handleSelect = (optIdx: number) => {
    if (isAnswered) return;
    const mistake: MistakeRecord | undefined =
      optIdx === q.correctIndex
        ? undefined
        : {
            id: `quiz-${q.id}`,
            source: 'quiz',
            sourceLabel: `Quiz · ${q.topicTag}`,
            promptEs: q.questionEs,
            promptHy: q.questionHy,
            yourAnswer: q.options[optIdx].es,
            correctAnswer: q.options[q.correctIndex].es,
            explanationEs: q.explanationEs,
            explanationHy: q.explanationHy,
          };
    onAnswerQuestion(q.id, optIdx, mistake);
  };

  const handleRetry = () => {
    onResetQuiz();
    setCurrentIdx(0);
    setForceTranslate(null);
  };

  if (quizFinished) {
    const grade = getGrade(percentage);
    return (
      <section className="space-y-6">
        <div className="rounded-2xl bg-[#3E0B16] text-white p-6 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs text-[#E5B95C]">
                <Award className="w-4 h-4" />
                <span>Evaluación final del Quiz</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                {grade.labelEs}
              </h2>
              <p className="armenian-text text-sm text-[#F6E6C2]">
                🇦🇲 {grade.labelHy}
              </p>
              <p className="text-sm text-[#E9D5C3] leading-relaxed pt-1">{grade.msgEs}</p>
              <p className="armenian-text text-xs text-[#D6BCA7] leading-relaxed">
                🇦🇲 {grade.msgHy}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="rounded-xl bg-[#511120] border border-[#7A2A3B] px-5 py-4 text-center">
                <p className="text-xs text-[#E5B95C]">Aciertos</p>
                <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-white mt-1">
                  {correctTotal}/{QUIZ_QUESTIONS.length}
                </p>
              </div>
              <div className="rounded-xl bg-[#511120] border border-[#7A2A3B] px-5 py-4 text-center">
                <p className="text-xs text-[#E5B95C]">Porcentaje</p>
                <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-white mt-1">
                  {percentage}%
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D45816] text-white text-sm font-medium hover:bg-[#B8480E] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Repetir el Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('resultados')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#8A3948] text-[#FBF7F1] text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Ver todos los resultados</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Recommendations based on missed questions */}
        <div className="bg-white border border-[#E7D8C5] rounded-2xl p-6 sm:p-8 space-y-4">
          <h3 className="font-display text-xl font-semibold text-[#3E0B16]">
            Qué te conviene repasar
          </h3>
          {missedTopics.length === 0 ? (
            <TranslateBlock
              es="¡Excelente! No cometiste ningún error en las 15 preguntas. Puedes pasar a la sección de Conversación para practicar tu expresión libre."
              hy="Գերազանց է։ 15 հարցերից ոչ մեկում սխալ չես արել։ Կարող ես անցնել «Conversación» բաժին՝ ազատ արտահայտվելու համար։"
              esClassName="text-sm text-[#1B5E20] font-medium"
              hintLabel
            />
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {missedTopics.map(([tagEs, tagHy]) => (
                <div
                  key={tagEs}
                  className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#3E0B16]">{tagEs}</p>
                    <p className="armenian-text text-xs text-[#6C5156] mt-0.5">🇦🇲 {tagHy}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(tagEs.includes('Vocabulario') ? 'vocabulario' : 'gramatica')
                    }
                    className="text-xs font-medium text-[#D45816] hover:text-[#5C1222] whitespace-nowrap cursor-pointer"
                  >
                    Repasar →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#D45816] tabular-nums">
            Evaluación · 15 preguntas · {answeredCount} / {QUIZ_QUESTIONS.length} respondidas
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3E0B16]">
            Quiz de comprensión, vocabulario y gramática
          </h2>
          <p className="text-sm sm:text-base text-[#563E42]">
            Pulsa cualquier pregunta, opción o explicación en español para ver su traducción al armenio.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setForceTranslate(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#5C1222] hover:border-[#C58F28] cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5 text-[#D45816]" />
            <span>Mostrar armenio</span>
          </button>
          <button
            type="button"
            onClick={() => setForceTranslate(false)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#6C5156] hover:text-[#3E0B16] cursor-pointer whitespace-nowrap"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>Ocultar</span>
          </button>
        </div>
      </div>

      {/* Question Number Strip */}
      <div className="flex flex-wrap gap-1.5">
        {QUIZ_QUESTIONS.map((item, idx) => {
          const ans = quizAnswers[item.id];
          const isCurr = idx === currentIdx;
          const ok = ans !== undefined && ans === item.correctIndex;
          const bad = ans !== undefined && ans !== item.correctIndex;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              className={`w-9 h-9 rounded-lg border font-mono text-xs tabular-nums font-medium transition-colors cursor-pointer ${
                isCurr
                  ? 'bg-[#5C1222] text-white border-[#5C1222]'
                  : ok
                    ? 'bg-[#EDF7EE] text-[#1B5E20] border-[#A5D6A7]'
                    : bad
                      ? 'bg-[#FDECEC] text-[#7F1D1D] border-[#EF9A9A]'
                      : 'bg-white text-[#6C5156] border-[#E7D8C5] hover:border-[#C58F28]'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Active Question Card */}
      <article className="bg-white border border-[#E7D8C5] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-2 text-xs text-[#8C6D62]">
          <span>
            Pregunta {currentIdx + 1} de {QUIZ_QUESTIONS.length} · {q.topicTag}
          </span>
          <span className="armenian-text text-[#7E1D31]">{q.topicTagHy}</span>
        </div>

        <TranslateBlock
          es={q.questionEs}
          hy={q.questionHy}
          forceOpen={forceTranslate}
          esClassName="font-display text-xl sm:text-2xl font-semibold text-[#3E0B16] leading-snug"
          hintLabel
        />

        {/* 4 Answer Options */}
        <div className="space-y-3">
          {q.options.map((opt, optIdx) => {
            const isPicked = chosen === optIdx;
            const isRight = optIdx === q.correctIndex;
            const letter = ['A', 'B', 'C', 'D'][optIdx];

            let cls =
              'bg-[#FCF9F4] border-[#E7D8C5] text-[#2B181B] hover:border-[#D45816] hover:bg-[#FFF6EB]';
            if (isAnswered) {
              if (isRight) cls = 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20] font-semibold';
              else if (isPicked) cls = 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]';
              else cls = 'bg-white border-[#EFE4D5] text-[#8C6D62]';
            }

            return (
              <button
                key={letter}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelect(optIdx)}
                className={`w-full text-left rounded-xl border px-4 py-3.5 transition-colors flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${cls}`}
              >
                <span className="font-mono text-xs font-semibold w-7 h-7 rounded-lg bg-white border border-[#DFCBB3] text-[#5C1222] flex items-center justify-center shrink-0 mt-0.5">
                  {letter}
                </span>
                <div className="flex-1">
                  <span className="block text-base leading-snug">{opt.es}</span>
                  {(forceTranslate || isAnswered) && (
                    <span className="armenian-text block text-xs text-[#6C5156] mt-1 font-normal">
                      🇦🇲 {opt.hy}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback + Explanation */}
        {isAnswered && (
          <div
            className={`rounded-xl border p-4 sm:p-5 space-y-2.5 ${
              isCorrect
                ? 'bg-[#F3FAF4] border-[#B7DFB9]'
                : 'bg-[#FFF3F3] border-[#F2C2C2]'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              {isCorrect ? (
                <span className="inline-flex items-center gap-1.5 text-[#1B5E20]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>¡Correcto! · Ճիշտ պատասխան</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[#7F1D1D]">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Incorrecto · Սխալ պատասխան</span>
                </span>
              )}
            </div>

            <TranslateBlock
              es={q.explanationEs}
              hy={q.explanationHy}
              forceOpen={forceTranslate}
              esClassName="text-sm text-[#2B181B] leading-relaxed"
              hintLabel
              compact
            />
          </div>
        )}

        {/* Navigation Controls */}
        <div className="pt-4 border-t border-[#EFE4D5] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="px-4 py-2 rounded-lg border border-[#DFCBB3] text-xs font-medium text-[#5C1222] hover:bg-[#FAF3E8] disabled:opacity-40 cursor-pointer"
          >
            ← Anterior
          </button>

          <div className="flex items-center gap-2.5">
            {currentIdx + 1 < QUIZ_QUESTIONS.length ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="px-5 py-2.5 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors cursor-pointer"
              >
                Siguiente pregunta →
              </button>
            ) : (
              <button
                type="button"
                onClick={onFinishQuiz}
                className="px-5 py-2.5 rounded-lg bg-[#D45816] text-white text-xs font-medium hover:bg-[#B8480E] transition-colors cursor-pointer"
              >
                Ver evaluación final ({answeredCount}/{QUIZ_QUESTIONS.length})
              </button>
            )}
          </div>
        </div>
      </article>
    </section>
  );
};
