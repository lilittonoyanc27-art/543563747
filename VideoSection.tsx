import React, { useState } from 'react';
import { ExternalLink, Sparkles, ArrowRight, PlayCircle } from 'lucide-react';
import { MAIN_IDEA, REEL_EMBED_URL, REEL_URL } from './lessonData';
import { SubtitlesWorkspace } from './SubtitlesSection';
import { TranslateBlock } from './TranslateBlock';
import { SectionId } from './types';

interface VideoSectionProps {
  syncTime: number;
  setSyncTime: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  onNavigate: (section: SectionId) => void;
}

const VALUE_STOPS = [
  {
    placeEs: 'Supermercado',
    placeHy: 'Սուպերմարկետ',
    price: '1,30 – 1,50 €',
    timeSec: 0,
    timeLabel: '0:00',
    heightPct: 34,
  },
  {
    placeEs: 'Gimnasio',
    placeHy: 'Մարզասրահ',
    price: '2 – 3 €',
    timeSec: 6.5,
    timeLabel: '0:06',
    heightPct: 52,
  },
  {
    placeEs: 'Aeropuerto',
    placeHy: 'Օդանավակայան',
    price: '4 – 6 €',
    timeSec: 12,
    timeLabel: '0:12',
    heightPct: 74,
  },
  {
    placeEs: 'Avión',
    placeHy: 'Ինքնաթիռ',
    price: '10 pavos',
    timeSec: 17,
    timeLabel: '0:17',
    heightPct: 100,
  },
];

export const VideoSection: React.FC<VideoSectionProps> = ({
  syncTime,
  setSyncTime,
  isPlaying,
  setIsPlaying,
  onNavigate,
}) => {
  const [embedLoaded, setEmbedLoaded] = useState(false);

  const handleJumpToStop = (sec: number) => {
    setSyncTime(sec);
    setIsPlaying(true);
  };

  return (
    <div className="space-y-10">
      {/* Editorial Hero Banner */}
      <section className="rounded-2xl bg-[#3E0B16] text-[#FBF7F1] p-6 sm:p-8 lg:p-10 relative overflow-hidden">
        {/* Subtle decorative warm gold arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 260"
          className="pointer-events-none absolute -right-12 -top-12 w-72 h-72 opacity-15"
        >
          <circle cx="260" cy="120" r="110" fill="none" stroke="#E5B95C" strokeWidth="1.5" />
          <circle cx="260" cy="120" r="155" fill="none" stroke="#D45816" strokeWidth="1" />
        </svg>

        <div className="relative grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#E5B95C]">
              <span>Nivel B1–B2–C1</span>
              <span aria-hidden="true">·</span>
              <span>Español y Armenio</span>
              <span aria-hidden="true">·</span>
              <span>Lección audiovisual</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] text-white">
              ¿Cuánto vales realmente?
            </h1>

            <div className="space-y-1">
              <p className="text-base sm:text-lg text-[#F6E6C2] font-medium">
                El valor personal y la importancia del entorno
              </p>
              <p className="armenian-text text-sm sm:text-base text-[#E9D5C3]">
                🇦🇲 Սեփական արժեքը և շրջապատի կարևորությունը
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#bloque-video"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D45816] text-white text-sm font-medium hover:bg-[#B8480E] transition-colors whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Ver vídeo y subtítulos</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('vocabulario')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#8A3948] text-[#FBF7F1] text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Explorar vocabulario</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Core Lesson Idea Card */}
          <div className="lg:col-span-5 rounded-xl bg-[#511120] border border-[#7A2A3B] p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#E5B95C]">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Idea principal de la lección</span>
            </div>
            <p className="font-display text-lg text-white leading-snug">
              «{MAIN_IDEA.es}»
            </p>
            <p className="armenian-text text-sm text-[#F6E6C2] leading-relaxed pt-1 border-t border-[#6F2233]">
              🇦🇲 {MAIN_IDEA.hy}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Bottle Value Analogy Strip */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#3E0B16]">
              La analogía de la botella de agua
            </h2>
            <p className="text-sm text-[#6C5156] mt-0.5">
              Misma botella, mismo agua, diferente entorno, diferente precio. Pulsa un lugar para saltar a ese momento.
            </p>
          </div>
          <span className="armenian-text text-xs text-[#7E1D31]">
            🇦🇲 Նույն շիշը, տարբեր միջավայր, տարբեր գին
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {VALUE_STOPS.map((stop, idx) => {
            const isCurrentRange =
              syncTime >= stop.timeSec &&
              (idx === VALUE_STOPS.length - 1 || syncTime < VALUE_STOPS[idx + 1].timeSec);

            return (
              <button
                key={stop.placeEs}
                type="button"
                onClick={() => handleJumpToStop(stop.timeSec)}
                className={`group text-left rounded-xl p-4 border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-3 ${
                  isCurrentRange
                    ? 'bg-[#FFF5E6] border-[#D45816] shadow-sm'
                    : 'bg-white border-[#E7D8C5] hover:border-[#C58F28] hover:bg-[#FCF8F2]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#3E0B16] text-[15px]">{stop.placeEs}</p>
                    <p className="armenian-text text-xs text-[#6C5156] mt-0.5">{stop.placeHy}</p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#8C6D62]">
                    {stop.timeLabel}
                  </span>
                </div>

                {/* Custom crystal bottle SVG + value bar */}
                <div className="flex items-end justify-between gap-3 pt-1">
                  <svg
                    viewBox="0 0 36 64"
                    className="w-8 h-14 shrink-0"
                    aria-hidden="true"
                  >
                    <rect x="13" y="3" width="10" height="5" rx="2" fill="#C58F28" />
                    <path
                      d="M14 8 L22 8 L24 18 C27 21 28 24 28 29 L28 56 C28 59 25.5 61 22.5 61 L13.5 61 C10.5 61 8 59 8 56 L8 29 C8 24 9 21 12 18 Z"
                      fill="#FBF7F1"
                      stroke="#5C1222"
                      strokeWidth="1.75"
                    />
                    <path
                      d={`M10 ${60 - stop.heightPct * 0.34} L26 ${60 - stop.heightPct * 0.34} L26 56 C26 58 24.5 59.5 22.5 59.5 L13.5 59.5 C11.5 59.5 10 58 10 56 Z`}
                      fill={idx === 3 ? '#D45816' : '#E5B95C'}
                      opacity="0.85"
                    />
                  </svg>

                  <div className="flex-1 space-y-1.5">
                    <p className="font-mono text-sm sm:text-base font-semibold tabular-nums text-[#5C1222]">
                      {stop.price}
                    </p>
                    <div className="w-full h-1.5 rounded-full bg-[#EFE4D5] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#C58F28] to-[#D45816] transition-all duration-300"
                        style={{ width: `${stop.heightPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Video Player + Synced Subtitles Two-Zone Stage */}
      <section id="bloque-video" className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Instagram Reel Embed */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#E7D8C5] rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#FAF3E8] border-b border-[#E7D8C5] flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#3E0B16]">
                  Vídeo original
                </h2>
                <p className="text-xs text-[#6C5156]">Instagram Reel · 1:11</p>
              </div>
              <a
                href={REEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Abrir en Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-4 bg-[#26080F] flex justify-center">
              <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-xl overflow-hidden bg-[#1A050A] border border-[#511120]">
                {!embedLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#F6E6C2] gap-3">
                    <PlayCircle className="w-10 h-10 text-[#E5B95C]" />
                    <p className="text-sm font-medium">Cargando vídeo de Instagram...</p>
                    <p className="armenian-text text-xs text-[#D6BCA7]">
                      Տեսանյութը բեռնվում է...
                    </p>
                  </div>
                )}
                <iframe
                  src={REEL_EMBED_URL}
                  title="¿Cuánto vales realmente? — Instagram Reel"
                  className="relative z-10 w-full h-full border-0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                  onLoad={() => setEmbedLoaded(true)}
                />
              </div>
            </div>

            <div className="px-5 py-4 bg-[#FAF3E8] border-t border-[#E7D8C5]">
              <TranslateBlock
                es="Consejo: si Instagram restringe los controles externos en tu navegador, pulsa «Sincronizar» en los subtítulos justo al iniciar el vídeo, o escucha cada frase directamente con el botón de audio."
                hy="Խորհուրդ․ եթե Instagram-ը սահմանափակում է արտաքին կառավարումը, սեղմիր «Sincronizar» ենթագրերի վահանակում՝ տեսանյութը միացնելուն պես, կամ լսիր ամեն արտահայտություն ձայնային կոճակով։"
                esClassName="text-xs text-[#6C5156] leading-relaxed"
                compact
                hintLabel
              />
            </div>
          </div>
        </div>

        {/* Right: Live Synced Subtitles right beside / below video */}
        <div className="lg:col-span-7">
          <SubtitlesWorkspace
            compact
            syncTime={syncTime}
            setSyncTime={setSyncTime}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
        </div>
      </section>
    </div>
  );
};
