"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { T, useLang } from "./lang";
import { RECURSION_LAYERS, type RecursionLayer } from "./content";

// ─── per-layer try-this advice ───────────────────────────────────────────────
const TRY_THIS: Record<string, { en: string; zh: string }> = {
  line:    { en: "Choose one maxim from the 152. Memorize it. Bring it to your desk Monday. That is a complete reading.", zh: "从 152 则格言里选一则，记住它，周一带到桌前。这就是完整的阅读。" },
  letter:  { en: "Read letter 17 tonight on patience. Read it again in three days. Notice what changed.", zh: "今晚读第 17 封——忍耐。三天后再读一遍，留意有何不同。" },
  room:    { en: "Open Room III, read all seven letters in one sitting, then ask: which one makes me uncomfortable? Start there.", zh: "打开第三室，一口气读完七封，然后问：哪一封让我不自在？从那封开始。" },
  book:    { en: "Read the whole book in one afternoon with a pencil. Your marks will be the text that matters.", zh: "一个下午手持铅笔读完全书。你的标注才是真正要紧的文本。" },
  quarter: { en: "Pick twelve letters — one per week. Apply each before reading the next. The gap is where learning lives.", zh: "选十二封，每周一封，先应用再读下一封。那个间隔，才是学习发生的地方。" },
  year:    { en: "Reread from cover to cover at year-end. The letters that once felt obvious will now feel personal.", zh: "年底从头读到尾。那些当年显而易见的信，如今会有个人意味。" },
  decade:  { en: "Find the two letters you disliked most on first read. A decade later they are usually the correct ones.", zh: "找出初读时最不喜欢的两封。十年后，它们通常是对的那两封。" },
  career:  { en: "On the last day before retirement, read letter 38 aloud. You will recognize every sentence differently.", zh: "退休前最后一天，大声朗读第 38 封。你会以完全不同的方式认出每一句。" },
  family:  { en: "Hand your copy to your own child — with the foreword about the book's authorship underlined. Truth first.", zh: "把你的那本递给自己的孩子，把前言里关于作者归属的那段话划好。先给真相。" },
  wisdom:  { en: "When money has stopped being the subject, the thirty-eight letters are about how to be a person. That is enough.", zh: "当钱不再是主题时，这三十八封是关于如何做一个人的。这已足够。" },
};

// ─── per-layer SVG symbols ────────────────────────────────────────────────────
function LayerIcon({ k, color }: { k: string; color: string }) {
  const s = 28;
  const props = { width: s, height: s, viewBox: `0 0 ${s} ${s}`, fill: "none", "aria-hidden": true as const };

  switch (k) {
    case "line":
      return (
        <svg {...props}>
          <line x1={4} y1={14} x2={24} y2={14} stroke={color} strokeWidth={1.8} strokeLinecap="round" />
          <line x1={4} y1={18} x2={24} y2={18} stroke={color} strokeWidth={1} strokeLinecap="round" strokeOpacity={0.4} />
        </svg>
      );
    case "letter":
      return (
        <svg {...props}>
          <rect x={3} y={7} width={22} height={15} rx={2} stroke={color} strokeWidth={1.5} />
          <polyline points="3,7 14,16 25,7" stroke={color} strokeWidth={1.5} fill="none" />
        </svg>
      );
    case "room":
      return (
        <svg {...props}>
          <rect x={4} y={5} width={20} height={18} rx={1} stroke={color} strokeWidth={1.5} />
          <rect x={11} y={16} width={6} height={7} stroke={color} strokeWidth={1.2} rx={0.5} />
          <line x1={14} y1={19} x2={14} y2={21} stroke={color} strokeWidth={1} strokeOpacity={0.6} />
        </svg>
      );
    case "book":
      return (
        <svg {...props}>
          <rect x={5} y={4} width={14} height={20} rx={1.5} stroke={color} strokeWidth={1.5} />
          <line x1={5} y1={9} x2={19} y2={9} stroke={color} strokeWidth={1} strokeOpacity={0.5} />
          <line x1={7} y1={13} x2={17} y2={13} stroke={color} strokeWidth={1} strokeOpacity={0.35} />
          <line x1={7} y1={16} x2={15} y2={16} stroke={color} strokeWidth={1} strokeOpacity={0.35} />
        </svg>
      );
    case "quarter":
      return (
        <svg {...props}>
          <rect x={3} y={5} width={22} height={19} rx={2} stroke={color} strokeWidth={1.4} />
          <line x1={3} y1={10} x2={25} y2={10} stroke={color} strokeWidth={1} />
          {[6, 11, 16, 21].map((x) => (
            [13, 18].map((y) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={3} height={2.5} rx={0.5}
                fill={color} fillOpacity={y === 13 ? 0.8 : 0.25} />
            ))
          ))}
        </svg>
      );
    case "year":
      return (
        <svg {...props}>
          <rect x={3} y={5} width={22} height={19} rx={2} stroke={color} strokeWidth={1.4} />
          <line x1={3} y1={10} x2={25} y2={10} stroke={color} strokeWidth={1} />
          {[6, 11, 16, 21].map((x) =>
            [13, 16, 19, 22].map((y) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={2.5} height={2} rx={0.3}
                fill={color} fillOpacity={0.5} />
            ))
          )}
        </svg>
      );
    case "decade":
      return (
        <svg {...props}>
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={11} y={2 + i * 2.5} width={8} height={1.5} rx={0.5}
              fill={color} fillOpacity={0.3 + i * 0.07} />
          ))}
          <line x1={9} y1={2} x2={9} y2={27} stroke={color} strokeWidth={1.5} strokeOpacity={0.6} />
        </svg>
      );
    case "career":
      return (
        <svg {...props}>
          <line x1={3} y1={14} x2={22} y2={14} stroke={color} strokeWidth={1.5} />
          <polyline points="19,10 25,14 19,18" stroke={color} strokeWidth={1.5} fill="none" />
          {[7, 12, 17].map((x) => (
            <circle key={x} cx={x} cy={14} r={2} fill={color} fillOpacity={0.7} />
          ))}
        </svg>
      );
    case "family":
      return (
        <svg {...props}>
          <circle cx={8} cy={8} r={3} stroke={color} strokeWidth={1.4} />
          <line x1={8} y1={11} x2={8} y2={20} stroke={color} strokeWidth={1.4} />
          <line x1={5} y1={16} x2={11} y2={16} stroke={color} strokeWidth={1.2} />
          <circle cx={20} cy={9} r={2.2} stroke={color} strokeWidth={1.2} strokeOpacity={0.65} />
          <line x1={20} y1={11.5} x2={20} y2={19} stroke={color} strokeWidth={1.2} strokeOpacity={0.65} />
          <line x1={17.5} y1={16} x2={22.5} y2={16} stroke={color} strokeWidth={1.1} strokeOpacity={0.65} />
          <line x1={12} y1={14} x2={16} y2={13} stroke={color} strokeWidth={1} strokeOpacity={0.5} strokeDasharray="2,1.5" />
        </svg>
      );
    case "wisdom":
      return (
        <svg {...props}>
          <path d="M5 22 Q5 14 14 10 Q23 14 23 22" stroke={color} strokeWidth={1.5} fill="none" />
          <line x1={14} y1={22} x2={14} y2={10} stroke={color} strokeWidth={1} strokeOpacity={0.3} />
          <line x1={5} y1={22} x2={23} y2={22} stroke={color} strokeWidth={1.5} />
          {[-3, 0, 3].map((dx, i) => (
            <line key={i} x1={14 + dx} y1={10} x2={14 + dx - 1} y2={5}
              stroke={color} strokeWidth={1} strokeOpacity={0.5 - i * 0.1} />
          ))}
        </svg>
      );
    default:
      return <svg {...props} />;
  }
}

// ─── main component ───────────────────────────────────────────────────────────
export default function LetterRecursion() {
  const { lang } = useLang();
  const [active, setActive] = useState<number>(2); // default: "room"
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number) => {
    setActive(((idx % 10) + 10) % 10);
  }, []);

  // auto-play
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (autoPlay) {
      intervalRef.current = setInterval(() => {
        setActive((prev) => (prev + 1) % 10);
      }, 3500);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [autoPlay]);

  // keyboard
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setActive((prev) => ((prev - 1) + 10) % 10);
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setActive((prev) => (prev + 1) % 10);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const layer = RECURSION_LAYERS[active];
  const tryThis = TRY_THIS[layer.k];

  return (
    <div className="holo rounded-2xl p-6 md:p-8">
      {/* gold quote bar */}
      <blockquote
        className="border-l-2 pl-4 mb-8 text-sm italic"
        style={{ borderColor: "#d4af55", color: "#f3d77c" }}
      >
        <T v={{ en: "\"There is no wrong way to open this book. Only one wrong attitude — to skim it once and call yourself finished.\"", zh: "\"打开此书没有错的方式。只有一种错的姿态——草草翻过一遍，便称自己读完了。\"" }} />
      </blockquote>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* ladder */}
        <div className="flex-shrink-0">
          <svg
            viewBox="0 0 280 440"
            width={280}
            height={440}
            className="overflow-visible"
            role="list"
            aria-label="Reading depth ladder"
          >
            {RECURSION_LAYERS.map((lyr, i) => {
              const isActive = i === active;
              const y = i * 44;
              const col = lyr.color;
              return (
                <g
                  key={lyr.k}
                  role="listitem"
                  tabIndex={0}
                  aria-selected={isActive}
                  style={{ cursor: "pointer" }}
                  onClick={() => goTo(i)}
                  onKeyDown={(e) => e.key === "Enter" && goTo(i)}
                >
                  {/* band fill */}
                  <rect
                    x={0} y={y} width={280} height={43}
                    fill={col}
                    fillOpacity={isActive ? 0.18 : 0.07}
                  />
                  {/* active outline */}
                  {isActive && (
                    <rect
                      x={0.5} y={y + 0.5} width={279} height={42}
                      fill="none"
                      stroke={col}
                      strokeOpacity={0.7}
                      strokeWidth={1.5}
                    />
                  )}
                  {/* index */}
                  <text
                    x={10} y={y + 27}
                    fontSize={11}
                    fontFamily="'JetBrains Mono', monospace"
                    fill={col}
                    fillOpacity={isActive ? 0.9 : 0.45}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </text>
                  {/* icon */}
                  <foreignObject x={32} y={y + 8} width={28} height={28}>
                    <LayerIcon k={lyr.k} color={col} />
                  </foreignObject>
                  {/* name */}
                  <text
                    x={68} y={y + 27}
                    fontSize={13}
                    fontFamily="'Playfair Display', serif"
                    fill="#f7eed8"
                    fillOpacity={isActive ? 1 : 0.65}
                    fontWeight={isActive ? "700" : "400"}
                  >
                    {lyr.name[lang]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* detail panel */}
        <div className="flex-1 flex flex-col justify-between min-h-[440px]">
          <div>
            {/* name */}
            <h3
              className="font-display text-3xl font-bold mb-2 leading-tight"
              style={{ color: layer.color }}
            >
              <T v={layer.name} />
            </h3>
            {/* scale */}
            <p
              className="text-xs font-mono uppercase tracking-widest mb-4"
              style={{ color: "#a89876" }}
            >
              <T v={layer.scale} />
            </p>
            {/* move */}
            <p className="text-ghost-200 text-sm leading-relaxed mb-5">
              <T v={layer.move} />
            </p>
            {/* try this */}
            <div
              className="rounded-xl border p-4 text-sm"
              style={{
                borderColor: layer.color + "35",
                backgroundColor: layer.color + "0c",
              }}
            >
              <span
                className="text-xs font-mono uppercase tracking-widest block mb-2"
                style={{ color: layer.color }}
              >
                {lang === "zh" ? "试试这个" : "Try this"}
              </span>
              <p className="text-ghost-200 leading-relaxed">
                {tryThis[lang]}
              </p>
            </div>
          </div>

          {/* controls */}
          <div className="mt-6">
            {/* prev / autoplay / next */}
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={() => goTo(active - 1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-mono transition-all hover:opacity-80"
                style={{ borderColor: "rgba(212,175,85,0.3)", color: "#a89876" }}
              >
                ← {lang === "zh" ? "上一级" : "Previous"}
              </button>

              <button
                onClick={() => setAutoPlay((v) => !v)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-mono transition-all"
                style={{
                  borderColor: autoPlay ? "#d4af55" : "rgba(212,175,85,0.3)",
                  color: autoPlay ? "#d4af55" : "#7a6c54",
                  backgroundColor: autoPlay ? "rgba(212,175,85,0.12)" : "transparent",
                }}
              >
                {autoPlay ? "▐▌" : "▶"} {lang === "zh" ? "自动" : "Auto"}
              </button>

              <button
                onClick={() => goTo(active + 1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-mono transition-all hover:opacity-80"
                style={{ borderColor: "rgba(212,175,85,0.3)", color: "#a89876" }}
              >
                {lang === "zh" ? "下一级" : "Next"} →
              </button>
            </div>

            {/* progress dots */}
            <div className="flex items-center gap-1.5 mb-3">
              {RECURSION_LAYERS.map((lyr, i) => (
                <button
                  key={lyr.k}
                  onClick={() => goTo(i)}
                  aria-label={`Level ${i + 1}`}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === active ? 24 : 8,
                    height: 8,
                    backgroundColor: i === active ? "#d4af55" : "rgba(212,175,85,0.25)",
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>

            {/* footnote label */}
            <p className="text-[11px] font-mono" style={{ color: "#7a6c54" }}>
              <T v={{ en: "From a line to a life", zh: "从一句到一生" }} />
            </p>
          </div>
        </div>
      </div>

      {/* closing footnote */}
      <p
        className="mt-8 text-sm italic text-center"
        style={{ color: "rgba(212,175,85,0.6)" }}
      >
        <T v={{ en: "\"Most readers will live in level two. A few will live in level seven. Both are correct.\"", zh: "\"多数读者会住在第二级。少数会住在第七级。两者都对。\"" }} />
      </p>
    </div>
  );
}
