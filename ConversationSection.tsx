import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  MessageSquareQuote,
  ChevronDown,
  ChevronUp,
  PenLine,
} from 'lucide-react';
import { CONVERSATION_PROMPTS, CONVERSATION_CONNECTORS } from './lessonData';
import { TranslateBlock } from './TranslateBlock';

interface ConversationSectionProps {
  notes: Record<number, string>;
  onSaveNote: (questionId: number, text: string) => void;
}

type LevelFilter = 'todas' | 'B1' | 'B2' | 'C1';

export const ConversationSection: React.FC<ConversationSectionProps> = ({
  notes,
  onSaveNote,
}) => {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('todas');
  const [forceTranslate, setForceTranslate] = useState<boolean | null>(null);
  const [openSamples, setOpenSamples] = useState<Record<number, boolean>>({});
  const [openNotes, setOpenNotes] = useState<Record<number, boolean>>({});

  const filtered =
    levelFilter === 'todas'
      ? CONVERSATION_PROMPTS
      : CONVERSATION_PROMPTS.filter((p) => p.level === levelFilter);

  const toggleSample = (id: number) => {
    setOpenSamples((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleNote = (id: number) => {
    setOpenNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const writtenCount = Object.values(notes).filter((v) => v.trim().length > 0).length;

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#D45816] tabular-nums">
            16 preguntas de debate · B1–B2–C1 · {writtenCount} reflexiones escritas
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3E0B16]">
            Conversación y reflexión personal
          </h2>
          <p className="text-sm sm:text-base text-[#563E42] leading-relaxed">
            Pulsa cualquier pregunta en español para revelar su traducción al armenio, escucha modelos de respuesta B1–B2 y redacta tus propias ideas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setForceTranslate(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#5C1222] hover:border-[#C58F28] cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5 text-[#D45816]" />
            <span>Mostrar traducciones</span>
          </button>
          <button
            type="button"
            onClick={() => setForceTranslate(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#6C5156] hover:text-[#3E0B16] cursor-pointer whitespace-nowrap"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>Ocultar</span>
          </button>
        </div>
      </div>

      {/* Useful Speaking Connectors */}
      <div className="bg-white border border-[#E7D8C5] rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-[#3E0B16]">
            Conectores útiles para responder en español
          </h3>
          <span className="armenian-text text-xs text-[#7E1D31]">
            🇦🇲 Օգտակար արտահայտություններ · Pulsa para traducir
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {CONVERSATION_CONNECTORS.map((c, i) => (
            <div
              key={i}
              className="rounded-xl bg-[#FCF9F4] border border-[#EDE1D0] px-3.5 py-2.5"
            >
              <TranslateBlock
                es={c.es}
                hy={c.hy}
                forceOpen={forceTranslate}
                esClassName="text-sm font-medium text-[#5C1222]"
                compact
              />
            </div>
          ))}
        </div>
      </div>

      {/* Level Filter */}
      <div className="flex items-center gap-1 p-1 bg-[#F3E9DB] rounded-xl w-fit">
        {(['todas', 'B1', 'B2', 'C1'] as LevelFilter[]).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              levelFilter === lvl
                ? 'bg-white text-[#3E0B16] shadow-xs'
                : 'text-[#6C5156] hover:text-[#3E0B16]'
            }`}
          >
            {lvl === 'todas' ? 'Todas (16)' : `Nivel ${lvl}`}
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((item) => {
          const sampleOpen = !!openSamples[item.id];
          const noteOpen = !!openNotes[item.id];
          const savedNote = notes[item.id] || '';

          return (
            <article
              key={item.id}
              className="bg-white border border-[#E7D8C5] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#8C6D62]">
                  <span className="font-mono tabular-nums text-[#D45816]">
                    Pregunta {String(item.id).padStart(2, '0')}
                  </span>
                  <span>Nivel {item.level}</span>
                </div>

                <TranslateBlock
                  es={item.questionEs}
                  hy={item.questionHy}
                  forceOpen={forceTranslate}
                  withAudio
                  esClassName="font-display text-lg sm:text-xl font-semibold text-[#3E0B16] leading-snug"
                  hintLabel
                />
              </div>

              <div className="space-y-3 pt-3 border-t border-[#F0E5D7]">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleSample(item.id)}
                    aria-expanded={sampleOpen}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF3E8] border border-[#E7D8C5] text-xs font-medium text-[#5C1222] hover:border-[#C58F28] transition-colors cursor-pointer"
                  >
                    <MessageSquareQuote className="w-3.5 h-3.5 text-[#D45816]" />
                    <span>Ejemplo B1–B2</span>
                    {sampleOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleNote(item.id)}
                    aria-expanded={noteOpen}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      savedNote.trim()
                        ? 'bg-[#5C1222] text-white border-[#5C1222]'
                        : 'bg-white text-[#6C5156] border-[#E7D8C5] hover:text-[#3E0B16]'
                    }`}
                  >
                    <PenLine className="w-3.5 h-3.5" />
                    <span>{savedNote.trim() ? 'Mi respuesta guardada' : 'Escribir mi idea'}</span>
                  </button>
                </div>

                {sampleOpen && (
                  <div className="rounded-xl bg-[#FCF9F4] border border-[#EDE1D0] p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-[#9E6B13]">
                      Ejemplo orientativo (pulsa para ver en armenio):
                    </p>
                    <TranslateBlock
                      es={item.sampleAnswerEs}
                      hy={item.sampleAnswerHy}
                      forceOpen={forceTranslate}
                      withAudio
                      esClassName="text-sm text-[#2B181B] leading-relaxed"
                      compact
                    />
                  </div>
                )}

                {noteOpen && (
                  <div className="space-y-1.5">
                    <label htmlFor={`note-${item.id}`} className="sr-only">
                      Tu respuesta escrita en español
                    </label>
                    <textarea
                      id={`note-${item.id}`}
                      rows={3}
                      value={savedNote}
                      onChange={(e) => onSaveNote(item.id, e.target.value)}
                      placeholder="Escribe aquí tu respuesta o ideas en español..."
                      className="w-full rounded-xl bg-[#FBF7F1] border border-[#DFCBB3] px-3.5 py-2.5 text-sm text-[#2B181B] placeholder:text-[#9A8077] focus:border-[#D45816] focus:outline-none resize-y"
                    />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
