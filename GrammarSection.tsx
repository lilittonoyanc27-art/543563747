import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import { GRAMMAR_TOPICS } from './grammarData';
import { TranslateBlock } from './TranslateBlock';
import { MistakeRecord } from './types';

interface GrammarSectionProps {
  initialTopicId?: string;
  completedExercises: Record<string, boolean>;
  onCompleteExercise: (exerciseId: string, correct: boolean, mistake?: MistakeRecord) => void;
}

export const GrammarSection: React.FC<GrammarSectionProps> = ({
  initialTopicId,
  completedExercises,
  onCompleteExercise,
}) => {
  const [selectedId, setSelectedId] = useState<string>(initialTopicId || GRAMMAR_TOPICS[0].id);
  const [forceTranslate, setForceTranslate] = useState<boolean | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  React.useEffect(() => {
    if (initialTopicId) {
      setSelectedId(initialTopicId);
    }
  }, [initialTopicId]);

  const activeIndex = Math.max(
    0,
    GRAMMAR_TOPICS.findIndex((t) => t.id === selectedId)
  );
  const topic = GRAMMAR_TOPICS[activeIndex];

  const handleSelectOption = (
    exerciseId: string,
    optionIdx: number,
    correctIdx: number,
    promptEs: string,
    promptHy: string,
    options: string[],
    explanationEs: string,
    explanationHy: string
  ) => {
    setSelectedAnswers((prev) => ({ ...prev, [exerciseId]: optionIdx }));
    const isCorrect = optionIdx === correctIdx;
    const mistake: MistakeRecord | undefined = isCorrect
      ? undefined
      : {
          id: `gram-${exerciseId}`,
          source: 'gramatica',
          sourceLabel: `Gramática · ${topic.title}`,
          promptEs,
          promptHy,
          yourAnswer: options[optionIdx],
          correctAnswer: options[correctIdx],
          explanationEs,
          explanationHy,
        };
    onCompleteExercise(exerciseId, isCorrect, mistake);
  };

  const totalExercises = GRAMMAR_TOPICS.reduce((acc, t) => acc + t.exercises.length, 0);
  const solvedCount = Object.values(completedExercises).filter(Boolean).length;

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#D45816] tabular-nums">
            11 temas esenciales · {solvedCount} / {totalExercises} mini-ejercicios acertados
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3E0B16]">
            Gramática aplicada y observaciones
          </h2>
          <p className="text-sm sm:text-base text-[#563E42] leading-relaxed">
            Pulsa cualquier explicación o ejemplo en español para abrir su traducción al armenio y practica con los ejercicios cortos de cada tema.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setForceTranslate(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#5C1222] hover:border-[#C58F28] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#D45816]" />
            <span>Mostrar armenio</span>
          </button>
          <button
            type="button"
            onClick={() => setForceTranslate(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#6C5156] hover:text-[#3E0B16] transition-colors whitespace-nowrap cursor-pointer"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>Ocultar armenio</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Topic Navigator + Detail Panel */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Topic Index */}
        <aside className="lg:col-span-4 bg-white border border-[#E7D8C5] rounded-2xl overflow-hidden">
          <div className="px-4 py-3 bg-[#FAF3E8] border-b border-[#E7D8C5] flex items-center gap-2 text-xs font-medium text-[#5C1222]">
            <BookOpen className="w-4 h-4 text-[#D45816]" />
            <span>Índice de temas</span>
          </div>
          <nav className="divide-y divide-[#F0E5D7] max-h-[340px] lg:max-h-[720px] overflow-y-auto custom-scroll">
            {GRAMMAR_TOPICS.map((item) => {
              const isSelected = item.id === topic.id;
              const allTopicDone = item.exercises.every((ex) => completedExercises[ex.id]);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setForceTranslate(null);
                  }}
                  className={`w-full text-left px-4 py-3.5 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#5C1222] text-white'
                      : 'bg-white text-[#2B181B] hover:bg-[#FCF8F2]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#E5B95C]' : 'text-[#D45816]'
                        }`}
                      >
                        {item.number}.
                      </span>
                      <span className="text-sm font-medium leading-snug">{item.title}</span>
                    </div>
                    <p
                      className={`armenian-text text-xs mt-1 truncate ${
                        isSelected ? 'text-[#F6E6C2]' : 'text-[#6C5156]'
                      }`}
                    >
                      {item.titleHy}
                    </p>
                  </div>

                  {allTopicDone && (
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isSelected ? 'text-[#E5B95C]' : 'text-[#9E6B13]'
                      }`}
                      aria-label="Completado"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Topic Content */}
        <article className="lg:col-span-8 bg-white border border-[#E7D8C5] rounded-2xl p-6 sm:p-8 space-y-8">
          {/* Topic Title */}
          <div className="space-y-3 pb-6 border-b border-[#EFE4D5]">
            <div className="flex items-center gap-2 text-xs text-[#8C6D62]">
              <span className="font-mono tabular-nums text-[#D45816]">Tema {topic.number}</span>
              <span aria-hidden="true">·</span>
              <span>Nivel {topic.level}</span>
            </div>

            <TranslateBlock
              es={topic.title}
              hy={topic.titleHy}
              forceOpen={forceTranslate}
              esClassName="font-display text-2xl sm:text-3xl font-semibold text-[#3E0B16]"
              hintLabel
            />

            <TranslateBlock
              es={topic.summaryEs}
              hy={topic.summaryHy}
              forceOpen={forceTranslate}
              esClassName="text-base text-[#3D2529] leading-relaxed"
            />
          </div>

          {/* Explanation Blocks */}
          <div className="space-y-6">
            {topic.blocks.map((block, idx) => (
              <div key={idx} className="space-y-2">
                <TranslateBlock
                  es={block.headingEs}
                  hy={block.headingHy}
                  forceOpen={forceTranslate}
                  esClassName="font-display text-lg font-semibold text-[#5C1222]"
                  compact
                />
                <TranslateBlock
                  es={block.bodyEs}
                  hy={block.bodyHy}
                  forceOpen={forceTranslate}
                  esClassName="text-base text-[#241316] leading-relaxed"
                />
              </div>
            ))}
          </div>

          {/* Optional Conjugation Table */}
          {topic.table && (
            <div className="overflow-x-auto rounded-xl border border-[#E7D8C5]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#FAF3E8] text-[#5C1222] text-xs font-semibold border-b border-[#E7D8C5]">
                  <tr>
                    {topic.table.headers.map((h) => (
                      <th key={h} className="px-4 py-3 whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E5D7]">
                  {topic.table.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FCF9F4]">
                      <td className="px-4 py-2.5 font-medium text-[#3E0B16]">{row.col1}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-[#D45816]">{row.col2}</td>
                      {row.col3 && (
                        <td className="px-4 py-2.5 text-[#4F383C]">{row.col3}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Examples from Video & Context */}
          <div className="space-y-3 pt-2 border-t border-[#EFE4D5]">
            <h3 className="font-display text-lg font-semibold text-[#3E0B16]">
              Ejemplos clave
            </h3>
            <div className="space-y-2.5">
              {topic.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#FCF9F4] border border-[#EDE1D0] px-4 py-3"
                >
                  <TranslateBlock
                    es={ex.es}
                    hy={ex.hy}
                    forceOpen={forceTranslate}
                    withAudio
                    esClassName="text-base font-medium text-[#241316] leading-relaxed"
                    compact
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Mini-Exercises */}
          <div className="space-y-4 pt-4 border-t border-[#EFE4D5]">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#3E0B16]">
                Mini-práctica interactiva
              </h3>
              <p className="text-xs text-[#6C5156] mt-0.5">
                Elige la respuesta correcta · Pulsa el enunciado para ver la traducción al armenio
              </p>
            </div>

            <div className="space-y-4">
              {topic.exercises.map((ex, idx) => {
                const chosen = selectedAnswers[ex.id];
                const answered = chosen !== undefined;
                const isCorrect = answered && chosen === ex.correctIndex;

                return (
                  <div
                    key={ex.id}
                    className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-4 sm:p-5 space-y-3.5"
                  >
                    <TranslateBlock
                      es={`${idx + 1}. ${ex.promptEs}`}
                      hy={ex.promptHy}
                      forceOpen={forceTranslate}
                      esClassName="text-base font-medium text-[#3E0B16]"
                      compact
                    />

                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {ex.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isRightOpt = optIdx === ex.correctIndex;

                        let styleClass =
                          'bg-white border-[#DFCBB3] text-[#2B181B] hover:border-[#D45816] hover:bg-[#FFF9F2]';
                        if (answered) {
                          if (isRightOpt) {
                            styleClass =
                              'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20] font-semibold';
                          } else if (isPicked && !isRightOpt) {
                            styleClass =
                              'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D] font-medium';
                          } else {
                            styleClass = 'bg-white/60 border-[#E7D8C5] text-[#8C6D62]';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              handleSelectOption(
                                ex.id,
                                optIdx,
                                ex.correctIndex,
                                ex.promptEs,
                                ex.promptHy,
                                ex.options,
                                ex.explanationEs,
                                ex.explanationHy
                              )
                            }
                            className={`text-left px-4 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${styleClass}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div
                        className={`rounded-lg px-4 py-3 border text-sm space-y-1.5 ${
                          isCorrect
                            ? 'bg-[#F3FAF4] border-[#B7DFB9] text-[#1B5E20]'
                            : 'bg-[#FFF3F3] border-[#F2C2C2] text-[#7F1D1D]'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-semibold text-xs">
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <span>¡Correcto! · Ճիշտ է</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 shrink-0" />
                              <span>Respuesta correcta: {ex.options[ex.correctIndex]}</span>
                            </>
                          )}
                        </div>
                        <TranslateBlock
                          es={ex.explanationEs}
                          hy={ex.explanationHy}
                          forceOpen={forceTranslate}
                          esClassName="text-xs leading-relaxed text-[#2B181B]"
                          compact
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Previous / Next Topic Footer */}
          <div className="pt-4 border-t border-[#EFE4D5] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => {
                setSelectedId(GRAMMAR_TOPICS[activeIndex - 1].id);
                setForceTranslate(null);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#DFCBB3] text-xs font-medium text-[#5C1222] hover:bg-[#FAF3E8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Tema anterior</span>
            </button>

            <span className="font-mono text-xs tabular-nums text-[#8C6D62]">
              {activeIndex + 1} / {GRAMMAR_TOPICS.length}
            </span>

            <button
              type="button"
              disabled={activeIndex === GRAMMAR_TOPICS.length - 1}
              onClick={() => {
                setSelectedId(GRAMMAR_TOPICS[activeIndex + 1].id);
                setForceTranslate(null);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Siguiente tema</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
