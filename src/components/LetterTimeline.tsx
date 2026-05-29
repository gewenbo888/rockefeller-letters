"use client";

import { useState, useCallback } from "react";
import { T, useLang } from "./lang";
import { LETTERS, ROOMS, Letter, Room } from "./content";

/* ── helpers ────────────────────────────────────────────────── */

/** Parse "Month DD, YYYY" → { year, month } (1-indexed month) */
function parseLetterDate(date: string): { year: number; month: number } {
  const MONTHS: Record<string, number> = {
    January: 1, February: 2, March: 3, April: 4,
    May: 5, June: 6, July: 7, August: 8,
    September: 9, October: 10, November: 11, December: 12,
  };
  const parts = date.replace(",", "").split(" ");
  const year  = parseInt(parts[2], 10);
  const month = MONTHS[parts[0]] ?? 1;
  return { year, month };
}

/** Map a letter's date to an SVG x-coordinate. */
function dateToX(date: string, xMin: number, xMax: number, yearStart = 1890, yearEnd = 1912): number {
  const { year, month } = parseLetterDate(date);
  const total = (yearEnd - yearStart) * 12;
  const offset = (year - yearStart) * 12 + (month - 1);
  return xMin + (offset / total) * (xMax - xMin);
}

const YEAR_TICKS = [1890, 1895, 1900, 1905, 1910, 1912];

/* ── room accent lookup ─────────────────────────────────────── */
function roomFor(letter: Letter): Room {
  return ROOMS.find((r) => r.id === letter.roomId) ?? ROOMS[0];
}

/* ── legend chip labels ─────────────────────────────────────── */
const ROOM_LABELS: Record<string, { en: string; zh: string }> = {
  "room-mind":        { en: "I · Mind · 01–09",        zh: "一 · 心法 · 01–09" },
  "room-strategy":    { en: "II · Stratagem · 10–16",   zh: "二 · 谋略 · 10–16" },
  "room-cultivation": { en: "III · Cultivation · 17–23",zh: "三 · 修身 · 17–23" },
  "room-wealth":      { en: "IV · Wealth · 24–31",      zh: "四 · 财道 · 24–31" },
  "room-world":       { en: "V · World · 32–38",        zh: "五 · 立世 · 32–38" },
};

/* ── SVG constants ──────────────────────────────────────────── */
const SVG_W   = 720;
const SVG_H   = 260;
const X_MIN   = 36;
const X_MAX   = 688;
const AXIS_Y  = 148;
const DOT_R   = 9;

/* ════════════════════════════════════════════════════════════ */
export default function LetterTimeline() {
  const { lang } = useLang();

  // selected letter num (1-based), default letter 1
  const [selected, setSelected] = useState<number>(1);
  // room filter: null = all, otherwise a roomId
  const [roomFilter, setRoomFilter] = useState<string | null>(null);
  // hover: letter num or null
  const [hovered, setHovered] = useState<number | null>(null);
  // tooltip screen coords
  const [tipPos, setTipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const selectedLetter = LETTERS.find((l) => l.num === selected)!;
  const selectedRoom   = roomFor(selectedLetter);

  const handleDotClick = useCallback((num: number) => {
    setSelected(num);
  }, []);

  const handleMouseEnter = useCallback((num: number, svgX: number, svgY: number) => {
    setHovered(num);
    setTipPos({ x: svgX, y: svgY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHovered(null);
  }, []);

  const toggleRoomFilter = useCallback((roomId: string) => {
    setRoomFilter((prev) => (prev === roomId ? null : roomId));
  }, []);

  return (
    <section className="holo rounded-2xl p-6 md:p-8">
      {/* ── heading ── */}
      <div className="mb-1">
        <span className="label-mono" style={{ color: "#e8c466" }}>
          <T v={{ en: "THE CHRONOLOGY", zh: "年表" }} />
        </span>
      </div>
      <h2 className="display text-2xl md:text-3xl vital-text mb-1">
        <T v={{ en: "Thirty-Eight Letters, Eighteen Years", zh: "三十八封信，十八年" }} />
      </h2>
      <p className="text-sm md:text-base text-ghost-300 mb-6 max-w-2xl leading-relaxed">
        <T v={{
          en: "From October 1890 to December 1912 — the years a father might have written, had he written.",
          zh: "从 1890 年 10 月，到 1912 年 12 月——一位父亲若真曾写过，本可写下的那些年。",
        }} />
      </p>

      {/* ── legend chips ── */}
      <div className="flex flex-wrap gap-2 mb-5">
        {ROOMS.map((room) => {
          const active = roomFilter === null || roomFilter === room.id;
          const selected_ = roomFilter === room.id;
          return (
            <button
              key={room.id}
              onClick={() => toggleRoomFilter(room.id)}
              className="label-mono px-3 py-1.5 rounded-full border transition-all text-[0.6rem]"
              style={{
                borderColor: active ? room.accent : "rgba(255,255,255,0.08)",
                background: selected_
                  ? `${room.accent}22`
                  : active
                  ? "transparent"
                  : "transparent",
                color: active ? room.accent : "rgba(237,224,192,0.28)",
                opacity: active ? 1 : 0.5,
              }}
            >
              {ROOM_LABELS[room.id]?.[lang] ?? room.title[lang]}
            </button>
          );
        })}
        {roomFilter !== null && (
          <button
            onClick={() => setRoomFilter(null)}
            className="label-mono px-3 py-1.5 rounded-full border border-white/10 text-[0.6rem] text-ghost-400 hover:text-ghost-200 transition-all"
          >
            <T v={{ en: "Show all", zh: "全部" }} />
          </button>
        )}
      </div>

      {/* ── SVG timeline ── */}
      <div className="relative w-full overflow-x-auto rounded-xl"
           style={{ background: "rgba(10,8,8,0.55)", border: "1px solid rgba(212,175,85,0.10)" }}>
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="w-full"
          style={{ minWidth: 460, display: "block" }}
          aria-label="Letter timeline 1890–1912"
        >
          <defs>
            <radialGradient id="tl-dot-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f3d77c" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#d4af55" stopOpacity="0" />
            </radialGradient>
            <filter id="tl-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* background subtle grid lines */}
          {YEAR_TICKS.map((yr) => {
            const x = dateToX(`January 1, ${yr}`, X_MIN, X_MAX);
            return (
              <line
                key={yr}
                x1={x} y1={24} x2={x} y2={SVG_H - 20}
                stroke="rgba(212,175,85,0.05)"
                strokeWidth={1}
              />
            );
          })}

          {/* axis line */}
          <line
            x1={X_MIN} y1={AXIS_Y} x2={X_MAX} y2={AXIS_Y}
            stroke="rgba(212,175,85,0.28)"
            strokeWidth={1.5}
          />
          {/* axis caps */}
          <circle cx={X_MIN} cy={AXIS_Y} r={3} fill="rgba(212,175,85,0.4)" />
          <circle cx={X_MAX} cy={AXIS_Y} r={3} fill="rgba(212,175,85,0.4)" />

          {/* year ticks */}
          {YEAR_TICKS.map((yr) => {
            const x = dateToX(`January 1, ${yr}`, X_MIN, X_MAX);
            return (
              <g key={yr}>
                <line x1={x} y1={AXIS_Y - 6} x2={x} y2={AXIS_Y + 6}
                      stroke="rgba(212,175,85,0.5)" strokeWidth={1.5} />
                <text
                  x={x} y={AXIS_Y + 22}
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize={10}
                  fill="rgba(237,224,192,0.45)"
                  letterSpacing="0.05em"
                >
                  {yr}
                </text>
              </g>
            );
          })}

          {/* room span bars (subtle) */}
          {ROOMS.map((room) => {
            const firstL = LETTERS.find((l) => l.num === room.range[0])!;
            const lastL  = LETTERS.find((l) => l.num === room.range[1])!;
            const x1     = dateToX(firstL.date, X_MIN, X_MAX) - DOT_R;
            const x2     = dateToX(lastL.date,  X_MIN, X_MAX) + DOT_R;
            const dim    = roomFilter !== null && roomFilter !== room.id;
            return (
              <rect
                key={room.id}
                x={x1} y={AXIS_Y - 3}
                width={Math.max(0, x2 - x1)}
                height={6}
                rx={3}
                fill={room.accent}
                opacity={dim ? 0.04 : 0.12}
                style={{ transition: "opacity 0.3s" }}
              />
            );
          })}

          {/* letter dots */}
          {LETTERS.map((letter) => {
            const room   = roomFor(letter);
            const cx     = dateToX(letter.date, X_MIN, X_MAX);
            const isSelected = letter.num === selected;
            const isHovered  = letter.num === hovered;
            const dim =
              roomFilter !== null && letter.roomId !== roomFilter;

            /* stagger dots above/below axis to prevent overlap for same-year letters */
            const row    = letter.num % 2 === 0 ? 1 : -1;
            const cy     = AXIS_Y + row * 32;
            const radius = isSelected ? DOT_R + 2 : isHovered ? DOT_R + 1 : DOT_R;

            return (
              <g
                key={letter.id}
                style={{ cursor: "pointer", transition: "opacity 0.25s" }}
                opacity={dim ? 0.15 : 1}
                onClick={() => handleDotClick(letter.num)}
                onMouseEnter={() => handleMouseEnter(letter.num, cx, cy)}
                onMouseLeave={handleMouseLeave}
                aria-label={`Letter ${letter.num}: ${letter.title[lang]}`}
              >
                {/* stem */}
                <line
                  x1={cx} y1={AXIS_Y}
                  x2={cx} y2={cy + (row > 0 ? -radius : radius)}
                  stroke={room.accent}
                  strokeWidth={1}
                  opacity={0.4}
                />
                {/* glow halo for selected */}
                {isSelected && (
                  <circle cx={cx} cy={cy} r={radius + 6}
                    fill={room.accent} opacity={0.15}
                    filter="url(#tl-glow)" />
                )}
                {/* dot fill */}
                <circle
                  cx={cx} cy={cy} r={radius}
                  fill={room.accent}
                  opacity={isSelected ? 1 : isHovered ? 0.9 : 0.72}
                  style={{ transition: "r 0.15s, opacity 0.15s" }}
                />
                {/* letter number */}
                <text
                  x={cx} y={cy + 3.5}
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize={isSelected ? 7 : 6.5}
                  fontWeight={isSelected ? 700 : 500}
                  fill={isSelected ? "#0a0808" : "rgba(10,8,8,0.85)"}
                  style={{ pointerEvents: "none", userSelect: "none" }}
                >
                  {String(letter.num).padStart(2, "0")}
                </text>
              </g>
            );
          })}

          {/* hover tooltip — rendered last so it's on top */}
          {hovered !== null && (() => {
            const hLetter = LETTERS.find((l) => l.num === hovered)!;
            const hRoom   = roomFor(hLetter);
            const cx      = dateToX(hLetter.date, X_MIN, X_MAX);
            const row     = hLetter.num % 2 === 0 ? 1 : -1;
            const cy      = AXIS_Y + row * 32;

            /* tip box */
            const tipW    = 192;
            const tipH    = 48;
            const tipX    = Math.min(Math.max(cx - tipW / 2, 4), SVG_W - tipW - 4);
            const tipY    = row > 0 ? cy + 14 : cy - 14 - tipH;

            return (
              <g style={{ pointerEvents: "none" }}>
                <rect
                  x={tipX} y={tipY}
                  width={tipW} height={tipH}
                  rx={6}
                  fill="rgba(20,14,10,0.96)"
                  stroke={hRoom.accent}
                  strokeWidth={1}
                  strokeOpacity={0.6}
                />
                <text
                  x={tipX + 10} y={tipY + 15}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize={8}
                  fill={hRoom.accent}
                  letterSpacing="0.08em"
                >
                  {`L${String(hLetter.num).padStart(2, "0")}  ·  ${hLetter.date}`}
                </text>
                <foreignObject x={tipX + 8} y={tipY + 21} width={tipW - 16} height={24}>
                  <div
                    style={{
                      fontFamily: "Playfair Display, Georgia, serif",
                      fontSize: "10px",
                      color: "rgba(237,224,192,0.9)",
                      lineHeight: 1.35,
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {hLetter.title[lang]}
                  </div>
                </foreignObject>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* ── selected letter detail panel ── */}
      <div
        className="mt-5 rounded-xl p-4 md:p-5 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-start"
        style={{
          background: `linear-gradient(135deg, ${selectedRoom.accent}0a, rgba(10,8,8,0.7))`,
          border: `1px solid ${selectedRoom.accent}30`,
          transition: "all 0.35s ease",
        }}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span
              className="label-mono text-[0.58rem] px-2 py-1 rounded-full"
              style={{
                background: `${selectedRoom.accent}1a`,
                color: selectedRoom.accent,
                border: `1px solid ${selectedRoom.accent}40`,
              }}
            >
              {`L${String(selectedLetter.num).padStart(2, "0")}`}
            </span>
            <span className="label-mono text-[0.58rem] text-ghost-400">
              {selectedLetter.date}
            </span>
            <span
              className="label-mono text-[0.58rem] px-2 py-1 rounded-full"
              style={{
                background: `${selectedRoom.accent}12`,
                color: `${selectedRoom.accent}cc`,
                border: `1px solid ${selectedRoom.accent}25`,
              }}
            >
              <T v={selectedRoom.title} />
            </span>
          </div>

          <h3 className="display text-lg md:text-xl" style={{ color: selectedRoom.accent }}>
            <T v={selectedLetter.title} />
          </h3>

          <p className="text-sm text-ghost-400 leading-relaxed">
            <T v={selectedLetter.takeaway} />
          </p>
        </div>

        <a
          href={`#${selectedLetter.id}`}
          className="label-mono text-[0.6rem] px-4 py-2.5 rounded-lg transition-all whitespace-nowrap self-start shrink-0"
          style={{
            background: `${selectedRoom.accent}18`,
            color: selectedRoom.accent,
            border: `1px solid ${selectedRoom.accent}45`,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = `${selectedRoom.accent}30`;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = `${selectedRoom.accent}18`;
          }}
        >
          <T v={{ en: "Open this letter →", zh: "翻开此信 →" }} />
        </a>
      </div>

      {/* ── closing caption ── */}
      <p className="mt-5 text-xs italic text-center"
         style={{ color: "rgba(212,175,85,0.48)" }}>
        <T v={{
          en: "\"The dates are part of the book's costume. Read them as period color, not as primary source.\"",
          zh: "\"这些日期是本书戏装的一部分。读作时代色，而非作原始史料。\"",
        }} />
      </p>
    </section>
  );
}
