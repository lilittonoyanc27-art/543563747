import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Languages,
  Eye,
  EyeOff,
  Search,
  ListVideo,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { SUBTITLES, REEL_DURATION_SEC } from './lessonData';
import { SubtitleLine } from './types';
import { speakSpanish, stopSpanishSpeech, formatSeconds, normalizeSpanish } from './audioUtils';

interface SubtitlesWorkspaceProps {
  compact?: boolean;
  syncTime: number;
  setSyncTime: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
}

export const SubtitlesWorkspace: React.FC<SubtitlesWorkspaceProps> = ({
  compact = false,
  syncTime,
  setSyncTime,
  isPlaying,
  setIsPlaying,
}) => {
  const [openIds, setOpenIds] = useState<Record<number, boolean>>({});
  const [autoScroll, setAutoScroll] = useState(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const [query, setQuery] = useState('');

  const listRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Determine currently active subtitle from manual sync clock
  const activeLine: SubtitleLine =
    SUBTITLES.find((line) => syncTime >= line.startSec && syncTime < line.endSec) ||
    SUBTITLES[SUBTITLES.length - 1];

  // Timer tick when playing manual sync
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setSyncTime((prev) => {
        const next = prev + 0.25 * playbackRate;
        if (next >= REEL_DURATION_SEC) {
          setIsPlaying(false);
          return REEL_DURATION_SEC;
        }
        return next;
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [isPlaying, playbackRate, setSyncTime, setIsPlaying]);

  // Smooth auto-scroll within container when active subtitle changes
  useEffect(() => {
    if (!autoScroll || !isPlaying) return;
    const el = itemRefs.current[activeLine.id];
    const container = listRef.current;
    if (el && container) {
      const elTop = el.offsetTop;
      const elHeight = el.offsetHeight;
      const targetScroll = elTop - container.clientHeight / 2 + elHeight / 2;
      container.scrollTo({ top: Math.max(0, targetScroll), behavior: 'smooth' });
    }
  }, [activeLine.id, autoScroll, isPlaying]);

  useEffect(() => {
    return () => stopSpanishSpeech();
  }, []);

  const toggleLine = (id: number) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const showAll = () => {
    const next: Record<number, boolean> = {};
    SUBTITLES.forEach((s) => {
      next[s.id] = true;
    });
    setOpenIds(next);
  };

  const hideAll = () => {
    setOpenIds({});
  };

  const handleReplayPhrase = (e: React.MouseEvent, line: SubtitleLine) => {
    e.stopPropagation();
    setSyncTime(line.startSec);
    setSpeakingId(line.id);
    speakSpanish(line.es, 0.92, () => setSpeakingId(null));
  };

  const jumpRelative = (delta: number) => {
    const currentIndex = SUBTITLES.findIndex((s) => s.id === activeLine.id);
    const targetIndex = Math.min(Math.max(0, currentIndex + delta), SUBTITLES.length - 1);
    setSyncTime(SUBTITLES[targetIndex].startSec);
  };

  const filteredSubtitles = query.trim()
    ? SUBTITLES.filter(
        (line) =>
          normalizeSpanish(line.es).includes(normalizeSpanish(query)) ||
          line.hy.toLowerCase().includes(query.toLowerCase()) ||
          line.time.includes(query)
      )
    : SUBTITLES;

  const openCount = Object.values(openIds).filter(Boolean).length;

  return (
    <div className="bg-white border border-[#E7D8C5] rounded-2xl overflow-hidden">
      {/* Manual Sync Control Bar */}
      <div className="bg-[#FAF3E8] border-b border-[#E7D8C5] px-4 sm:px-6 py-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#3E0B16]">
              Sincronización de subtítulos
            </h3>
            <p className="armenian-text text-xs text-[#6C5156] mt-0.5">
              Ենթագրերի ձեռքով համաժամեցում · Pulsa cualquier frase para ver el armenio
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#5C1222] bg-white border border-[#E7D8C5] rounded-lg px-3 py-1.5">
            <span>{formatSeconds(syncTime)}</span>
            <span className="text-[#B89F8D]">/</span>
            <span className="text-[#6C5156]">{formatSeconds(REEL_DURATION_SEC)}</span>
          </div>
        </div>

        {/* Playback Controls + Range */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (syncTime >= REEL_DURATION_SEC) setSyncTime(0);
              setIsPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5C1222] text-white text-sm font-medium hover:bg-[#3E0B16] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pausar' : 'Sincronizar'}</span>
          </button>

          <button
            type="button"
            onClick={() => jumpRelative(-1)}
            aria-label="Frase anterior"
            title="Frase anterior"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#E7D8C5] text-[#5C1222] hover:bg-[#F3E9DB] transition-colors cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => jumpRelative(1)}
            aria-label="Frase siguiente"
            title="Frase siguiente"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#E7D8C5] text-[#5C1222] hover:bg-[#F3E9DB] transition-colors cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setSyncTime(0);
            }}
            aria-label="Reiniciar tiempo"
            title="Reiniciar a 0:00"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#E7D8C5] text-[#5C1222] hover:bg-[#F3E9DB] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Speed selector */}
          <div className="flex items-center bg-white border border-[#E7D8C5] rounded-lg p-0.5">
            {[0.75, 1, 1.25].map((speed) => (
              <button
                key={speed}
                type="button"
                onClick={() => setPlaybackRate(speed)}
                className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  playbackRate === speed
                    ? 'bg-[#D45816] text-white font-medium'
                    : 'text-[#6C5156] hover:text-[#3E0B16]'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>

          {/* Timeline Slider */}
          <div className="flex-1 min-w-[160px] flex items-center gap-2">
            <label htmlFor={compact ? 'sync-range-compact' : 'sync-range-full'} className="sr-only">
              Línea de tiempo de subtítulos
            </label>
            <input
              id={compact ? 'sync-range-compact' : 'sync-range-full'}
              type="range"
              min={0}
              max={REEL_DURATION_SEC}
              step={0.5}
              value={syncTime}
              onChange={(e) => setSyncTime(Number(e.target.value))}
              className="w-full accent-[#D45816] cursor-pointer h-2 rounded-lg"
            />
          </div>
        </div>

        {/* Utility Row: Show/Hide All + Auto-scroll + Optional Search */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 border-t border-[#EADBC8]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={showAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#5C1222] hover:border-[#C58F28] hover:bg-[#FFF9EE] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#D45816]" />
              <span>Mostrar traducciones</span>
            </button>
            <button
              type="button"
              onClick={hideAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#6C5156] hover:text-[#3E0B16] hover:bg-[#F5ECE0] transition-colors whitespace-nowrap cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Ocultar todas</span>
            </button>
            <button
              type="button"
              onClick={() => setAutoScroll((v) => !v)}
              aria-pressed={autoScroll}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                autoScroll
                  ? 'bg-[#5C1222] text-white border-[#5C1222]'
                  : 'bg-white text-[#6C5156] border-[#DFCBB3] hover:text-[#3E0B16]'
              }`}
            >
              <ListVideo className="w-3.5 h-3.5" />
              <span>Desplazamiento automático: {autoScroll ? 'Sí' : 'No'}</span>
            </button>
          </div>

          <span className="text-xs text-[#6C5156] tabular-nums">
            {openCount} / {SUBTITLES.length} traducciones abiertas
          </span>
        </div>

        {!compact && (
          <div className="relative">
            <Search className="w-4 h-4 text-[#8C6D62] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar en los subtítulos (español, armenio o tiempo)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg bg-white border border-[#E7D8C5] text-[#2B181B] placeholder:text-[#9A8077] focus:border-[#D45816] focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Active Phrase Spotlight */}
      <div className="bg-[#3E0B16] text-[#FBF7F1] px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#E5B95C]">
            <span className="font-mono tabular-nums">({activeLine.time})</span>
            <span aria-hidden="true">·</span>
            <span>Frase activa</span>
            <span aria-hidden="true">·</span>
            <span className="armenian-text">Ակտիվ արտահայտություն</span>
          </div>
          <p className="font-display text-base sm:text-lg text-white leading-snug">
            {activeLine.es}
          </p>
          {openIds[activeLine.id] && (
            <p className="armenian-text text-sm text-[#F6E6C2] pt-0.5">
              🇦🇲 {activeLine.hy}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => toggleLine(activeLine.id)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-[#FBF7F1] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-[#E5B95C]" />
            <span>{openIds[activeLine.id] ? 'Ocultar' : 'Traducir'}</span>
          </button>
          <button
            type="button"
            onClick={(e) => handleReplayPhrase(e, activeLine)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#D45816] hover:bg-[#B8480E] text-xs font-medium text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Repetir frase</span>
          </button>
        </div>
      </div>

      {/* Scrollable Subtitle Lines */}
      <div
        ref={listRef}
        className={`custom-scroll overflow-y-auto divide-y divide-[#EFE4D5] ${
          compact ? 'max-h-[540px]' : 'max-h-[680px]'
        }`}
      >
        {filteredSubtitles.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#6C5156]">
            No se encontraron frases con «{query}».
          </div>
        ) : (
          filteredSubtitles.map((line) => {
            const isActive = line.id === activeLine.id;
            const isOpen = !!openIds[line.id];
            const isSpeaking = speakingId === line.id;

            return (
              <div
                key={line.id}
                ref={(el) => {
                  itemRefs.current[line.id] = el;
                }}
                className={`px-4 sm:px-6 py-3.5 transition-colors duration-150 ${
                  isActive ? 'bg-[#FFF5E6]' : 'bg-white hover:bg-[#FCF8F2]'
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Timestamp click sets active sync position */}
                  <button
                    type="button"
                    onClick={() => setSyncTime(line.startSec)}
                    title="Ir a este momento"
                    className={`mt-0.5 shrink-0 font-mono text-xs tabular-nums px-2 py-1 rounded-md border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#5C1222] text-white border-[#5C1222]'
                        : 'bg-[#FBF7F1] text-[#6C5156] border-[#E7D8C5] hover:border-[#C58F28] hover:text-[#3E0B16]'
                    }`}
                  >
                    {line.time}
                  </button>

                  {/* Clickable Spanish line -> toggles Armenian translation */}
                  <button
                    type="button"
                    onClick={() => {
                      toggleLine(line.id);
                      setSyncTime(line.startSec);
                    }}
                    aria-expanded={isOpen}
                    className="flex-1 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D45816] rounded-md"
                  >
                    <p
                      className={`text-base leading-relaxed transition-colors ${
                        isActive
                          ? 'font-semibold text-[#3E0B16]'
                          : 'text-[#2B181B] group-hover:text-[#7E1D31]'
                      }`}
                    >
                      {line.es}
                    </p>

                    {isOpen && (
                      <div className="mt-2 rounded-lg bg-[#F7EFE3] border border-[#E6D3B5] px-3.5 py-2">
                        <p className="armenian-text text-[0.95rem] text-[#5C1222] leading-relaxed">
                          <span className="mr-1.5 select-none" aria-hidden="true">🇦🇲</span>
                          {line.hy}
                        </p>
                      </div>
                    )}
                  </button>

                  {/* Replay phrase audio button */}
                  <button
                    type="button"
                    onClick={(e) => handleReplayPhrase(e, line)}
                    aria-label="Escuchar y repetir esta frase"
                    title="Repetir frase en español"
                    className={`shrink-0 flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${
                      isSpeaking
                        ? 'bg-[#D45816] text-white border-[#D45816]'
                        : 'bg-[#FBF7F1] text-[#5C1222] border-[#E7D8C5] hover:bg-[#F3E9DB] hover:border-[#C58F28]'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

interface SubtitlesSectionProps {
  syncTime: number;
  setSyncTime: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  onGoToGrammarNotes: () => void;
}

export const SubtitlesSection: React.FC<SubtitlesSectionProps> = ({
  syncTime,
  setSyncTime,
  isPlaying,
  setIsPlaying,
  onGoToGrammarNotes,
}) => {
  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#D45816]">
            Transcripción completa · 24 líneas · B1–B2–C1
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3E0B16]">
            Subtítulos interactivos con traducción al armenio
          </h2>
          <p className="text-sm sm:text-[15px] text-[#6C5156] leading-relaxed">
            Haz clic sobre cualquier frase en español para abrir u ocultar su traducción al armenio, o pulsa el icono de audio para volver a escucharla.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToGrammarNotes}
          className="self-start md:self-auto px-4 py-2 rounded-lg border border-[#DFCBB3] bg-white text-xs font-medium text-[#5C1222] hover:bg-[#FAF3E8] hover:border-[#C58F28] transition-colors whitespace-nowrap cursor-pointer"
        >
          Ver observaciones sobre el texto →
        </button>
      </div>

      <SubtitlesWorkspace
        compact={false}
        syncTime={syncTime}
        setSyncTime={setSyncTime}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />
    </section>
  );
};
