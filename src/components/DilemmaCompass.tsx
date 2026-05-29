"use client";

import { useState, useRef } from "react";
import { T, useLang } from "./lang";
import { DILEMMAS, LETTERS, Dilemma } from "./content";

/* ─── Compass SVG geometry ─────────────────────────────────────────────── */
const SVG_SIZE = 480;
const CX = SVG_SIZE / 2;
const CY = SVG_SIZE / 2;
const OUTER_R = 190;    // compass point positions
const INNER_R = 72;     // needle pivot circle radius
const DOT_R   = 8;      // compass point dot radius

// 8 cardinal + intercardinal angles (N, NE, E, SE, S, SW, W, NW)
// mapped to DILEMMAS in order
const POINT_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]; // degrees, 0 = top

function compassXY(angleDeg: number, radius: number): [number, number] {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return [CX + radius * Math.cos(rad), CY + radius * Math.sin(rad)];
}

// Compass-rose labels (same order as POINT_ANGLES)
const COMPASS_LABELS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

/* ─── Needle angle from dilemma index ──────────────────────────────────── */
function angleForIndex(idx: number): number {
  return POINT_ANGLES[idx];
}

/* ─── Helper: shortest-path rotation ───────────────────────────────────── */
function shortestPath(from: number, to: number): number {
  let diff = ((to - from) % 360 + 360) % 360;
  if (diff > 180) diff -= 360;
  return from + diff;
}

/* ─── LetterCard ─────────────────────────────────────────────────────────── */
function LetterCard({ num, accent }: { num: number; accent: string }) {
  const letter = LETTERS.find((l) => l.num === num);
  if (!letter) return null;

  return (
    <a
      href={`#letter-${String(num).padStart(2, "0")}`}
      className="group flex flex-col gap-1.5 rounded-xl p-3.5 transition-all duration-200 no-underline"
      style={{
        border: `1px solid ${accent}22`,
        background: "rgba(10,8,8,0.55)",
        minWidth: "9rem",
        flex: "1 1 9rem",
      }}
      onMouseOver={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = accent + "55";
        el.style.boxShadow = `0 0 20px -4px ${accent}33`;
        el.style.background = accent + "0d";
      }}
      onMouseOut={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = accent + "22";
        el.style.boxShadow = "";
        el.style.background = "rgba(10,8,8,0.55)";
      }}
    >
      <span
        className="font-mono text-[0.62rem] font-bold"
        style={{ color: accent }}
      >
        #{String(num).padStart(2, "0")}
      </span>
      <span className="display text-sm font-semibold leading-snug text-ghost-100">
        <T v={letter.title} />
      </span>
      <span
        className="mt-auto text-[0.7rem] font-medium transition-opacity group-hover:opacity-100"
        style={{ color: accent, opacity: 0.65 }}
      >
        <T v={{ en: "Read →", zh: "阅读 →" }} />
      </span>
    </a>
  );
}

/* ─── Animated needle via CSS transform ─────────────────────────────────── */
function Needle({
  angle,
  prevAngle,
}: {
  angle: number;
  prevAngle: number;
}) {
  // We track continuous angle to avoid wrap-around jumps
  const target = shortestPath(prevAngle, angle);
  const needleLen = INNER_R - 8;

  return (
    <g
      style={{
        transform: `rotate(${target}deg)`,
        transformOrigin: `${CX}px ${CY}px`,
        transition: "transform 600ms cubic-bezier(0.34,1.24,0.64,1)",
      }}
    >
      {/* Needle shaft */}
      <line
        x1={CX}
        y1={CY - needleLen}
        x2={CX}
        y2={CY + needleLen * 0.35}
        stroke="#d4af55"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Arrowhead */}
      <polygon
        points={`${CX},${CY - needleLen - 6} ${CX - 5},${CY - needleLen + 6} ${CX + 5},${CY - needleLen + 6}`}
        fill="#f3d77c"
      />
      {/* Tail stub */}
      <polygon
        points={`${CX},${CY + needleLen * 0.35 + 4} ${CX - 3.5},${CY + needleLen * 0.35 - 4} ${CX + 3.5},${CY + needleLen * 0.35 - 4}`}
        fill="#8aa5bf"
        fillOpacity="0.7"
      />
    </g>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export default function DilemmaCompass() {
  const { lang } = useLang();

  // Default: "fear-failing" is at index 3
  const defaultIdx = DILEMMAS.findIndex((d) => d.key === "fear-failing");
  const [selectedIdx, setSelectedIdx] = useState<number>(defaultIdx >= 0 ? defaultIdx : 3);
  const prevAngleRef = useRef<number>(POINT_ANGLES[defaultIdx >= 0 ? defaultIdx : 3]);

  function selectPoint(idx: number) {
    prevAngleRef.current = shortestPath(
      prevAngleRef.current,
      angleForIndex(selectedIdx)
    );
    setSelectedIdx(idx);
  }

  const selected: Dilemma = DILEMMAS[selectedIdx];
  const currentAngle = angleForIndex(selectedIdx);

  return (
    <section id="compass" className="holo rounded-2xl p-6 md:p-8">

      {/* Header */}
      <div className="mb-6 text-center">
        <p className="label-mono mb-2 text-[0.62rem] text-vital-400/70">
          <T v={{ en: "BETWEEN ROOMS IV AND V", zh: "第四室与第五室之间" }} />
        </p>
        <h2 className="display mb-2 text-2xl font-semibold text-vital-300 md:text-3xl">
          <T v={{ en: "The Compass · Start with What You Brought", zh: "罗盘 · 从你带来的那件事开始" }} />
        </h2>
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ghost-200/70">
          <T
            v={{
              en: "Pick the situation that most resembles yours today. The book will point you to four or five letters that speak to it.",
              zh: "挑出今日最像你的那种处境。书会指给你四五封正对此说话的信。",
            }}
          />
        </p>
      </div>

      {/* ─── Compass SVG ─────────────────────────────────────── */}
      <div className="flex justify-center">
        <svg
          viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
          width={SVG_SIZE}
          height={SVG_SIZE}
          className="w-full max-w-md"
          aria-label={lang === "zh" ? "罗盘图" : "Compass diagram"}
        >
          <defs>
            <radialGradient id="compass-bg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1d1813" stopOpacity="1" />
              <stop offset="100%" stopColor="#0a0808" stopOpacity="1" />
            </radialGradient>
            <filter id="dot-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="center-glow-c" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Outer decorative ring */}
          <circle cx={CX} cy={CY} r={OUTER_R + 18} fill="none" stroke="#d4af55" strokeOpacity="0.10" strokeWidth="1" />
          <circle cx={CX} cy={CY} r={OUTER_R + 8}  fill="none" stroke="#d4af55" strokeOpacity="0.06" strokeWidth="1" />

          {/* Rose backdrop */}
          <circle cx={CX} cy={CY} r={OUTER_R + 2} fill="url(#compass-bg)" />

          {/* Outer border ring */}
          <circle cx={CX} cy={CY} r={OUTER_R}     fill="none" stroke="#d4af55" strokeOpacity="0.20" strokeWidth="1.2" />

          {/* Inner pivot ring */}
          <circle cx={CX} cy={CY} r={INNER_R}     fill="none" stroke="#d4af55" strokeOpacity="0.14" strokeWidth="1" />

          {/* Cross-hair lines (N-S, E-W) */}
          {[0, 90].map((a) => {
            const [x1, y1] = compassXY(a, OUTER_R);
            const [x2, y2] = compassXY(a + 180, OUTER_R);
            return (
              <line
                key={a}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#d4af55"
                strokeOpacity="0.10"
                strokeWidth="0.8"
              />
            );
          })}
          {/* Diagonal lines (NE-SW, NW-SE) */}
          {[45, 135].map((a) => {
            const [x1, y1] = compassXY(a, OUTER_R);
            const [x2, y2] = compassXY(a + 180, OUTER_R);
            return (
              <line
                key={a}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#d4af55"
                strokeOpacity="0.06"
                strokeWidth="0.6"
              />
            );
          })}

          {/* Spoke lines from center to each point */}
          {DILEMMAS.map((d, i) => {
            const [px, py] = compassXY(POINT_ANGLES[i], OUTER_R - DOT_R - 2);
            const isActive = i === selectedIdx;
            return (
              <line
                key={d.key}
                x1={CX} y1={CY}
                x2={px} y2={py}
                stroke={d.accent}
                strokeOpacity={isActive ? 0.28 : 0.09}
                strokeWidth={isActive ? 1.2 : 0.7}
                style={{ transition: "stroke-opacity 0.4s, stroke-width 0.4s" }}
              />
            );
          })}

          {/* Compass points */}
          {DILEMMAS.map((d, i) => {
            const angle = POINT_ANGLES[i];
            const [px, py] = compassXY(angle, OUTER_R);
            const isActive = i === selectedIdx;

            // Label position — nudge outward past the dot
            const labelR = OUTER_R + 28;
            const [lx, ly] = compassXY(angle, labelR);

            // Tiny compass-direction label (N, NE…)
            const dirR = OUTER_R - 22;
            const [dx, dy] = compassXY(angle, dirR);

            return (
              <g
                key={d.key}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={d.situation[lang]}
                onClick={() => selectPoint(i)}
                onKeyDown={(e) => e.key === "Enter" && selectPoint(i)}
                className="cursor-pointer"
                style={{ outline: "none" }}
              >
                {/* Outer glow when active */}
                {isActive && (
                  <circle
                    cx={px} cy={py}
                    r={DOT_R + 10}
                    fill={d.accent}
                    fillOpacity="0.14"
                    filter="url(#dot-glow)"
                  />
                )}
                {/* Dot */}
                <circle
                  cx={px} cy={py}
                  r={isActive ? DOT_R + 2 : DOT_R}
                  fill={d.accent}
                  fillOpacity={isActive ? 0.92 : 0.55}
                  filter={isActive ? "url(#dot-glow)" : undefined}
                  style={{ transition: "r 0.3s, fill-opacity 0.3s" }}
                />
                {/* Inner bright */}
                <circle cx={px - 1.5} cy={py - 1.5} r={2.5} fill="white" fillOpacity={isActive ? 0.45 : 0.18} />

                {/* Cardinal direction text inside */}
                <text
                  x={dx} y={dy + 4}
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                  fontWeight="700"
                  fill={d.accent}
                  fillOpacity={isActive ? 0.8 : 0.35}
                  style={{ transition: "fill-opacity 0.3s" }}
                >
                  {COMPASS_LABELS[i]}
                </text>

                {/* Situation label outside */}
                <foreignObject
                  x={lx - 54}
                  y={ly - 20}
                  width="108"
                  height="40"
                  style={{ overflow: "visible", pointerEvents: "none" }}
                >
                  <div
                    style={{
                      textAlign: "center",
                      fontSize: "0.6rem",
                      lineHeight: "1.25",
                      fontFamily: lang === "zh" ? "Noto Serif SC, serif" : "Manrope, sans-serif",
                      color: d.accent,
                      opacity: isActive ? 1 : 0.55,
                      transition: "opacity 0.3s",
                      wordBreak: "keep-all",
                      padding: "2px 0",
                    }}
                  >
                    {d.situation[lang].length > 22
                      ? d.situation[lang].slice(0, 22) + "…"
                      : d.situation[lang]}
                  </div>
                </foreignObject>
              </g>
            );
          })}

          {/* Needle */}
          <Needle angle={currentAngle} prevAngle={prevAngleRef.current} />

          {/* Center pivot */}
          <circle cx={CX} cy={CY} r={10} fill="#1d1813" stroke="#d4af55" strokeOpacity="0.45" strokeWidth="1" />
          <circle cx={CX} cy={CY} r={4}  fill="#d4af55" fillOpacity="0.8" />

          {/* Center text — selected dilemma */}
          <foreignObject
            x={CX - 50}
            y={CY - 28}
            width="100"
            height="56"
            style={{ overflow: "visible", pointerEvents: "none" }}
          >
            <div
              style={{
                textAlign: "center",
                fontSize: "0.62rem",
                lineHeight: "1.35",
                fontFamily: lang === "zh"
                  ? "Noto Serif SC, serif"
                  : "Playfair Display, Cormorant Garamond, serif",
                color: selected.accent,
                opacity: 0.88,
                padding: "2px 4px",
              }}
            >
              {selected.situation[lang].length > 28
                ? selected.situation[lang].slice(0, 28) + "…"
                : selected.situation[lang]}
            </div>
          </foreignObject>
        </svg>
      </div>

      {/* ─── Selected dilemma full text ─────────────────────── */}
      <div
        className="mx-auto mb-6 mt-2 max-w-xl rounded-xl px-5 py-4 text-center text-sm leading-relaxed"
        style={{
          border: `1px solid ${selected.accent}30`,
          background: selected.accent + "0a",
          color: "#ede0c0",
          transition: "border-color 0.4s, background 0.4s",
        }}
      >
        <span
          className="display block text-base font-semibold mb-1"
          style={{ color: selected.accent }}
        >
          <T v={selected.situation} />
        </span>
        <span className="text-xs text-ghost-300/60">
          <T v={{ en: `${selected.relevant.length} letters speak to this`, zh: `${selected.relevant.length} 封信与此相关` }} />
        </span>
      </div>

      {/* ─── Letter cards ────────────────────────────────────── */}
      <div className="mb-2">
        <p className="label-mono mb-3 text-center text-[0.62rem] text-vital-400/60">
          <T v={{ en: "LETTERS THAT SPEAK TO THIS", zh: "对此说话的信" }} />
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {selected.relevant.map((n) => (
            <LetterCard key={n} num={n} accent={selected.accent} />
          ))}
        </div>
      </div>

      {/* ─── Dilemma quick-select strip ──────────────────────── */}
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {DILEMMAS.map((d, i) => (
          <button
            key={d.key}
            onClick={() => selectPoint(i)}
            className="rounded-full px-3 py-1 text-xs transition-all duration-200"
            style={{
              border: `1px solid ${d.accent}${i === selectedIdx ? "55" : "25"}`,
              background: i === selectedIdx ? d.accent + "20" : "transparent",
              color: i === selectedIdx ? d.accent : "#7a6c54",
              fontFamily: lang === "zh" ? "Noto Serif SC, serif" : undefined,
            }}
          >
            {COMPASS_LABELS[i]}&nbsp;&nbsp;
            {d.situation[lang].length > 20
              ? d.situation[lang].slice(0, 20) + "…"
              : d.situation[lang]}
          </button>
        ))}
      </div>

      {/* ─── Closing quote ───────────────────────────────────── */}
      <div className="mt-8 border-t border-neuro-500/15 pt-6 text-center">
        <blockquote className="display mx-auto max-w-xl text-sm italic leading-relaxed text-neuro-300/60">
          <T
            v={{
              en: '"The book is not a recipe; it is a library. Walk in with a question; let the right letter find you."',
              zh: '"此书不是菜谱，是一座书房。带着问题走进去，让对的那封信找到你。"',
            }}
          />
        </blockquote>
      </div>
    </section>
  );
}
