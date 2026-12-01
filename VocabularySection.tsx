import React, { useState } from 'react';
import {
  Search,
  Volume2,
  Check,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  Languages,
} from 'lucide-react';
import { VOCABULARY } from './lessonData';
import { speakSpanish, normalizeSpanish } from './audioUtils';
import { TranslateBlock } from './TranslateBlock';

interface VocabularySectionProps {
  learnedIds: string[];
  onToggleLearned: (id: string) => void;
}

type VocabFilter = 'todos' | 'verbo' | 'sustantivo' | 'expresion' | 'aprendidos';

const FILTER_LABELS: { id: VocabFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'verbo', label: 'Verbos' },
  { id: 'sustantivo', label: 'Sustantivos' },
  { id: 'expresion', label: 'Expresiones' },
  { id: 'aprendidos', label: 'Aprendidos' },
];

const CATEGORY_TEXT: Record<string, string> = {
  verbo: 'Verbo',
  sustantivo: 'Sustantivo',
  expresion: 'Expresión',
};

export const VocabularySection: React.FC<VocabularySectionProps> = ({
  learnedIds,
  onToggleLearned,
}) => {
  const [filter, setFilter] = useState<VocabFilter>('todos');
  const [query, setQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [expandedExamples, setExpandedExamples] = useState<Record<string, boolean>>({});
  const [forceExamplesHy, setForceExamplesHy] = useState<boolean | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExamples = (id: string) => {
    setExpandedExamples((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAll = () => {
    const next: Record<string, boolean> = {};
    VOCABULARY.forEach((v) => {
      next[v.id] = true;
    });
    setRevealedIds(next);
    setForceExamplesHy(true);
  };

  const hideAll = () => {
    setRevealedIds({});
    setForceExamplesHy(false);
  };

  const handleSpeak = (e: React.MouseEvent, id: string, text: string) => {
    e.stopPropagation();
    setSpeakingId(id);
    speakSpanish(text, 0.9, () => setSpeakingId(null));
  };

  const filtered = VOCABULARY.filter((item) => {
    if (filter === 'aprendidos' && !learnedIds.includes(item.id)) return false;
    if (
      (filter === 'verbo' || filter === 'sustantivo' || filter === 'expresion') &&
      item.category !== filter
    ) {
      return false;
    }
    if (!query.trim()) return true;
    const q = normalizeSpanish(query);
    return (
      normalizeSpanish(item.term).includes(q) ||
      normalizeSpanish(item.explanationEs).includes(q) ||
      item.hy.toLowerCase().includes(query.toLowerCase())
    );
  });

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#D45816] tabular-nums">
            Diccionario interactivo · {learnedIds.length} de {VOCABULARY.length} expresiones aprendidas
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3E0B16]">
            Vocabulario clave del vídeo
          </h2>
          <p className="text-sm sm:text-[15px] text-[#6C5156] leading-relaxed">
            Pulsa cada palabra, explicación o ejemplo en español para revelar su traducción al armenio. Marca las expresiones que ya dominas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={revealAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#5C1222] hover:border-[#C58F28] hover:bg-[#FFF9EE] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#D45816]" />
            <span>Mostrar traducciones</span>
          </button>
          <button
            type="button"
            onClick={hideAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#6C5156] hover:text-[#3E0B16] hover:bg-[#F5ECE0] transition-colors whitespace-nowrap cursor-pointer"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>Ocultar todas</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#F3E9DB] rounded-xl overflow-x-auto custom-scroll">
          {FILTER_LABELS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === f.id
                  ? 'bg-white text-[#3E0B16] shadow-xs'
                  : 'text-[#6C5156] hover:text-[#3E0B16]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative md:w-72">
          <Search className="w-4 h-4 text-[#8C6D62] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar palabra o significado..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-white border border-[#E7D8C5] text-[#2B181B] placeholder:text-[#9A8077] focus:border-[#D45816] focus:outline-none"
          />
        </div>
      </div>

      {/* Vocabulary Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E7D8C5] rounded-2xl p-10 text-center space-y-2">
          <p className="text-base font-medium text-[#3E0B16]">
            No hay elementos en esta selección.
          </p>
          <p className="armenian-text text-sm text-[#6C5156]">
            🇦🇲 Այս ընտրության մեջ բառեր չկան։
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const isRevealed = !!revealedIds[item.id];
            const isLearned = learnedIds.includes(item.id);
            const showExamples = !!expandedExamples[item.id];
            const isSpeaking = speakingId === item.id;

            return (
              <article
                key={item.id}
                className={`rounded-2xl border p-5 sm:p-6 transition-colors flex flex-col justify-between gap-4 ${
                  isLearned
                    ? 'bg-[#FFFDF8] border-[#C58F28]'
                    : 'bg-white border-[#E7D8C5]'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Top metadata + audio + learned button */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 flex-1">
                      <p className="text-xs text-[#8C6D62]">
                        {CATEGORY_TEXT[item.category]}
                        {isLearned && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span className="text-[#9E6B13] font-medium">Aprendido</span>
                          </>
                        )}
                      </p>

                      {/* Clickable Term */}
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        aria-expanded={isRevealed}
                        className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D45816] rounded-md"
                      >
                        <h3 className="font-display text-xl font-semibold text-[#3E0B16] group-hover:text-[#D45816] transition-colors">
                          {item.term}
                        </h3>
                        {!isRevealed && (
                          <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#8C6D62] group-hover:text-[#D45816]">
                            <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Pulsa para traducir al armenio</span>
                          </span>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => handleSpeak(e, item.id, item.term)}
                        aria-label={`Escuchar ${item.term}`}
                        title="Escuchar pronunciación"
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                          isSpeaking
                            ? 'bg-[#D45816] text-white border-[#D45816]'
                            : 'bg-[#FBF7F1] text-[#5C1222] border-[#E7D8C5] hover:bg-[#F3E9DB]'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleLearned(item.id)}
                        aria-pressed={isLearned}
                        title={isLearned ? 'Quitar de aprendidos' : 'Marcar como aprendido'}
                        className={`h-9 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                          isLearned
                            ? 'bg-[#5C1222] text-white border-[#5C1222]'
                            : 'bg-white text-[#5C1222] border-[#E7D8C5] hover:border-[#C58F28]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{isLearned ? 'Dominado' : 'Aprender'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Revealed Armenian translation */}
                  {isRevealed && (
                    <div
                      onClick={() => toggleReveal(item.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleReveal(item.id);
                        }
                      }}
                      className="rounded-xl bg-[#FAF1E2] border border-[#E5CFA9] px-4 py-2.5 cursor-pointer"
                    >
                      <p className="armenian-text text-base font-semibold text-[#5C1222]">
                        🇦🇲 {item.hy}
                      </p>
                    </div>
                  )}

                  {/* Clickable Explanation */}
                  <TranslateBlock
                    es={item.explanationEs}
                    hy={item.explanationHy}
                    forceOpen={forceExamplesHy}
                    esClassName="text-sm text-[#4F383C] leading-relaxed"
                    compact
                  />
                </div>

                {/* Examples Accordion (3 examples per word) */}
                <div className="pt-3 border-t border-[#F0E5D7]">
                  <button
                    type="button"
                    onClick={() => toggleExamples(item.id)}
                    aria-expanded={showExamples}
                    className="w-full flex items-center justify-between text-xs font-medium text-[#7E1D31] hover:text-[#D45816] transition-colors cursor-pointer py-1"
                  >
                    <span>
                      {showExamples
                        ? 'Ocultar 3 ejemplos de uso'
                        : 'Ver 3 ejemplos de uso (pulsa cada frase para traducir)'}
                    </span>
                    {showExamples ? (
                      <ChevronUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    )}
                  </button>

                  {showExamples && (
                    <div className="mt-3 space-y-2.5">
                      {item.examples.map((ex, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-[#FCF9F4] border border-[#EDE1D0] px-3.5 py-2.5"
                        >
                          <TranslateBlock
                            es={`${idx + 1}. ${ex.es}`}
                            hy={ex.hy}
                            forceOpen={forceExamplesHy}
                            withAudio
                            esClassName="text-sm text-[#2B181B] leading-relaxed"
                            compact
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
