"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { T, useLang } from "./lang";
import { VIRTUES, PROFILES, type Virtue, type Profile } from "./content";

// ─── deterministic profile scores ──────────────────────────────────────────
// order matches VIRTUES: D X P C S M V B
const PROFILE_SCORES: Record<string, number[]> = {
  young:     [85, 88, 60, 55, 58, 50, 45, 92],
  midcareer: [75, 70, 78, 88, 85, 80, 62, 75],
  elder:     [65, 60, 82, 75, 72, 70, 92, 65],
};

const PROFILE_COLORS: Record<string, string> = {
  young:     "#d4af55",
  midcareer: "#2eb88c",
  elder:     "#8a5bb3",
};

// ─── octagon helpers ────────────────────────────────────────────────────────
const CX = 180, CY = 180, R = 140;

function octPoint(i: number, r: number): [number, number] {
  const angle = (Math.PI / 4) * i - Math.PI / 2;
  return [CX + r * Math.cos(angle), CY + r * Math.sin(angle)];
}

function buildPolygon(scores: number[]): string {
  return scores
    .map((s, i) => {
      const [x, y] = octPoint(i, (s / 100) * R);
      return `${x},${y}`;
    })
    .join(" ");
}

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

function lerpColor(a: string, b: string, t: number): string {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const r = Math.round(ca.r + (cb.r - ca.r) * t);
  const g = Math.round(ca.g + (cb.g - ca.g) * t);
  const bl = Math.round(ca.b + (cb.b - ca.b) * t);
  return `rgb(${r},${g},${bl})`;
}

function lerpPolygon(from: number[], to: number[], t: number): number[] {
  return from.map((v, i) => v + (to[i] - v) * t);
}

// ─── component ──────────────────────────────────────────────────────────────
export default function VirtueRadar() {
  const { lang } = useLang();
  const [activeProfile, setActiveProfile] = useState<string>("midcareer");
  const [hoveredVirtue, setHoveredVirtue] = useState<number | null>(null);

  // animated polygon state
  const animScores = useRef<number[]>(PROFILE_SCORES["midcareer"]);
  const [displayScores, setDisplayScores] = useState<number[]>(PROFILE_SCORES["midcareer"]);
  const animRef = useRef<number | null>(null);
  const prevProfile = useRef<string>("midcareer");

  const startAnim = useCallback((target: string) => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    const from = [...animScores.current];
    const to = PROFILE_SCORES[target];
    const start = performance.now();
    const dur = 600;

    function step(now: number) {
      const raw = (now - start) / dur;
      const t = raw >= 1 ? 1 : 1 - Math.pow(1 - raw, 3); // ease-out-cubic
      const interpolated = lerpPolygon(from, to, t);
      animScores.current = interpolated;
      setDisplayScores([...interpolated]);
      if (raw < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        animScores.current = to;
        setDisplayScores([...to]);
      }
    }
    animRef.current = requestAnimationFrame(step);
  }, []);

  function handleProfile(key: string) {
    if (key === activeProfile) return;
    prevProfile.current = activeProfile;
    setActiveProfile(key);
    startAnim(key);
  }

  useEffect(() => () => { if (animRef.current) cancelAnimationFrame(animRef.current); }, []);

  const activeColor = PROFILE_COLORS[activeProfile];
  const activeScores = displayScores;
  const ghostProfiles = PROFILES.filter((p) => p.key !== activeProfile);

  // grid lines at 20 40 60 80 100
  const gridLevels = [20, 40, 60, 80, 100];

  return (
    <div className="holo rounded-2xl p-6 md:p-10">
      {/* subtitle */}
      <p className="text-ghost-300 text-sm mb-6 max-w-2xl">
        <T v={{ en: "Eight virtues the 38 letters are training. Pick a reader profile to see which ones the book prioritizes for you today.", zh: "这三十八封信所训练的，是八种德。选一种读者档案，看本书今天为你优先训练的是哪几种。" }} />
      </p>

      {/* profile toggle */}
      <div className="flex flex-wrap gap-2 mb-8">
        {PROFILES.map((p) => {
          const col = PROFILE_COLORS[p.key];
          const isActive = p.key === activeProfile;
          return (
            <button
              key={p.key}
              onClick={() => handleProfile(p.key)}
              style={{
                borderColor: col,
                backgroundColor: isActive ? col + "33" : "transparent",
                color: isActive ? col : "#a89876",
              }}
              className="px-4 py-1.5 rounded-full border text-sm font-mono transition-all duration-200 hover:opacity-90"
            >
              <T v={p.name} />
            </button>
          );
        })}
      </div>

      {/* radar + detail grid */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* SVG radar */}
        <div className="flex-shrink-0 flex justify-center">
          <svg viewBox="0 0 360 360" width={320} height={320} className="overflow-visible">
            {/* concentric octagonal grids */}
            {gridLevels.map((lvl) => {
              const pts = Array.from({ length: 8 }, (_, i) => octPoint(i, (lvl / 100) * R).join(",")).join(" ");
              return (
                <polygon
                  key={lvl}
                  points={pts}
                  fill="none"
                  stroke="#d4af55"
                  strokeOpacity={0.12}
                  strokeWidth={1}
                />
              );
            })}

            {/* spokes */}
            {VIRTUES.map((_, i) => {
              const [x, y] = octPoint(i, R);
              return (
                <line
                  key={i}
                  x1={CX} y1={CY} x2={x} y2={y}
                  stroke="#d4af55"
                  strokeOpacity={hoveredVirtue === i ? 0.55 : 0.14}
                  strokeWidth={hoveredVirtue === i ? 1.5 : 1}
                />
              );
            })}

            {/* ghost overlays */}
            {ghostProfiles.map((p) => {
              const sc = PROFILE_SCORES[p.key];
              const col = PROFILE_COLORS[p.key];
              return (
                <polygon
                  key={p.key}
                  points={buildPolygon(sc)}
                  fill={col}
                  fillOpacity={0.04}
                  stroke={col}
                  strokeOpacity={0.12}
                  strokeWidth={1}
                />
              );
            })}

            {/* active polygon */}
            <polygon
              points={buildPolygon(activeScores)}
              fill={activeColor}
              fillOpacity={0.18}
              stroke={activeColor}
              strokeOpacity={0.85}
              strokeWidth={2}
              style={{ transition: "none" }}
            />

            {/* hovered virtue fill boost */}
            {hoveredVirtue !== null && (
              <polygon
                points={buildPolygon(
                  activeScores.map((s, i) => (i === hoveredVirtue ? s : s * 0.3))
                )}
                fill={activeColor}
                fillOpacity={0.12}
                stroke="none"
              />
            )}

            {/* dots at vertices */}
            {activeScores.map((s, i) => {
              const [x, y] = octPoint(i, (s / 100) * R);
              const isHov = hoveredVirtue === i;
              return (
                <circle
                  key={i}
                  cx={x} cy={y} r={isHov ? 6 : 4}
                  fill={isHov ? "#fff" : activeColor}
                  fillOpacity={isHov ? 1 : 0.9}
                  stroke={activeColor}
                  strokeWidth={isHov ? 2 : 1}
                  style={{ filter: isHov ? `drop-shadow(0 0 6px ${activeColor})` : undefined }}
                />
              );
            })}

            {/* axis labels */}
            {VIRTUES.map((v, i) => {
              const [x, y] = octPoint(i, R + 20);
              const isHov = hoveredVirtue === i;
              return (
                <text
                  key={i}
                  x={x} y={y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={isHov ? 15 : 13}
                  fontWeight={isHov ? "700" : "600"}
                  fontFamily="'Playfair Display', serif"
                  fill={isHov ? "#f3d77c" : "#d4af55"}
                  fillOpacity={isHov ? 1 : 0.85}
                >
                  {v.sym}
                </text>
              );
            })}
          </svg>
        </div>

        {/* virtue grid */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3">
          {VIRTUES.map((v, i) => {
            const score = Math.round(PROFILE_SCORES[activeProfile][i]);
            const isHov = hoveredVirtue === i;
            return (
              <div
                key={v.sym}
                onMouseEnter={() => setHoveredVirtue(i)}
                onMouseLeave={() => setHoveredVirtue(null)}
                className="rounded-xl border p-3 cursor-default transition-all duration-150"
                style={{
                  borderColor: isHov ? activeColor : "rgba(212,175,85,0.15)",
                  backgroundColor: isHov ? activeColor + "10" : "rgba(255,255,255,0.02)",
                }}
              >
                {/* sym */}
                <div
                  className="font-display text-3xl font-bold mb-1 leading-none"
                  style={{ color: "#d4af55" }}
                >
                  {v.sym}
                </div>
                {/* name */}
                <div className="font-display text-sm font-bold text-ghost-100 mb-0.5">
                  <T v={v.name} />
                </div>
                {/* gloss */}
                <div className="text-xs text-ghost-500 mb-2">
                  <T v={v.gloss} />
                </div>
                {/* letter chips */}
                <div className="flex flex-wrap gap-1 mb-2">
                  {v.letters.map((n) => (
                    <a
                      key={n}
                      href={`#letter-${String(n).padStart(2, "0")}`}
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded border transition-colors"
                      style={{
                        color: "#f3d77c",
                        borderColor: "rgba(243,215,124,0.25)",
                        backgroundColor: "rgba(243,215,124,0.06)",
                      }}
                    >
                      {n}
                    </a>
                  ))}
                </div>
                {/* score bar */}
                <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${score}%`,
                      backgroundColor: activeColor,
                      opacity: 0.7,
                    }}
                  />
                </div>
                <div className="text-[10px] font-mono mt-1" style={{ color: activeColor + "bb" }}>
                  {score}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* profile description */}
      {(() => {
        const p = PROFILES.find((x) => x.key === activeProfile)!;
        return (
          <div
            className="mt-6 rounded-xl border px-5 py-4 text-sm"
            style={{ borderColor: activeColor + "30", backgroundColor: activeColor + "08" }}
          >
            <span className="font-display font-semibold mr-2" style={{ color: activeColor }}>
              <T v={p.name} />
            </span>
            <span className="text-ghost-300">
              <T v={p.note} />
            </span>
          </div>
        );
      })()}

      {/* closing italic */}
      <p className="mt-6 text-sm italic text-center" style={{ color: "#d4af55bb" }}>
        <T v={{ en: "\"No single letter trains all eight. That is why the book wrote thirty-eight.\"", zh: "\"没有一封信能一举训练八德。这便是本书写下三十八封的缘故。\"" }} />
      </p>
    </div>
  );
}
