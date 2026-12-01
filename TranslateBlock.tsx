import React, { useState, useEffect } from 'react';
import { Volume2, Languages } from 'lucide-react';
import { speakSpanish } from './audioUtils';

interface TranslateBlockProps {
  es: string;
  hy: string;
  forceOpen?: boolean | null;
  withAudio?: boolean;
  className?: string;
  esClassName?: string;
  hyClassName?: string;
  compact?: boolean;
  hintLabel?: boolean;
}

export const TranslateBlock: React.FC<TranslateBlockProps> = ({
  es,
  hy,
  forceOpen = null,
  withAudio = false,
  className = '',
  esClassName = '',
  hyClassName = '',
  compact = false,
  hintLabel = false,
}) => {
  const [open, setOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (forceOpen !== null) {
      setOpen(forceOpen);
    }
  }, [forceOpen]);

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSpeaking(true);
    speakSpanish(es, 0.94, () => setSpeaking(false));
  };

  return (
    <div className={className}>
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={open}
          className={`group text-left flex-1 rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D45816] ${
            compact ? 'py-0.5' : 'py-1'
          }`}
        >
          <span
            className={`block transition-colors duration-150 group-hover:text-[#7E1D31] ${
              esClassName || 'text-[#2B181B] text-base leading-relaxed'
            }`}
          >
            {es}
          </span>
          {hintLabel && !open && (
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#8C6D62] group-hover:text-[#D45816] transition-colors">
              <Languages className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Pulsa para ver la traducción al armenio</span>
            </span>
          )}
        </button>

        {withAudio && (
          <button
            type="button"
            onClick={handleSpeak}
            aria-label="Escuchar frase en español"
            title="Escuchar en español"
            className={`shrink-0 flex items-center justify-center w-9 h-9 rounded-lg border transition-colors duration-150 ${
              speaking
                ? 'bg-[#D45816] text-white border-[#D45816]'
                : 'bg-[#FBF7F1] text-[#5C1222] border-[#E7D8C5] hover:bg-[#F3E9DB] hover:border-[#C58F28]'
            }`}
          >
            <Volume2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {open && (
        <div
          onClick={handleToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggle();
            }
          }}
          className={`mt-2 rounded-lg bg-[#F7EFE3] border border-[#E6D3B5] px-3.5 py-2.5 cursor-pointer transition-opacity duration-150 ${hyClassName}`}
        >
          <p className="armenian-text text-[0.95rem] text-[#5C1222] leading-relaxed">
            <span className="mr-1.5 select-none" aria-hidden="true">🇦🇲</span>
            {hy}
          </p>
        </div>
      )}
    </div>
  );
};
