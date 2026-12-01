import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Trophy,
  ShoppingCart,
  Dumbbell,
  Building2,
  Plane,
  HeartHandshake,
  ShieldAlert,
} from 'lucide-react';
import {
  GAMES_LIST,
  MATCH_PAIRS,
  PLACES_INFO,
  WHERE_MORE_ROUNDS,
  COMPLETE_SENTENCES,
  TRUE_FALSE_ITEMS,
  ORDER_MESSAGE_STEPS,
  GRAMMAR_GAME_ITEMS,
  MAIN_IDEA_ROUNDS,
  REFLECTION_SCENARIOS,
  HIDDEN_WORDS,
  FINAL_CHALLENGE_QUESTIONS,
  PlaceInfo,
} from './gamesData';
import { TranslateBlock } from './TranslateBlock';

interface GamesSectionProps {
  gameScores: Record<string, { score: number; maxScore: number; completed: boolean }>;
  onSaveGameScore: (gameId: string, score: number, maxScore: number) => void;
}

const SPANISH_ALPHABET = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I',
  'J', 'K', 'L', 'M', 'N', 'Ñ', 'O', 'P', 'Q',
  'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
];

function shuffleArray<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleOptionsWithCorrect<T>(
  options: T[],
  correctIndex: number
): { options: T[]; correctIndex: number } {
  const tagged = options.map((value, idx) => ({ value, isCorrect: idx === correctIndex }));
  const shuffled = shuffleArray(tagged);
  return {
    options: shuffled.map((entry) => entry.value),
    correctIndex: shuffled.findIndex((entry) => entry.isCorrect),
  };
}

function PlaceIcon({ id }: { id: PlaceInfo['id'] }) {
  switch (id) {
    case 'supermercado':
      return <ShoppingCart className="w-5 h-5" />;
    case 'gimnasio':
      return <Dumbbell className="w-5 h-5" />;
    case 'aeropuerto':
      return <Building2 className="w-5 h-5" />;
    case 'avion':
      return <Plane className="w-5 h-5" />;
  }
}

export const GamesSection: React.FC<GamesSectionProps> = ({
  gameScores,
  onSaveGameScore,
}) => {
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  const completedGamesCount = GAMES_LIST.filter((g) => gameScores[g.id]?.completed).length;
  const totalPoints = Object.values(gameScores).reduce((sum, s) => sum + s.score, 0);
  const maxTotalPoints = GAMES_LIST.reduce((sum, g) => sum + g.maxScore, 0);

  const activeMeta = GAMES_LIST.find((g) => g.id === activeGameId) || null;

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#D45816] tabular-nums">
            10 juegos interactivos · {completedGamesCount} / {GAMES_LIST.length} completados · {totalPoints} / {maxTotalPoints} puntos
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3E0B16]">
            Juegos y práctica activa
          </h2>
          <p className="text-sm sm:text-[15px] text-[#6C5156] leading-relaxed">
            Aprende jugando con los conceptos, el vocabulario y la gramática del vídeo. Pulsa las frases en español si necesitas ver la traducción al armenio.
          </p>
        </div>

        {activeMeta && (
          <button
            type="button"
            onClick={() => setActiveGameId(null)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-[#DFCBB3] text-xs font-medium text-[#5C1222] hover:bg-[#FAF3E8] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a los 10 juegos</span>
          </button>
        )}
      </div>

      {/* Game Hub Grid OR Active Game Stage */}
      {!activeMeta ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GAMES_LIST.map((game) => {
            const record = gameScores[game.id];
            const isDone = !!record?.completed;

            return (
              <button
                key={game.id}
                type="button"
                onClick={() => setActiveGameId(game.id)}
                className={`group text-left rounded-2xl border p-5 sm:p-6 transition-all duration-150 flex flex-col justify-between gap-4 cursor-pointer ${
                  isDone
                    ? 'bg-[#FFFDF8] border-[#C58F28] hover:border-[#D45816]'
                    : 'bg-white border-[#E7D8C5] hover:border-[#D45816] hover:bg-[#FCF9F4]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono tabular-nums text-[#D45816] font-medium">
                      Juego {game.number}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#9E6B13] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {record.score}/{game.maxScore}
                      </span>
                    ) : (
                      <span className="font-mono tabular-nums text-[#8C6D62]">
                        {game.maxScore} pts
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#3E0B16] group-hover:text-[#D45816] transition-colors">
                      {game.titleEs}
                    </h3>
                    <p className="armenian-text text-xs text-[#7E1D31] mt-0.5">
                      🇦🇲 {game.titleHy}
                    </p>
                  </div>

                  <p className="text-sm text-[#6C5156] leading-relaxed">{game.descEs}</p>
                </div>

                <div className="pt-3 border-t border-[#F0E5D7] flex items-center justify-between text-xs font-medium text-[#5C1222]">
                  <span>{isDone ? 'Jugar otra vez' : 'Empezar juego'}</span>
                  <span aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">→</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-[#E7D8C5] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 bg-[#FAF3E8] border-b border-[#E7D8C5] flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-[#D45816] tabular-nums">
                Juego {activeMeta.number} de 10
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#3E0B16]">
                {activeMeta.titleEs}
              </h3>
              <p className="armenian-text text-xs text-[#6C5156] mt-0.5">
                🇦🇲 {activeMeta.titleHy}
              </p>
            </div>

            {gameScores[activeMeta.id] && (
              <div className="font-mono text-xs tabular-nums text-[#5C1222] bg-white border border-[#E7D8C5] rounded-lg px-3.5 py-2">
                Mejor puntuación: {gameScores[activeMeta.id].score} / {activeMeta.maxScore}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8">
            {activeMeta.id === 'emparejar' && (
              <GameMatchPhrases
                onFinish={(score) => onSaveGameScore('emparejar', score, activeMeta.maxScore)}
              />
            )}
            {activeMeta.id === 'donde-vale-mas' && (
              <GameWhereMore
                onFinish={(score) => onSaveGameScore('donde-vale-mas', score, activeMeta.maxScore)}
              />
            )}
            {activeMeta.id === 'completa-frase' && (
              <GameCompleteSentence
                onFinish={(score) => onSaveGameScore('completa-frase', score, activeMeta.maxScore)}
              />
            )}
            {activeMeta.id === 'verdadero-falso' && (
              <GameTrueFalse
                onFinish={(score) => onSaveGameScore('verdadero-falso', score, activeMeta.maxScore)}
              />
            )}
            {activeMeta.id === 'ordena-mensaje' && (
              <GameOrderMessage
                onFinish={(score) => onSaveGameScore('ordena-mensaje', score, activeMeta.maxScore)}
              />
            )}
            {activeMeta.id === 'mejor-opcion' && (
              <GameGrammarChoice
                onFinish={(score) => onSaveGameScore('mejor-opcion', score, activeMeta.maxScore)}
              />
            )}
            {activeMeta.id === 'idea-principal' && (
              <GameMainIdea
                onFinish={(score) => onSaveGameScore('idea-principal', score, activeMeta.maxScore)}
              />
            )}
            {activeMeta.id === 'reflexion' && (
              <GameReflection
                onFinish={(score) => onSaveGameScore('reflexion', score, activeMeta.maxScore)}
              />
            )}
            {activeMeta.id === 'palabra-oculta' && (
              <GameHiddenWord
                onFinish={(score) => onSaveGameScore('palabra-oculta', score, activeMeta.maxScore)}
              />
            )}
            {activeMeta.id === 'reto-final' && (
              <GameFinalChallenge
                onFinish={(score) => onSaveGameScore('reto-final', score, activeMeta.maxScore)}
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};

/* ---------------- 1) EMPAREJAR FRASES ---------------- */
function GameMatchPhrases({ onFinish }: { onFinish: (score: number) => void }) {
  const [seed, setSeed] = useState(0);
  const shuffledEs = useMemo(() => shuffleArray(MATCH_PAIRS), [seed]);
  const shuffledHy = useMemo(() => shuffleArray(MATCH_PAIRS), [seed]);

  const [selectedEs, setSelectedEs] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ es: string; hy: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const handleSelectHy = (hyId: string) => {
    if (!selectedEs || matchedIds.includes(hyId)) return;
    if (selectedEs === hyId) {
      const nextMatched = [...matchedIds, hyId];
      setMatchedIds(nextMatched);
      setSelectedEs(null);
      setWrongPair(null);
      if (nextMatched.length === MATCH_PAIRS.length) {
        const finalScore = Math.max(1, MATCH_PAIRS.length - Math.floor(mistakes / 2));
        onFinish(finalScore);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongPair({ es: selectedEs, hy: hyId });
      window.setTimeout(() => setWrongPair(null), 850);
    }
  };

  const reset = () => {
    setSelectedEs(null);
    setMatchedIds([]);
    setWrongPair(null);
    setMistakes(0);
    setSeed((s) => s + 1);
  };

  const finished = matchedIds.length === MATCH_PAIRS.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#6C5156]">
        <p>1. Selecciona una frase en español. 2. Pulsa su traducción correspondiente en armenio.</p>
        <span className="font-mono text-xs tabular-nums text-[#5C1222]">
          Emparejadas: {matchedIds.length} / {MATCH_PAIRS.length} · Errores: {mistakes}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#5C1222]">Español</p>
          {shuffledEs.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedEs === item.id;
            const isWrong = wrongPair?.es === item.id;

            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                onClick={() => setSelectedEs(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors cursor-pointer ${
                  isMatched
                    ? 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20]'
                    : isWrong
                      ? 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]'
                      : isSelected
                        ? 'bg-[#5C1222] border-[#5C1222] text-white'
                        : 'bg-[#FCF9F4] border-[#E7D8C5] text-[#2B181B] hover:border-[#D45816]'
                }`}
              >
                {item.es}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#5C1222]">Armenio · Հայերեն</p>
          {shuffledHy.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isWrong = wrongPair?.hy === item.id;

            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleSelectHy(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm armenian-text transition-colors cursor-pointer ${
                  isMatched
                    ? 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20]'
                    : isWrong
                      ? 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]'
                      : 'bg-white border-[#E7D8C5] text-[#2B181B] hover:border-[#C58F28] hover:bg-[#FFF9EE]'
                }`}
              >
                🇦🇲 {item.hy}
              </button>
            );
          })}
        </div>
      </div>

      {finished && (
        <GameDoneBanner
          score={Math.max(1, MATCH_PAIRS.length - Math.floor(mistakes / 2))}
          maxScore={MATCH_PAIRS.length}
          onReset={reset}
        />
      )}
    </div>
  );
}

/* ---------------- 2) ¿DÓNDE VALE MÁS? ---------------- */
function GameWhereMore({ onFinish }: { onFinish: (score: number) => void }) {
  const [seed, setSeed] = useState(0);
  const rounds = useMemo(
    () =>
      shuffleArray(WHERE_MORE_ROUNDS).map((r) => ({
        ...r,
        choices: shuffleArray(r.choices),
      })),
    [seed]
  );

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<PlaceInfo['id'] | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const round = rounds[idx];

  const handleChoose = (placeId: PlaceInfo['id']) => {
    if (picked) return;
    setPicked(placeId);
    if (placeId === round.correctId) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 < rounds.length) {
      setIdx(idx + 1);
      setPicked(null);
    } else {
      setDone(true);
      onFinish(score);
    }
  };

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
    setSeed((s) => s + 1);
  };

  if (done) {
    return <GameDoneBanner score={score} maxScore={rounds.length} onReset={reset} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#8C6D62]">
        <span>Ronda {idx + 1} / {WHERE_MORE_ROUNDS.length}</span>
        <span>Puntos: {score}</span>
      </div>

      <TranslateBlock
        es={round.promptEs}
        hy={round.promptHy}
        esClassName="font-display text-xl font-semibold text-[#3E0B16]"
        hintLabel
      />

      <div className="grid sm:grid-cols-2 gap-3.5">
        {round.choices.map((placeId) => {
          const info = PLACES_INFO.find((p) => p.id === placeId)!;
          const isPicked = picked === placeId;
          const isRight = placeId === round.correctId;

          let cardClass = 'bg-[#FCF9F4] border-[#E7D8C5] hover:border-[#D45816] hover:bg-[#FFF8EF]';
          if (picked) {
            if (isRight) cardClass = 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20]';
            else if (isPicked) cardClass = 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]';
            else cardClass = 'bg-white border-[#EFE4D5] opacity-70';
          }

          return (
            <button
              key={placeId}
              type="button"
              onClick={() => handleChoose(placeId)}
              className={`rounded-xl border p-5 text-left transition-colors flex items-center justify-between gap-4 cursor-pointer ${cardClass}`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E7D8C5] text-[#5C1222] flex items-center justify-center shrink-0">
                  <PlaceIcon id={placeId} />
                </div>
                <div>
                  <p className="font-semibold text-base text-[#3E0B16]">{info.nameEs}</p>
                  <p className="armenian-text text-xs text-[#6C5156]">{info.nameHy}</p>
                </div>
              </div>
              {picked && (
                <span className="font-mono text-xs font-semibold tabular-nums text-[#5C1222]">
                  {info.priceLabel}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold">
            {picked === round.correctId ? (
              <span className="inline-flex items-center gap-1.5 text-[#1B5E20]">
                <CheckCircle2 className="w-4 h-4" /> ¡Exacto! · Ճիշտ է
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[#7F1D1D]">
                <XCircle className="w-4 h-4" /> Revisa el precio de cada entorno
              </span>
            )}
          </div>
          <TranslateBlock
            es={round.feedbackEs}
            hy={round.feedbackHy}
            esClassName="text-sm text-[#2B181B]"
            compact
          />
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors cursor-pointer"
          >
            {idx + 1 < WHERE_MORE_ROUNDS.length ? 'Siguiente comparación →' : 'Ver puntuación final'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- 3) COMPLETA LA FRASE ---------------- */
function GameCompleteSentence({ onFinish }: { onFinish: (score: number) => void }) {
  const [seed, setSeed] = useState(0);
  const items = useMemo(
    () =>
      shuffleArray(COMPLETE_SENTENCES).map((entry) => ({
        ...entry,
        ...shuffleOptionsWithCorrect(entry.options, entry.correctIndex),
      })),
    [seed]
  );

  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const item = items[idx];

  const handlePick = (optIdx: number) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    if (optIdx === item.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 < items.length) {
      setIdx(idx + 1);
      setChosen(null);
    } else {
      setDone(true);
      onFinish(score);
    }
  };

  const reset = () => {
    setIdx(0);
    setChosen(null);
    setScore(0);
    setDone(false);
    setSeed((s) => s + 1);
  };

  if (done) {
    return <GameDoneBanner score={score} maxScore={items.length} onReset={reset} />;
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#8C6D62]">
        <span>Frase {idx + 1} / {COMPLETE_SENTENCES.length}</span>
        <span>Aciertos: {score}</span>
      </div>

      <div className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-5">
        <TranslateBlock
          es={item.startEs}
          hy={item.startHy}
          esClassName="font-display text-xl text-[#3E0B16] leading-snug"
          hintLabel
        />
      </div>

      <div className="space-y-2.5">
        {item.options.map((opt, optIdx) => {
          const isPicked = chosen === optIdx;
          const isRight = optIdx === item.correctIndex;
          let cls = 'bg-white border-[#E7D8C5] hover:border-[#D45816] hover:bg-[#FCF9F4]';
          if (chosen !== null) {
            if (isRight) cls = 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20] font-medium';
            else if (isPicked) cls = 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]';
            else cls = 'bg-white border-[#EFE4D5] opacity-60';
          }
          return (
            <button
              key={optIdx}
              type="button"
              onClick={() => handlePick(optIdx)}
              className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-colors cursor-pointer ${cls}`}
            >
              <span className="block">{opt.es}</span>
              {chosen !== null && (
                <span className="armenian-text block text-xs mt-1 text-[#5C1222]">
                  🇦🇲 {opt.hy}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {chosen !== null && (
        <button
          type="button"
          onClick={handleNext}
          className="px-5 py-2.5 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors cursor-pointer"
        >
          {idx + 1 < COMPLETE_SENTENCES.length ? 'Siguiente frase →' : 'Terminar juego'}
        </button>
      )}
    </div>
  );
}

/* ---------------- 4) VERDADERO O FALSO ---------------- */
function GameTrueFalse({ onFinish }: { onFinish: (score: number) => void }) {
  const [seed, setSeed] = useState(0);
  const items = useMemo(() => shuffleArray(TRUE_FALSE_ITEMS), [seed]);

  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const item = items[idx];

  const handleAnswer = (val: boolean) => {
    if (answer !== null) return;
    setAnswer(val);
    if (val === item.isTrue) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 < items.length) {
      setIdx(idx + 1);
      setAnswer(null);
    } else {
      setDone(true);
      onFinish(score);
    }
  };

  const reset = () => {
    setIdx(0);
    setAnswer(null);
    setScore(0);
    setDone(false);
    setSeed((s) => s + 1);
  };

  if (done) {
    return <GameDoneBanner score={score} maxScore={items.length} onReset={reset} />;
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#8C6D62]">
        <span>Afirmación {idx + 1} / {TRUE_FALSE_ITEMS.length}</span>
        <span>Aciertos: {score}</span>
      </div>

      <div className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-5">
        <TranslateBlock
          es={item.statementEs}
          hy={item.statementHy}
          esClassName="font-display text-xl text-[#3E0B16] leading-snug"
          hintLabel
        />
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        {[
          { label: 'Verdadero', hy: 'Ճիշտ է', val: true },
          { label: 'Falso', hy: 'Սխալ է', val: false },
        ].map((btn) => {
          const isPicked = answer === btn.val;
          const isRight = item.isTrue === btn.val;
          let cls = 'bg-white border-[#DFCBB3] hover:border-[#D45816] text-[#3E0B16]';
          if (answer !== null) {
            if (isRight) cls = 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20]';
            else if (isPicked) cls = 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]';
            else cls = 'bg-white border-[#EFE4D5] opacity-50';
          }
          return (
            <button
              key={btn.label}
              type="button"
              onClick={() => handleAnswer(btn.val)}
              className={`rounded-xl border p-4 text-center transition-colors cursor-pointer ${cls}`}
            >
              <span className="block font-semibold text-base">{btn.label}</span>
              <span className="armenian-text block text-xs mt-0.5 opacity-80">{btn.hy}</span>
            </button>
          );
        })}
      </div>

      {answer !== null && (
        <div className="rounded-xl bg-[#FCF9F4] border border-[#E7D8C5] p-4 space-y-3">
          <div className="text-xs font-semibold">
            {answer === item.isTrue ? (
              <span className="inline-flex items-center gap-1.5 text-[#1B5E20]">
                <CheckCircle2 className="w-4 h-4" /> ¡Correcto!
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[#7F1D1D]">
                <XCircle className="w-4 h-4" /> Incorrecto
              </span>
            )}
          </div>
          <TranslateBlock
            es={item.reasonEs}
            hy={item.reasonHy}
            esClassName="text-sm text-[#2B181B]"
            compact
          />
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors cursor-pointer"
          >
            {idx + 1 < TRUE_FALSE_ITEMS.length ? 'Siguiente →' : 'Ver resultado'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- 5) ORDENA EL MENSAJE ---------------- */
function makeScrambledSteps() {
  let attempt = shuffleArray(ORDER_MESSAGE_STEPS);
  let tries = 0;
  while (attempt.every((step, i) => step.order === i + 1) && tries < 6) {
    attempt = shuffleArray(ORDER_MESSAGE_STEPS);
    tries += 1;
  }
  return attempt;
}

function GameOrderMessage({ onFinish }: { onFinish: (score: number) => void }) {
  const [items, setItems] = useState(() => makeScrambledSteps());
  const [checked, setChecked] = useState(false);

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    setItems(copy);
    setChecked(false);
  };

  const correctPositions = items.filter((item, index) => item.order === index + 1).length;

  const handleCheck = () => {
    setChecked(true);
    onFinish(correctPositions);
  };

  const reset = () => {
    setItems(makeScrambledSteps());
    setChecked(false);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-[#6C5156]">
        Usa las flechas para ordenar las 6 ideas en la secuencia exacta del vídeo. Pulsa cualquier frase para ver el armenio.
      </p>

      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const isRightSpot = checked && item.order === idx + 1;
          const isWrongSpot = checked && item.order !== idx + 1;

          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3.5 sm:p-4 flex items-center gap-3 transition-colors ${
                isRightSpot
                  ? 'bg-[#EDF7EE] border-[#2E7D32]'
                  : isWrongSpot
                    ? 'bg-[#FDECEC] border-[#B71C1C]'
                    : 'bg-[#FCF9F4] border-[#E7D8C5]'
              }`}
            >
              <span className="font-mono text-xs tabular-nums font-semibold w-7 h-7 rounded-lg bg-white border border-[#DFCBB3] flex items-center justify-center shrink-0 text-[#5C1222]">
                {idx + 1}
              </span>

              <div className="flex-1 min-w-0">
                <TranslateBlock
                  es={item.es}
                  hy={item.hy}
                  esClassName="text-sm font-medium text-[#2B181B]"
                  compact
                />
                {isWrongSpot && (
                  <p className="text-xs text-[#7F1D1D] mt-1 font-mono tabular-nums">
                    Posición correcta: #{item.order}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveItem(idx, -1)}
                  aria-label="Subir frase"
                  className="w-8 h-8 rounded-lg bg-white border border-[#DFCBB3] text-[#5C1222] hover:bg-[#FAF3E8] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === items.length - 1}
                  onClick={() => moveItem(idx, 1)}
                  aria-label="Bajar frase"
                  className="w-8 h-8 rounded-lg bg-white border border-[#DFCBB3] text-[#5C1222] hover:bg-[#FAF3E8] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheck}
          className="px-5 py-2.5 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors cursor-pointer"
        >
          Comprobar orden
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#DFCBB3] text-xs font-medium text-[#5C1222] hover:bg-[#FAF3E8] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Mezclar de nuevo</span>
        </button>
      </div>

      {checked && (
        <GameDoneBanner
          score={correctPositions}
          maxScore={ORDER_MESSAGE_STEPS.length}
          onReset={reset}
        />
      )}
    </div>
  );
}

/* ---------------- 6) ELIGE LA MEJOR OPCIÓN ---------------- */
function GameGrammarChoice({ onFinish }: { onFinish: (score: number) => void }) {
  const [seed, setSeed] = useState(0);
  const items = useMemo(
    () =>
      shuffleArray(GRAMMAR_GAME_ITEMS).map((entry) => ({
        ...entry,
        ...shuffleOptionsWithCorrect(entry.options, entry.correctIndex),
      })),
    [seed]
  );

  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const item = items[idx];

  const handlePick = (optIdx: number) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    if (optIdx === item.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 < items.length) {
      setIdx(idx + 1);
      setChosen(null);
    } else {
      setDone(true);
      onFinish(score);
    }
  };

  const reset = () => {
    setIdx(0);
    setChosen(null);
    setScore(0);
    setDone(false);
    setSeed((s) => s + 1);
  };

  if (done) {
    return <GameDoneBanner score={score} maxScore={items.length} onReset={reset} />;
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#8C6D62]">
        <span>Pregunta {idx + 1} / {GRAMMAR_GAME_ITEMS.length}</span>
        <span>Aciertos: {score}</span>
      </div>

      <div className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-5">
        <TranslateBlock
          es={item.promptEs}
          hy={item.promptHy}
          esClassName="font-display text-xl text-[#3E0B16]"
          hintLabel
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {item.options.map((opt, optIdx) => {
          const isPicked = chosen === optIdx;
          const isRight = optIdx === item.correctIndex;
          let cls = 'bg-white border-[#DFCBB3] hover:border-[#D45816] text-[#2B181B]';
          if (chosen !== null) {
            if (isRight) cls = 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20] font-semibold';
            else if (isPicked) cls = 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]';
            else cls = 'bg-white border-[#EFE4D5] opacity-60';
          }

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handlePick(optIdx)}
              className={`px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {chosen !== null && (
        <div className="rounded-xl bg-[#FCF9F4] border border-[#E7D8C5] p-4 space-y-3">
          <TranslateBlock
            es={item.noteEs}
            hy={item.noteHy}
            esClassName="text-sm text-[#2B181B]"
            compact
          />
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors cursor-pointer"
          >
            {idx + 1 < GRAMMAR_GAME_ITEMS.length ? 'Siguiente →' : 'Finalizar'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- 7) ENCUENTRA LA IDEA PRINCIPAL ---------------- */
function GameMainIdea({ onFinish }: { onFinish: (score: number) => void }) {
  const [seed, setSeed] = useState(0);
  const rounds = useMemo(
    () =>
      shuffleArray(MAIN_IDEA_ROUNDS).map((entry) => ({
        ...entry,
        ...shuffleOptionsWithCorrect(entry.options, entry.correctIndex),
      })),
    [seed]
  );

  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const round = rounds[idx];

  const handlePick = (optIdx: number) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    if (optIdx === round.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 < rounds.length) {
      setIdx(idx + 1);
      setChosen(null);
    } else {
      setDone(true);
      onFinish(score);
    }
  };

  const reset = () => {
    setIdx(0);
    setChosen(null);
    setScore(0);
    setDone(false);
    setSeed((s) => s + 1);
  };

  if (done) {
    return <GameDoneBanner score={score} maxScore={rounds.length} onReset={reset} />;
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#8C6D62]">
        <span>Extracto {idx + 1} / {MAIN_IDEA_ROUNDS.length}</span>
        <span>Aciertos: {score}</span>
      </div>

      <div className="rounded-xl bg-[#3E0B16] text-white p-5">
        <TranslateBlock
          es={round.excerptEs}
          hy={round.excerptHy}
          esClassName="font-display text-lg sm:text-xl text-white"
          hyClassName="bg-[#511120] border-[#7A2A3B]"
          compact
        />
      </div>

      <div className="space-y-2.5">
        {round.options.map((opt, optIdx) => {
          const isPicked = chosen === optIdx;
          const isRight = optIdx === round.correctIndex;
          let cls = 'bg-white border-[#E7D8C5] hover:border-[#D45816]';
          if (chosen !== null) {
            if (isRight) cls = 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20] font-medium';
            else if (isPicked) cls = 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]';
            else cls = 'bg-white border-[#EFE4D5] opacity-60';
          }

          return (
            <button
              key={optIdx}
              type="button"
              onClick={() => handlePick(optIdx)}
              className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-colors cursor-pointer ${cls}`}
            >
              <span className="block">{opt.es}</span>
              {chosen !== null && (
                <span className="armenian-text block text-xs mt-1 text-[#5C1222]">
                  🇦🇲 {opt.hy}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {chosen !== null && (
        <button
          type="button"
          onClick={handleNext}
          className="px-5 py-2.5 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors cursor-pointer"
        >
          {idx + 1 < MAIN_IDEA_ROUNDS.length ? 'Siguiente extracto →' : 'Ver puntuación'}
        </button>
      )}
    </div>
  );
}

/* ---------------- 8) JUEGO DE REFLEXIÓN ---------------- */
function GameReflection({ onFinish }: { onFinish: (score: number) => void }) {
  const [seed, setSeed] = useState(0);
  const scenarios = useMemo(() => shuffleArray(REFLECTION_SCENARIOS), [seed]);

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<'correcto' | 'equivocado' | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const item = scenarios[idx];

  const handleChoose = (choice: 'correcto' | 'equivocado') => {
    if (picked) return;
    setPicked(choice);
    if (choice === item.answer) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 < scenarios.length) {
      setIdx(idx + 1);
      setPicked(null);
    } else {
      setDone(true);
      onFinish(score);
    }
  };

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
    setSeed((s) => s + 1);
  };

  if (done) {
    return <GameDoneBanner score={score} maxScore={scenarios.length} onReset={reset} />;
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#8C6D62]">
        <span>Situación {idx + 1} / {REFLECTION_SCENARIOS.length}</span>
        <span>Aciertos: {score}</span>
      </div>

      <div className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-5">
        <TranslateBlock
          es={item.situationEs}
          hy={item.situationHy}
          esClassName="font-display text-xl text-[#3E0B16] leading-snug"
          hintLabel
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-3.5">
        {[
          {
            id: 'correcto' as const,
            label: 'Entorno correcto',
            hy: 'Ճիշտ միջավայր',
            icon: <HeartHandshake className="w-5 h-5" />,
          },
          {
            id: 'equivocado' as const,
            label: 'Entorno equivocado',
            hy: 'Սխալ միջավայր',
            icon: <ShieldAlert className="w-5 h-5" />,
          },
        ].map((btn) => {
          const isPicked = picked === btn.id;
          const isRight = item.answer === btn.id;
          let cls = 'bg-white border-[#DFCBB3] hover:border-[#D45816] text-[#3E0B16]';
          if (picked) {
            if (isRight) cls = 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20]';
            else if (isPicked) cls = 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]';
            else cls = 'bg-white border-[#EFE4D5] opacity-55';
          }
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => handleChoose(btn.id)}
              className={`rounded-xl border p-4 flex items-center gap-3.5 text-left transition-colors cursor-pointer ${cls}`}
            >
              <div className="w-10 h-10 rounded-lg bg-[#FAF3E8] border border-[#E7D8C5] flex items-center justify-center shrink-0">
                {btn.icon}
              </div>
              <div>
                <span className="block font-semibold text-sm">{btn.label}</span>
                <span className="armenian-text block text-xs opacity-80">{btn.hy}</span>
              </div>
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="rounded-xl bg-[#FCF9F4] border border-[#E7D8C5] p-4 space-y-3">
          <TranslateBlock
            es={item.insightEs}
            hy={item.insightHy}
            esClassName="text-sm text-[#2B181B]"
            compact
          />
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors cursor-pointer"
          >
            {idx + 1 < REFLECTION_SCENARIOS.length ? 'Siguiente situación →' : 'Terminar reflexión'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- 9) PALABRA OCULTA ---------------- */
function GameHiddenWord({ onFinish }: { onFinish: (score: number) => void }) {
  const MAX_ERRORS = 6;
  const [seed, setSeed] = useState(0);
  const words = useMemo(() => shuffleArray(HIDDEN_WORDS), [seed]);

  const [wordIdx, setWordIdx] = useState(0);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [solvedCount, setSolvedCount] = useState(0);
  const [done, setDone] = useState(false);

  const current = words[wordIdx];
  const letters = current.word.split('');
  const wrongLetters = guessed.filter((l) => !letters.includes(l));
  const errors = wrongLetters.length;
  const isWon = letters.every((l) => guessed.includes(l));
  const isLost = errors >= MAX_ERRORS && !isWon;
  const roundEnded = isWon || isLost;

  const handleGuess = (letter: string) => {
    if (roundEnded || guessed.includes(letter)) return;
    const nextGuessed = [...guessed, letter];
    setGuessed(nextGuessed);
    if (letters.every((l) => nextGuessed.includes(l))) {
      setSolvedCount((c) => c + 1);
    }
  };

  const handleNextWord = () => {
    if (wordIdx + 1 < words.length) {
      setWordIdx(wordIdx + 1);
      setGuessed([]);
    } else {
      setDone(true);
      onFinish(solvedCount);
    }
  };

  const reset = () => {
    setWordIdx(0);
    setGuessed([]);
    setSolvedCount(0);
    setDone(false);
    setSeed((s) => s + 1);
  };

  if (done) {
    return <GameDoneBanner score={solvedCount} maxScore={words.length} onReset={reset} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums text-[#8C6D62]">
        <span>Palabra {wordIdx + 1} / {HIDDEN_WORDS.length}</span>
        <span>Intentos restantes: {Math.max(0, MAX_ERRORS - errors)} / {MAX_ERRORS}</span>
        <span>Descubiertas: {solvedCount}</span>
      </div>

      {/* Clue */}
      <div className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-4">
        <p className="text-xs font-semibold text-[#D45816] mb-1">Pista (pulsa para armenio):</p>
        <TranslateBlock
          es={current.clueEs}
          hy={current.clueHy}
          esClassName="text-sm sm:text-base text-[#3E0B16] font-medium"
          compact
        />
      </div>

      {/* Letter slots */}
      <div className="flex flex-wrap justify-center gap-2 py-2">
        {letters.map((char, i) => {
          const visible = guessed.includes(char) || isLost;
          return (
            <div
              key={`${char}-${i}`}
              className={`w-10 h-12 sm:w-12 sm:h-14 rounded-xl border-2 flex items-center justify-center font-display text-xl sm:text-2xl font-bold transition-colors ${
                isWon
                  ? 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20]'
                  : isLost && !guessed.includes(char)
                    ? 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]'
                    : visible
                      ? 'bg-[#FFF5E6] border-[#C58F28] text-[#3E0B16]'
                      : 'bg-white border-[#DFCBB3] text-transparent'
              }`}
            >
              {visible ? char : '_'}
            </div>
          );
        })}
      </div>

      {/* Spanish Keyboard */}
      <div className="flex flex-wrap justify-center gap-1.5 max-w-xl mx-auto">
        {SPANISH_ALPHABET.map((letter) => {
          const used = guessed.includes(letter);
          const isHit = used && letters.includes(letter);
          const isMiss = used && !letters.includes(letter);

          return (
            <button
              key={letter}
              type="button"
              disabled={used || roundEnded}
              onClick={() => handleGuess(letter)}
              className={`w-9 h-10 sm:w-10 sm:h-11 rounded-lg border font-mono text-sm font-semibold transition-colors cursor-pointer ${
                isHit
                  ? 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20]'
                  : isMiss
                    ? 'bg-[#F5ECE0] border-[#E7D8C5] text-[#B89F8D] line-through'
                    : 'bg-white border-[#DFCBB3] text-[#3E0B16] hover:border-[#D45816] hover:bg-[#FFF5E6]'
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>

      {roundEnded && (
        <div className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className={`text-sm font-semibold ${isWon ? 'text-[#1B5E20]' : 'text-[#7F1D1D]'}`}>
              {isWon
                ? `¡Palabra descubierta: ${current.word}!`
                : `La palabra oculta era: ${current.word}`}
            </p>
            <p className="armenian-text text-sm text-[#5C1222] mt-0.5">
              🇦🇲 {current.hy}
            </p>
          </div>
          <button
            type="button"
            onClick={handleNextWord}
            className="px-4 py-2 rounded-lg bg-[#5C1222] text-white text-xs font-medium hover:bg-[#3E0B16] transition-colors whitespace-nowrap cursor-pointer"
          >
            {wordIdx + 1 < HIDDEN_WORDS.length ? 'Siguiente palabra →' : 'Ver resultado final'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- 10) MINI RETO FINAL ---------------- */
function GameFinalChallenge({ onFinish }: { onFinish: (score: number) => void }) {
  const [seed, setSeed] = useState(0);
  const questions = useMemo(
    () =>
      shuffleArray(FINAL_CHALLENGE_QUESTIONS).map((entry) => ({
        ...entry,
        ...shuffleOptionsWithCorrect(entry.options, entry.correctIndex),
      })),
    [seed]
  );

  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];

  const handlePick = (optIdx: number) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    const nextScore = optIdx === q.correctIndex ? score + 1 : score;
    if (optIdx === q.correctIndex) setScore(nextScore);

    window.setTimeout(() => {
      if (idx + 1 < questions.length) {
        setIdx((i) => i + 1);
        setChosen(null);
      } else {
        setDone(true);
        onFinish(nextScore);
      }
    }, 850);
  };

  const reset = () => {
    setIdx(0);
    setChosen(null);
    setScore(0);
    setDone(false);
    setSeed((s) => s + 1);
  };

  if (done) {
    return (
      <GameDoneBanner
        score={score}
        maxScore={questions.length}
        onReset={reset}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#8C6D62]">
          <span>Reto {idx + 1} / {FINAL_CHALLENGE_QUESTIONS.length}</span>
          <span>Puntos: {score}</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-[#EFE4D5] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#C58F28] to-[#D45816] transition-all duration-200"
            style={{ width: `${((idx + 1) / FINAL_CHALLENGE_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-xl bg-[#FAF3E8] border border-[#E7D8C5] p-5">
        <TranslateBlock
          es={q.questionEs}
          hy={q.questionHy}
          esClassName="font-display text-xl text-[#3E0B16]"
          hintLabel
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {q.options.map((opt, optIdx) => {
          const isPicked = chosen === optIdx;
          const isRight = optIdx === q.correctIndex;
          let cls = 'bg-white border-[#DFCBB3] hover:border-[#D45816] text-[#2B181B]';
          if (chosen !== null) {
            if (isRight) cls = 'bg-[#EDF7EE] border-[#2E7D32] text-[#1B5E20] font-semibold';
            else if (isPicked) cls = 'bg-[#FDECEC] border-[#B71C1C] text-[#7F1D1D]';
            else cls = 'bg-white border-[#EFE4D5] opacity-55';
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handlePick(optIdx)}
              className={`px-4 py-3.5 rounded-xl border text-left text-sm transition-colors cursor-pointer ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- SHARED GAME SUMMARY BANNER ---------------- */
function GameDoneBanner({
  score,
  maxScore,
  onReset,
}: {
  score: number;
  maxScore: number;
  onReset: () => void;
}) {
  const pct = Math.round((score / maxScore) * 100);
  return (
    <div className="rounded-2xl bg-[#3E0B16] text-white p-6 sm:p-8 text-center space-y-4">
      <div className="w-12 h-12 rounded-xl bg-[#5C1222] border border-[#8A3948] text-[#E5B95C] flex items-center justify-center mx-auto">
        <Trophy className="w-6 h-6" />
      </div>
      <div className="space-y-1">
        <p className="text-xs text-[#E5B95C] font-mono tabular-nums">
          Juego completado · {pct}%
        </p>
        <h4 className="font-display text-2xl font-semibold">
          Tu puntuación: {score} / {maxScore}
        </h4>
        <p className="armenian-text text-sm text-[#F6E6C2]">
          🇦🇲 Քո արդյունքը պահպանվեց «Resultados» բաժնում։
        </p>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D45816] text-white text-xs font-medium hover:bg-[#B8480E] transition-colors cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Jugar de nuevo</span>
      </button>
    </div>
  );
}
