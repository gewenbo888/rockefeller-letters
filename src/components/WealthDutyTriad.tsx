"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { WEALTH_DUTIES, LETTERS, DutyNode, Letter } from "./content";

/* ─── SVG geometry ──────────────────────────────────────────────────────── */
const SVG_W = 520;
const SVG_H = 460;

// Equilateral triangle vertices (centred in the SVG)
// Top: Create (gold) — Bottom-left: Preserve (emerald) — Bottom-right: Return (plum)
const CX = SVG_W / 2;
const CY = SVG_H / 2 + 10;
const R = 160; // circumradius

function vertex(angleDeg: number): [number, number] {
  const rad = ((angleDeg - 90) * Math.PI) / 180; // -90 so 0° is at top
  return [CX + R * Math.cos(rad), CY + R * Math.sin(rad)];
}

// Three vertices: top (0°), bottom-left (120°), bottom-right (240°)
const V: Record<string, [number, number]> = {
  create:   vertex(0),
  preserve: vertex(120),
  return:   vertex(240),
};

// Centroid of the triangle
const CENT: [number, number] = [
  (V.create[0] + V.preserve[0] + V.return[0]) / 3,
  (V.create[1] + V.preserve[1] + V.return[1]) / 3,
];

/* ─── Accent colours matching DutyNode.accent ──────────────────────────── */
const GLOW: Record<string, string> = {
  create:   "rgba(212,175,85,",
  preserve: "rgba(46,184,140,",
  return:   "rgba(138,91,179,",
};

/* ─── Tooltip helpers ───────────────────────────────────────────────────── */
interface TooltipState {
  letterNum: number;
  x: number;
  y: number;
}

/* ─── Letter-chip component ─────────────────────────────────────────────── */
function LetterChip({
  num,
  accent,
  onHover,
  onLeave,
}: {
  num: number;
  accent: string;
  onHover: (n: number, rect: DOMRect) => void;
  onLeave: () => void;
}) {
  return (
    <a
      href={`#letter-${String(num).padStart(2, "0")}`}
      onMouseEnter={(e) => onHover(num, (e.currentTarget as HTMLElement).getBoundingClientRect())}
      onMouseLeave={onLeave}
      onFocus={(e) => onHover(num, (e.currentTarget as HTMLElement).getBoundingClientRect())}
      onBlur={onLeave}
      className="inline-flex items-center justify-center h-7 w-7 rounded-full border text-xs font-mono font-semibold transition-all duration-200"
      style={{
        borderColor: accent + "55",
        color: accent,
        background: accent + "12",
      }}
      onMouseOver={(e) => {
        (e.currentTarget as HTMLElement).style.background = accent + "28";
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 12px -2px ${accent}66`;
      }}
      onMouseOut={(e) => {
        (e.currentTarget as HTMLElement).style.background = accent + "12";
        (e.currentTarget as HTMLElement).style.boxShadow = "";
      }}
    >
      {num}
    </a>
  );
}

/* ─── Duty card component ───────────────────────────────────────────────── */
function DutyCard({
  duty,
  active,
  onClick,
}: {
  duty: DutyNode;
  active: boolean;
  onClick: () => void;
}) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  function handleHover(num: number, _rect: DOMRect) {
    setTooltip({ letterNum: num, x: 0, y: 0 });
  }
  function handleLeave() {
    setTooltip(null);
  }

  const letter = tooltip
    ? LETTERS.find((l) => l.num === tooltip.letterNum)
    : null;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      className="relative flex cursor-pointer flex-col gap-3 rounded-xl p-5 transition-all duration-300"
      style={{
        border: `1px solid ${duty.accent}${active ? "55" : "28"}`,
        background: active
          ? GLOW[duty.key] + "0a)"
          : "rgba(10,8,8,0.45)",
        boxShadow: active
          ? `0 0 32px -8px ${duty.accent}40`
          : "none",
      }}
    >
      {/* Accent pill */}
      <div
        className="mb-1 w-fit rounded-full px-3 py-0.5 label-mono text-[0.58rem]"
        style={{
          background: duty.accent + "18",
          color: duty.accent,
          border: `1px solid ${duty.accent}33`,
        }}
      >
        <T v={duty.name} />
      </div>

      {/* Display name */}
      <h3
        className="display text-xl font-semibold leading-tight"
        style={{ color: duty.accent }}
      >
        <T v={duty.name} />
      </h3>

      {/* Gloss */}
      <p className="text-sm leading-relaxed text-ghost-200/80">
        <T v={duty.gloss} />
      </p>

      {/* Letter chips */}
      <div className="mt-1">
        <p
          className="mb-2 label-mono text-[0.58rem]"
          style={{ color: duty.accent + "aa" }}
        >
          <T v={{ en: "LETTERS", zh: "相关信件" }} />
        </p>
        <div className="flex flex-wrap gap-2">
          {duty.letters.map((n) => (
            <LetterChip
              key={n}
              num={n}
              accent={duty.accent}
              onHover={handleHover}
              onLeave={handleLeave}
            />
          ))}
        </div>
      </div>

      {/* Tooltip */}
      {letter && (
        <div
          className="absolute bottom-full left-1/2 z-30 mb-2 w-56 -translate-x-1/2 rounded-lg border p-3 text-xs shadow-xl"
          style={{
            background: "rgba(19,16,12,0.97)",
            borderColor: duty.accent + "44",
            color: "#ede0c0",
          }}
        >
          <span
            className="mono mr-1.5 text-[0.62rem] font-bold"
            style={{ color: duty.accent }}
          >
            #{letter.num}
          </span>
          <T v={letter.title} />
        </div>
      )}
    </div>
  );
}

/* ─── Main component ────────────────────────────────────────────────────── */
export default function WealthDutyTriad() {
  const { lang } = useLang();
  const [activeKey, setActiveKey] = useState<string | null>(null);

  function toggle(key: string) {
    setActiveKey((prev) => (prev === key ? null : key));
  }

  /* label offsets so they sit comfortably outside the dots */
  const labelOffset: Record<string, [number, number]> = {
    create:   [0, -28],
    preserve: [-36, 18],
    return:   [36, 18],
  };

  return (
    <section id="wealth-duty-triad" className="holo rounded-2xl p-6 md:p-8">

      {/* Header */}
      <div className="mb-6 text-center">
        <p className="label-mono mb-2 text-[0.62rem] text-vital-400/70">
          <T v={{ en: "BEFORE ROOM IV · THE WAY OF WEALTH", zh: "第四室之前 · 财道" }} />
        </p>
        <h2 className="display mb-2 text-2xl font-semibold text-vital-300 md:text-3xl">
          <T v={{ en: "The Three Duties of Wealth", zh: "财富的三项责任" }} />
        </h2>
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ghost-200/70">
          <T
            v={{
              en: "Create what is valuable. Preserve what you built. Return it — in life, with judgment.",
              zh: "创造有价值之物。守持你所建之物。回馈之——在生前，带着判断。",
            }}
          />
        </p>
      </div>

      {/* ─── Triangle SVG ─────────────────────────────────────── */}
      <div className="flex justify-center">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          width={SVG_W}
          height={SVG_H}
          className="w-full max-w-lg"
          aria-hidden="true"
        >
          <defs>
            {/* Glow filters for each duty */}
            {WEALTH_DUTIES.map((d) => (
              <filter key={d.key} id={`glow-${d.key}`} x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            ))}
            <filter id="glow-center" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            {/* Central radial gradient */}
            <radialGradient id="center-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#d4af55" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#d4af55" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Faint fill inside the triangle */}
          <polygon
            points={`${V.create.join(",")} ${V.preserve.join(",")} ${V.return.join(",")}`}
            fill="rgba(212,175,85,0.04)"
            stroke="none"
          />

          {/* Edge lines between vertices */}
          {(["create-preserve", "preserve-return", "return-create"] as const).map(
            (pair) => {
              const [a, b] = pair.split("-") as [string, string];
              return (
                <line
                  key={pair}
                  x1={V[a][0]} y1={V[a][1]}
                  x2={V[b][0]} y2={V[b][1]}
                  stroke="#d4af55"
                  strokeOpacity="0.30"
                  strokeWidth="1.2"
                />
              );
            }
          )}

          {/* Lines from centroid to each vertex (faint) */}
          {WEALTH_DUTIES.map((d) => (
            <line
              key={d.key + "-center"}
              x1={CENT[0]} y1={CENT[1]}
              x2={V[d.key][0]} y2={V[d.key][1]}
              stroke={d.accent}
              strokeOpacity={activeKey === d.key ? 0.35 : 0.12}
              strokeWidth="1"
              strokeDasharray="3 5"
              style={{ transition: "stroke-opacity 0.3s" }}
            />
          ))}

          {/* Center glow circle */}
          <circle cx={CENT[0]} cy={CENT[1]} r={52} fill="url(#center-glow)" />

          {/* Center text */}
          <text
            x={CENT[0]}
            y={CENT[1] - 10}
            textAnchor="middle"
            fontFamily="Playfair Display, Cormorant Garamond, serif"
            fontSize="13"
            fontWeight="600"
            fill="#d4af55"
            fillOpacity="0.60"
          >
            {lang === "zh" ? "财" : "WEALTH"}
          </text>
          {lang === "zh" && (
            <text
              x={CENT[0]}
              y={CENT[1] + 10}
              textAnchor="middle"
              fontFamily="Noto Serif SC, serif"
              fontSize="11"
              fill="#d4af55"
              fillOpacity="0.42"
            >
              富
            </text>
          )}

          {/* Vertex dots + labels */}
          {WEALTH_DUTIES.map((d) => {
            const [vx, vy] = V[d.key];
            const [lox, loy] = labelOffset[d.key];
            const isActive = activeKey === d.key;

            return (
              <g
                key={d.key}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                onClick={() => toggle(d.key)}
                onKeyDown={(e) => e.key === "Enter" && toggle(d.key)}
                className="cursor-pointer"
                style={{ outline: "none" }}
              >
                {/* Outer glow ring */}
                <circle
                  cx={vx}
                  cy={vy}
                  r={isActive ? 22 : 16}
                  fill={d.accent}
                  fillOpacity={isActive ? 0.15 : 0.07}
                  style={{ transition: "r 0.3s, fill-opacity 0.3s" }}
                />
                {/* Main dot */}
                <circle
                  cx={vx}
                  cy={vy}
                  r={isActive ? 9 : 7}
                  fill={d.accent}
                  fillOpacity={isActive ? 0.92 : 0.72}
                  filter={`url(#glow-${d.key})`}
                  style={{ transition: "r 0.3s, fill-opacity 0.3s" }}
                />
                {/* Inner bright highlight */}
                <circle cx={vx - 2} cy={vy - 2} r={2.5} fill="white" fillOpacity={isActive ? 0.55 : 0.28} />

                {/* EN label */}
                <text
                  x={vx + lox}
                  y={vy + loy + 4}
                  textAnchor="middle"
                  fontFamily="Playfair Display, Cormorant Garamond, serif"
                  fontSize="12"
                  fontWeight="700"
                  fill={d.accent}
                  fillOpacity={isActive ? 1 : 0.80}
                  style={{ transition: "fill-opacity 0.3s" }}
                >
                  {d.name.en.toUpperCase()}
                </text>
                {/* ZH label */}
                <text
                  x={vx + lox}
                  y={vy + loy + 19}
                  textAnchor="middle"
                  fontFamily="Noto Serif SC, serif"
                  fontSize="10"
                  fill={d.accent}
                  fillOpacity={isActive ? 0.85 : 0.55}
                  style={{ transition: "fill-opacity 0.3s" }}
                >
                  {d.name.zh}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* ─── Three duty cards ────────────────────────────────── */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {WEALTH_DUTIES.map((d) => (
          <DutyCard
            key={d.key}
            duty={d}
            active={activeKey === d.key}
            onClick={() => toggle(d.key)}
          />
        ))}
      </div>

      {/* ─── Closing quote ───────────────────────────────────── */}
      <div className="mt-8 border-t border-vital-500/12 pt-6 text-center">
        <blockquote className="display mx-auto max-w-2xl text-sm italic leading-relaxed text-vital-400/70 md:text-base">
          <T
            v={{
              en: '"The deepest insult to wealth is to think of it as the goal. Wealth is a structure — for creating, preserving, and returning value to the people around you."',
              zh: '"对财富最深的侮辱，是把它当作目的。财富是一种结构——为「创造价值、守持价值、把价值回馈给你身边之人」而设。"',
            }}
          />
        </blockquote>
      </div>
    </section>
  );
}
