"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { T, useLang, Bi } from "./lang";
import { LETTERS, ROOMS } from "./content";

/* ── types ──────────────────────────────────────────────────── */
interface MaximEntry {
  index: number;          // global 0–151
  letterNum: number;      // 1–38
  maxIndex: number;       // 1–4 within letter
  roomId: string;
  accent: string;
  text: Bi;
  id: string;             // e.g. "L04.2"
}

/* ── build the flat 152-maxim list (stable, module-level) ─── */
const ALL_MAXIMS: MaximEntry[] = LETTERS.flatMap((letter) => {
  const room = ROOMS.find((r) => r.id === letter.roomId) ?? ROOMS[0];
  return letter.maxims.map((text, i) => ({
    index:     LETTERS.indexOf(letter) * 4 + i,
    letterNum: letter.num,
    maxIndex:  i + 1,
    roomId:    letter.roomId,
    accent:    room.accent,
    text,
    id:        `L${String(letter.num).padStart(2, "0")}.${i + 1}`,
  }));
});

/* ── room accent for border ──────────────────────────────────── */
const ROOM_ACCENTS: Record<string, string> = Object.fromEntries(
  ROOMS.map((r) => [r.id, r.accent])
);

/* ── autoplay speed (px per animation frame ~60fps) ─────────── */
const AUTO_SCROLL_PX_PER_FRAME = 0.5;  // ≈30px/sec

/* ════════════════════════════════════════════════════════════ */
export default function AphorismsScroll() {
  const { lang } = useLang();

  /* ── filter state ── */
  const [query, setQuery]           = useState("");
  const [activeRooms, setActiveRooms] = useState<Set<string>>(new Set());
  const [autoplay, setAutoplay]     = useState(false);
  const [paused, setPaused]         = useState(false);  // hover pause

  /* ── random target ref ── */
  const itemRefs   = useRef<Map<number, HTMLElement>>(new Map());
  const scrollRef  = useRef<HTMLDivElement>(null);
  const rafRef     = useRef<number | null>(null);
  // stable random seed index (set on "Random" click, never in render)
  const [randomIdx, setRandomIdx]  = useState<number | null>(null);

  /* ── derived: filtered maxims ── */
  const filtered = useMemo<MaximEntry[]>(() => {
    const q = query.trim().toLowerCase();
    return ALL_MAXIMS.filter((m) => {
      if (activeRooms.size > 0 && !activeRooms.has(m.roomId)) return false;
      if (q.length === 0) return true;
      return (
        m.text.en.toLowerCase().includes(q) ||
        m.text.zh.toLowerCase().includes(q)
      );
    });
  }, [query, activeRooms]);

  /* ── scroll to random ── */
  const handleRandom = useCallback(() => {
    if (filtered.length === 0 || !scrollRef.current) return;
    // derive a "random" index using Date.now() outside render
    const pick = filtered[Math.floor(Date.now() % filtered.length)];
    setRandomIdx(pick.index);
  }, [filtered]);

  // scroll whenever randomIdx changes
  useEffect(() => {
    if (randomIdx === null) return;
    const el = itemRefs.current.get(randomIdx);
    if (el && scrollRef.current) {
      scrollRef.current.scrollTo({ top: el.offsetTop - 24, behavior: "smooth" });
    }
  }, [randomIdx]);

  /* ── autoplay scroll ── */
  useEffect(() => {
    if (!autoplay || paused) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      return;
    }
    const tick = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop += AUTO_SCROLL_PX_PER_FRAME;
        // wrap around when we reach the bottom
        const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
        if (scrollTop + clientHeight >= scrollHeight - 4) {
          scrollRef.current.scrollTop = 0;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [autoplay, paused]);

  /* ── room filter toggle ── */
  const toggleRoom = useCallback((roomId: string) => {
    setActiveRooms((prev) => {
      const next = new Set(prev);
      if (next.has(roomId)) next.delete(roomId);
      else next.add(roomId);
      return next;
    });
  }, []);

  /* ── group filtered maxims by letter cluster ── */
  // We need to display them in clusters of 4 (one letter), with separators between.
  // Build an ordered list of unique letterNums that appear in filtered.
  const letterNums = useMemo(() => {
    const seen = new Set<number>();
    const out: number[] = [];
    filtered.forEach((m) => {
      if (!seen.has(m.letterNum)) {
        seen.add(m.letterNum);
        out.push(m.letterNum);
      }
    });
    return out;
  }, [filtered]);

  /* ── letter accent lookup ── */
  const maxByLetter = useMemo<Map<number, MaximEntry[]>>(() => {
    const map = new Map<number, MaximEntry[]>();
    filtered.forEach((m) => {
      const arr = map.get(m.letterNum) ?? [];
      arr.push(m);
      map.set(m.letterNum, arr);
    });
    return map;
  }, [filtered]);

  const letterRoom = useCallback((letterNum: number) => {
    const l = LETTERS.find((l) => l.num === letterNum)!;
    return ROOMS.find((r) => r.id === l.roomId)!;
  }, []);

  return (
    <section className="holo rounded-2xl p-6 md:p-8">
      {/* ── heading ── */}
      <div className="mb-1">
        <span className="label-mono" style={{ color: "#e8c466" }}>
          <T v={{ en: "THE MAXIMS", zh: "格言集" }} />
        </span>
      </div>
      <h2 className="display text-2xl md:text-3xl vital-text mb-1">
        <T v={{ en: "A Hundred and Fifty-Two Lines", zh: "一百五十二句" }} />
      </h2>
      <p className="text-sm md:text-base text-ghost-300 mb-5 max-w-2xl leading-relaxed">
        <T v={{
          en: "Four maxims per letter. One scroll, every line.",
          zh: "每封四则格言。一卷，一百五十二句。",
        }} />
      </p>

      {/* ── controls row ── */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        {/* search */}
        <div className="relative flex-1 min-w-0">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 shrink-0"
            width={14} height={14} viewBox="0 0 16 16" fill="none"
          >
            <circle cx={6.5} cy={6.5} r={5} stroke="#d4af55" strokeWidth={1.5} />
            <line x1={10.5} y1={10.5} x2={14} y2={14} stroke="#d4af55" strokeWidth={1.5} strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "en" ? "Search maxims…" : "搜索格言…"}
            className="w-full rounded-lg pl-9 pr-4 py-2 text-sm bg-black/30 border border-white/10
                       text-ghost-200 placeholder:text-ghost-500 outline-none
                       focus:border-vital-500/50 focus:bg-black/50 transition-all"
          />
          {query.length > 0 && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ghost-500 hover:text-ghost-200 transition"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* autoplay toggle */}
        <button
          onClick={() => setAutoplay((v) => !v)}
          className="label-mono text-[0.6rem] px-4 py-2 rounded-lg border transition-all shrink-0"
          style={{
            background: autoplay ? "rgba(212,175,85,0.15)" : "transparent",
            borderColor: autoplay ? "rgba(212,175,85,0.5)" : "rgba(255,255,255,0.1)",
            color: autoplay ? "#f3d77c" : "rgba(237,224,192,0.4)",
          }}
          aria-pressed={autoplay}
        >
          <T v={{ en: autoplay ? "⏸ Autoplay" : "▶ Autoplay", zh: autoplay ? "⏸ 自动滚动" : "▶ 自动滚动" }} />
        </button>
      </div>

      {/* ── room filter chips ── */}
      <div className="flex flex-wrap gap-2 mb-4">
        {ROOMS.map((room) => {
          const on = activeRooms.has(room.id);
          return (
            <button
              key={room.id}
              onClick={() => toggleRoom(room.id)}
              className="label-mono text-[0.58rem] px-3 py-1.5 rounded-full border transition-all"
              style={{
                background: on ? `${room.accent}20` : "transparent",
                borderColor: on ? room.accent : "rgba(255,255,255,0.1)",
                color: on ? room.accent : "rgba(237,224,192,0.35)",
              }}
              aria-pressed={on}
            >
              <T v={room.title} />
            </button>
          );
        })}
        {activeRooms.size > 0 && (
          <button
            onClick={() => setActiveRooms(new Set())}
            className="label-mono text-[0.58rem] px-3 py-1.5 rounded-full border border-white/10
                       text-ghost-400 hover:text-ghost-200 transition-all"
          >
            <T v={{ en: "Clear", zh: "清除" }} />
          </button>
        )}

        {/* random button */}
        <button
          onClick={handleRandom}
          className="label-mono text-[0.58rem] px-3 py-1.5 rounded-full border transition-all ml-auto"
          style={{
            background: "rgba(196,48,74,0.12)",
            borderColor: "rgba(196,48,74,0.4)",
            color: "#e87a93",
          }}
        >
          <T v={{ en: "Random ✦", zh: "随机 ✦" }} />
        </button>
      </div>

      {/* ── result count ── */}
      {(query.length > 0 || activeRooms.size > 0) && (
        <p className="label-mono text-[0.58rem] text-ghost-500 mb-3">
          {filtered.length === 0
            ? (lang === "en" ? "No maxims match" : "无匹配格言")
            : `${filtered.length} ${lang === "en" ? (filtered.length === 1 ? "maxim" : "maxims") : "条格言"}`}
        </p>
      )}

      {/* ── scroll region ── */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="rounded-xl overflow-y-auto"
        style={{
          height: 480,
          border: "1px solid rgba(212,175,85,0.10)",
          background: "rgba(10,8,8,0.45)",
          scrollbarWidth: "thin",
          scrollbarColor: "#28201a #0a0808",
        }}
      >
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center px-6">
            <svg width={40} height={40} viewBox="0 0 40 40" fill="none" opacity={0.3}>
              <rect x={4} y={8} width={32} height={26} rx={3} stroke="#d4af55" strokeWidth={1.5} />
              <line x1={10} y1={16} x2={30} y2={16} stroke="#d4af55" strokeWidth={1} />
              <line x1={10} y1={21} x2={30} y2={21} stroke="#d4af55" strokeWidth={1} />
              <line x1={10} y1={26} x2={22} y2={26} stroke="#d4af55" strokeWidth={1} />
            </svg>
            <p className="text-ghost-500 text-sm">
              <T v={{ en: "No maxims match your search.", zh: "无格言匹配当前搜索条件。" }} />
            </p>
          </div>
        ) : (
          <div className="px-1 py-2">
            {letterNums.map((letterNum, clusterIdx) => {
              const maxims = maxByLetter.get(letterNum) ?? [];
              const room   = letterRoom(letterNum);
              const letter = LETTERS.find((l) => l.num === letterNum)!;

              return (
                <div key={letterNum}>
                  {/* cluster separator between letter groups */}
                  {clusterIdx > 0 && (
                    <div className="flex items-center gap-3 px-5 py-1.5">
                      <div className="flex-1 h-px"
                           style={{ background: `linear-gradient(90deg, transparent, ${room.accent}30, transparent)` }} />
                      <span className="label-mono text-[0.52rem]"
                            style={{ color: `${room.accent}66` }}>
                        {`L${String(letterNum).padStart(2, "0")}`}
                      </span>
                      <div className="flex-1 h-px"
                           style={{ background: `linear-gradient(90deg, transparent, ${room.accent}30, transparent)` }} />
                    </div>
                  )}

                  {/* letter cluster header (subtle) */}
                  <div
                    className="px-5 pt-2 pb-1 flex items-center gap-2"
                    style={{ opacity: 0.55 }}
                  >
                    <span className="label-mono text-[0.52rem]" style={{ color: room.accent }}>
                      {room.title[lang]}
                    </span>
                    <span className="text-ghost-600 text-[0.6rem]">·</span>
                    <span className="display text-[0.7rem] text-ghost-400">
                      {letter.title[lang]}
                    </span>
                  </div>

                  {/* maxims in this cluster */}
                  {maxims.map((m) => (
                    <figure
                      key={m.id}
                      ref={(el) => {
                        if (el) itemRefs.current.set(m.index, el);
                        else itemRefs.current.delete(m.index);
                      }}
                      id={`maxim-${m.id}`}
                      className="relative px-5 py-4 group"
                      style={{ margin: 0 }}
                    >
                      {/* colored left border */}
                      <div
                        className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full transition-all"
                        style={{
                          background: m.accent,
                          opacity: 0.45,
                        }}
                      />

                      {/* hover highlight */}
                      <div
                        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ background: `${m.accent}07` }}
                      />

                      <div className="relative">
                        {/* label chip */}
                        <span
                          className="label-mono text-[0.52rem] px-1.5 py-0.5 rounded mb-2 inline-block"
                          style={{
                            background: `${m.accent}15`,
                            color: m.accent,
                            border: `1px solid ${m.accent}30`,
                          }}
                        >
                          {m.id}
                        </span>

                        {/* maxim text */}
                        <blockquote
                          className="display text-base md:text-lg italic leading-snug text-ghost-100"
                          style={{ margin: 0 }}
                        >
                          <T v={m.text} />
                        </blockquote>
                      </div>
                    </figure>
                  ))}
                </div>
              );
            })}

            {/* bottom padding */}
            <div style={{ height: 24 }} />
          </div>
        )}
      </div>

      {/* ── stats row ── */}
      <div className="mt-3 flex items-center gap-4 flex-wrap">
        <span className="label-mono text-[0.58rem] text-ghost-500">
          {lang === "en"
            ? `${ALL_MAXIMS.length} maxims · 38 letters · 5 rooms`
            : `${ALL_MAXIMS.length} 则格言 · 38 封信 · 五个主题室`}
        </span>
        <div className="flex gap-1.5 ml-auto">
          {ROOMS.map((room) => (
            <div
              key={room.id}
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: room.accent, opacity: 0.7 }}
              title={room.title[lang]}
            />
          ))}
        </div>
      </div>

      {/* ── closing caption ── */}
      <p className="mt-4 text-xs italic text-center"
         style={{ color: "rgba(212,175,85,0.48)" }}>
        <T v={{
          en: "\"Carry one. Tomorrow morning, before you check anything, say it again.\"",
          zh: "\"带走一句。明天早晨，在你查看任何东西之前，再说一遍。\"",
        }} />
      </p>
    </section>
  );
}
