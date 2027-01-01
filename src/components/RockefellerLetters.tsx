"use client";

import { ReactNode, useEffect, useState } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { BOOK, HERO, TICKER, FOREWORD, AFTERWORD, ROOMS, LETTERS, CORE_MAXIMS, Letter, Room } from "./content";

import LetterField from "./LetterField";
import LetterTimeline from "./LetterTimeline";
import AphorismsScroll from "./AphorismsScroll";
import WealthDutyTriad from "./WealthDutyTriad";
import DilemmaCompass from "./DilemmaCompass";
import VirtueRadar from "./VirtueRadar";
import LetterRecursion from "./LetterRecursion";

/* per-room viz slot — where the rooms tonally fit */
const ROOM_VIS: Record<string, ReactNode> = {
  // No per-room viz; section-level viz appears between rooms in the layout below.
};

/* ---------------- Header ---------------- */
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-vital-500/10 bg-void-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-2.5 group">
          <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden>
            <defs>
              <linearGradient id="glyph-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f3d77c" />
                <stop offset="1" stopColor="#a88638" />
              </linearGradient>
              <radialGradient id="glyph-seal" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#dc4664" />
                <stop offset="0.6" stopColor="#c4304a" />
                <stop offset="1" stopColor="#9a1f33" />
              </radialGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="#13100c" />
            <rect x="0.6" y="0.6" width="30.8" height="30.8" rx="7.6" fill="none" stroke="#d4af55" strokeOpacity="0.34" />
            <rect x="5" y="9" width="22" height="15" rx="1.4" fill="#ede0c0" stroke="#a88638" strokeWidth={0.8} />
            <path d="M5 9 L16 18 L27 9" fill="none" stroke="#a88638" strokeWidth={0.8} />
            <circle cx="16" cy="19.5" r={4.2} fill="url(#glyph-seal)" stroke="#7a142b" strokeWidth={0.5} />
            <text x="16" y="21.3" textAnchor="middle" fontFamily="Playfair Display, Cormorant Garamond, serif" fontSize="5.6" fontWeight={700} fill="#f3d77c">R</text>
          </svg>
          <div className="leading-none">
            <div className="display text-base font-semibold tracking-tight text-ghost-50">Letters to a Son</div>
            <div className="label-mono mt-0.5 text-[0.5rem]">38 封</div>
          </div>
        </a>

        <nav className="hidden items-center gap-5 text-[0.82rem] text-ghost-300 lg:flex">
          <a href="#foreword" className="transition hover:text-vital-300"><T v={{ en: "Foreword", zh: "前言" }}/></a>
          {ROOMS.map((r) => (
            <a key={r.id} href={`#${r.id}`} className="transition hover:text-vital-300">
              <T v={{ en: `Room ${r.num}`, zh: r.title.zh.split(" · ")[0] }} />
            </a>
          ))}
          <a href="#compass" className="transition hover:text-vital-300"><T v={{ en: "Compass", zh: "罗盘" }}/></a>
          <a href="#virtues" className="transition hover:text-vital-300"><T v={{ en: "Virtues", zh: "德" }}/></a>
          <a href="#afterword" className="transition hover:text-vital-300"><T v={{ en: "After", zh: "信之后" }}/></a>
        </nav>

        <div className="flex items-center gap-3">
          <LangToggle />
          <button onClick={() => setOpen((o) => !o)} className="lg:hidden rounded-md border border-vital-500/20 px-2 py-1 text-ghost-300" aria-label="menu">☰</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-vital-500/10 bg-void-900/95 px-5 py-3 lg:hidden">
          <div className="grid grid-cols-1 gap-2 text-sm text-ghost-300">
            <a href="#foreword" onClick={() => setOpen(false)} className="py-1 hover:text-vital-300"><span className="mono mr-2 text-vital-500/70">0</span><T v={{ en: "Foreword", zh: "前言" }}/></a>
            {ROOMS.map((r) => (
              <a key={r.id} href={`#${r.id}`} onClick={() => setOpen(false)} className="py-1 hover:text-vital-300">
                <span className="mono mr-2 text-vital-500/70">{r.num}</span><T v={r.title}/>
              </a>
            ))}
            <a href="#afterword" onClick={() => setOpen(false)} className="py-1 hover:text-vital-300"><span className="mono mr-2 text-vital-500/70">∞</span><T v={{ en: "Afterword", zh: "信之后" }}/></a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <LetterField />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-32 md:px-10">
        <div className="rise-in">
          <div className="label-mono mb-5 flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-vital-500 beat" />
            <T v={HERO.kicker} /> · A Psyverse Reading
          </div>
          <h1 className="display max-w-4xl text-4xl leading-[1.04] text-ghost-50 sm:text-5xl md:text-6xl lg:text-7xl">
            <T v={HERO.title} />
            <br />
            <span className="vital-text"><T v={HERO.title2} /></span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ghost-200 md:text-lg">
            <T v={HERO.lede} />
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a href="#foreword" className="rounded-full bg-vital-500/15 px-6 py-3 text-sm font-semibold text-vital-300 ring-1 ring-vital-500/40 transition hover:bg-vital-500/25">
              <T v={HERO.scrollHint} /> ↓
            </a>
            <a href="#compass" className="text-sm text-ghost-300 underline-offset-4 transition hover:text-vital-300 hover:underline">
              <T v={{ en: "Or — start with a question you have", zh: "或：从你手上的一个问题开始" }} />
            </a>
          </div>
          {/* book card */}
          <div className="mt-14 max-w-md holo rounded-xl p-5 text-sm text-ghost-200">
            <div className="label-mono mb-2"><T v={{ en: "About the book", zh: "关于此书" }}/></div>
            <div className="display text-2xl text-vital-300"><T v={BOOK.title}/></div>
            <div className="text-ghost-300 mt-1 text-[0.95rem]"><T v={BOOK.subtitle}/></div>
            <div className="mt-3 text-ghost-300/90 text-sm">
              <T v={BOOK.attributed}/>
              <br/><T v={BOOK.publisher}/>
            </div>
            <div className="mt-4 border-t border-vital-500/20 pt-3 text-[0.78rem] leading-relaxed text-pulse-300/90 italic">
              <T v={BOOK.caveat}/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Ticker ---------------- */
function Ticker() {
  const { lang } = useLang();
  const items = [...TICKER, ...TICKER];
  return (
    <div className="relative overflow-hidden border-y border-vital-500/10 bg-void-900/50 py-3">
      <div className="ticker flex w-max gap-8 whitespace-nowrap">
        {items.map((it, i) => (
          <span key={i} className={`mono text-xs tracking-wide text-ghost-300/80 ${lang === "zh" ? "zh" : ""}`}>
            <span className="text-vital-500/70">§</span> {it[lang]}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Foreword / Afterword (front matter blocks) ---------------- */
function FrontMatter({ block, id, viz }: { block: typeof FOREWORD; id: string; viz?: ReactNode }) {
  return (
    <section id={id} className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-3xl text-vital-500/50">{block.num}</span>
          <div className="h-px flex-1 rule-life opacity-50" />
        </div>
        <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
          <T v={block.title} />
        </h2>
        <h3 className="mt-2 text-base text-clinical-400 md:text-lg italic">
          <T v={block.sub} />
        </h3>
        <p className="dropcap mt-7 text-base leading-relaxed text-ghost-200 md:text-lg max-w-3xl">
          <T v={block.body} />
        </p>
        {viz && <div className="mt-12">{viz}</div>}
      </div>
    </section>
  );
}

/* ---------------- A Single Letter card ---------------- */
function LetterCard({ l, accent }: { l: Letter; accent: string }) {
  return (
    <article id={l.id} className="relative scroll-mt-20 px-6 py-12 md:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="display text-xl" style={{ color: `${accent}cc` }}>{String(l.num).padStart(2, "0")}</span>
          <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${accent}55, transparent)` }} />
          <span className="mono text-xs text-ghost-500">{l.date}</span>
        </div>
        <h3 className="display text-2xl text-ghost-50 md:text-4xl">
          <T v={l.title} />
        </h3>

        {/* the four maxims — a small numbered list in italic gold */}
        <div className="mt-6 max-w-3xl">
          <div className="label-mono mb-3"><T v={{ en: "Maxims",  zh: "经典格言" }}/></div>
          <ol className="space-y-2">
            {l.maxims.map((m, i) => (
              <li key={i} className="flex gap-3 text-[0.92rem] text-vital-300/95 italic md:text-[1rem]">
                <span className="mono not-italic text-vital-500/70 shrink-0">{i + 1}.</span>
                <span><T v={m}/></span>
              </li>
            ))}
          </ol>
        </div>

        {/* the summary */}
        <p className="mt-7 max-w-3xl text-[0.96rem] leading-relaxed text-ghost-200 md:text-[1.05rem]">
          <T v={l.summary} />
        </p>

        {/* takeaway pull-quote */}
        <div className="mt-6 max-w-2xl border-l-2 pl-4 italic" style={{ borderColor: accent }}>
          <p className="text-sm font-medium" style={{ color: accent }}><T v={l.takeaway} /></p>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Room block ---------------- */
function RoomBlock({ r }: { r: Room }) {
  const letters = LETTERS.filter((l) => l.roomId === r.id);
  return (
    <section id={r.id} className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-3xl" style={{ color: `${r.accent}cc` }}>· {r.num} ·</span>
          <div className="h-px flex-1 rule-life opacity-50" />
        </div>
        <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
          <T v={r.title} />
        </h2>
        <h3 className="mt-2 text-base md:text-lg" style={{ color: r.accent }}>
          <T v={r.sub} />
        </h3>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-ghost-200 md:text-lg">
          <T v={r.intro} />
        </p>
      </div>

      <div className="mt-6 divide-y divide-vital-500/5">
        {letters.map((l) => (
          <LetterCard key={l.id} l={l} accent={r.accent} />
        ))}
      </div>

      {ROOM_VIS[r.id] && (
        <div className="mx-auto mt-16 max-w-6xl">
          {ROOM_VIS[r.id]}
        </div>
      )}
    </section>
  );
}

/* ---------------- Core Maxims grid (small section) ---------------- */
function CoreMaximsGrid() {
  const { lang } = useLang();
  return (
    <section id="maxims" className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-2xl text-vital-500/50">§</span>
          <div className="h-px flex-1 rule-life opacity-50" />
        </div>
        <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
          <T v={{ en: "Ten Maxims to Carry into the Morning", zh: "十句可以带进早晨的格言" }} />
        </h2>
        <h3 className="mt-2 text-base text-clinical-400 md:text-lg italic">
          <T v={{ en: "One line per ten letters; the load-bearing ones.", zh: "每十封信一句；承重的那几句。" }} />
        </h3>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {CORE_MAXIMS.map((m, i) => (
            <figure key={i} className="holo rounded-xl p-5">
              <blockquote className={`display text-lg leading-snug text-ghost-50 md:text-xl ${lang === "zh" ? "zh" : ""}`}>
                &ldquo;{lang === "zh" ? m.zh : m.en}&rdquo;
              </blockquote>
              <figcaption className="label-mono mt-3 text-vital-500/70"><T v={m.from}/></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Root ---------------- */
function Engine() {
  const { lang } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  return (
    <main className="relative min-h-screen grid-bg">
      <Header />
      <Hero />
      <Ticker />

      {/* foreword + timeline viz */}
      <FrontMatter block={FOREWORD} id="foreword" viz={<LetterTimeline />} />

      {/* five thematic rooms with all 38 letters interleaved */}
      {ROOMS.slice(0, 2).map((r) => <RoomBlock key={r.id} r={r} />)}

      {/* aphorisms scroll appears between Stratagem and Cultivation */}
      <section className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <AphorismsScroll />
        </div>
      </section>

      {ROOMS.slice(2, 3).map((r) => <RoomBlock key={r.id} r={r} />)}

      {/* wealth-duty triad appears just before the Wealth room */}
      <section className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <WealthDutyTriad />
        </div>
      </section>

      {ROOMS.slice(3, 4).map((r) => <RoomBlock key={r.id} r={r} />)}

      {/* dilemma compass appears between Wealth and Standing in the World */}
      <section id="compass" className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <DilemmaCompass />
        </div>
      </section>

      {ROOMS.slice(4, 5).map((r) => <RoomBlock key={r.id} r={r} />)}

      {/* core maxims grid */}
      <CoreMaximsGrid />

      {/* virtue radar */}
      <section id="virtues" className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-baseline gap-4">
            <span className="display text-2xl text-vital-500/50">∑</span>
            <div className="h-px flex-1 rule-life opacity-50" />
          </div>
          <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
            <T v={{ en: "The Virtue Radar", zh: "八德之轮" }} />
          </h2>
          <h3 className="mt-2 text-base text-clinical-400 md:text-lg italic">
            <T v={{ en: "Eight virtues the book is, in the end, training.", zh: "本书最终训练的，是八种德。" }} />
          </h3>
          <div className="mt-12">
            <VirtueRadar />
          </div>
        </div>
      </section>

      {/* recursive reading levels — capstone */}
      <section id="recursion" className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-baseline gap-4">
            <span className="display text-2xl text-vital-500/50">∞</span>
            <div className="h-px flex-1 rule-life opacity-50" />
          </div>
          <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Ten Ways to Read This Book", zh: "读此书的十种方式" }} />
          </h2>
          <h3 className="mt-2 text-base text-clinical-400 md:text-lg italic">
            <T v={{ en: "From a single line on a Monday morning to a book you hand to your own son.", zh: "从周一早晨的一句话，到你递给自己儿子的一本书。" }} />
          </h3>
          <div className="mt-12">
            <LetterRecursion />
          </div>
        </div>
      </section>

      {/* afterword */}
      <FrontMatter block={AFTERWORD} id="afterword" />

      <section className="relative border-t border-vital-500/10 px-6 py-28 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="label-mono mb-6"><T v={{ en: "About this reading", zh: "关于这份读本" }} /></div>
          <p className="display text-2xl leading-snug text-ghost-50 md:text-3xl">
            <T v={{ en: "An interpretive companion, not the book — and not, in the historical sense, Rockefeller.", zh: "一份诠释性陪读，不能替代原书——也不是史学意义上的洛克菲勒本人。" }} />
          </p>
          <p className="mt-6 text-base text-ghost-300">
            <T v={{ en: "Each English summary is the reader's responsibility; the Chinese 'maxims' are translated from the published edition.", zh: "英文撮要由读者负责；中文「经典格言」译自已出版的中文版。" }} />
          </p>
          <div className="mx-auto mt-12 h-px w-40 rule-life" />
          <p className="mt-10 text-sm text-ghost-500">
            <T v={{ en: "Part of the", zh: "属于" }} />{" "}
            <a href="https://psyverse.fun" className="text-vital-400 underline-offset-4 hover:underline">Psyverse</a>{" "}
            <T v={{ en: "portfolio. If the doctrine reaches you, the book is worth carrying.", zh: "作品集。若这套教义触到了你，原书值得长读。" }} />
          </p>
        </div>
      </section>

      <section className="relative border-t border-vital-500/10 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-5xl rounded-xl border border-vital-500/25 bg-ink-950/80 p-6 md:p-8">
          <div className="label-mono text-vital-400 mb-2">
            <T v={{ en: "SOVEREIGN INFRASTRUCTURE · 0% PLATFORM FEE", zh: "主权基础设施 · 零中介抽成" }} />
          </div>
          <h3 className="display text-2xl text-ghost-50 md:text-3xl">
            <T v={{ en: "Stop Losing $400+/mo on 12% Platform Fees", zh: "别再让 12% 平台抽成每月吞掉 $400+ 现金流" }} />
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ghost-300">
            <T v={{
              en: "Renting fragmented SaaS & AI APIs drains $2,632 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 130 live tools, step 1 is bundling all 128 self-hosted Node/CLI kits ($59 vs $2,632 — save $2,573) plus the 180k-word Reality Sovereignty Digital OS ($29) with 0%-fee 5-chain USDC/USDT, PayPal & WeChat/Alipay checkout.",
              zh: "散买各类 SaaS 与 AI API 每月烧掉 $2,632 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 130 款在线工具后，第 1 步是直接把 128 套自托管 Node/CLI 源码包（$59 对比单买 $2,632 立省 $2,573）与 18 万字《现实主权》数字 OS（¥99 / $29）打包交付，支持 5 链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发。",
            }} />
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <a href="https://psyverse.fun/pay?src=rockefeller-letters&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-vital-500/25 bg-ink-900/60 p-5 hover:border-vital-400 transition">
              <div className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-vital-400">
                <T v={{ en: "FLAGSHIP TREATISE · $29 / $49 · ¥99 / ¥199", zh: "旗舰著作 · ¥99 / ¥199 · $29 / $49" }} />
              </div>
              <div className="display mt-1 text-lg text-ghost-50">
                <T v={{ en: "Reality Sovereignty Digital Edition (?sku=master) →", zh: "《现实主权》五卷本数字自贩机 (?sku=master) →" }} />
              </div>
              <p className="mt-1 text-xs text-ghost-300">
                <T v={{ en: "94-page vector PDF + offline Web-Book + Obsidian bi-directional vault.", zh: "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库。" }} />
              </p>
            </a>
            <a href="https://psyverse.fun/pay?src=rockefeller-letters&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-vital-500/25 bg-ink-900/60 p-5 hover:border-vital-400 transition">
              <div className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-vital-400">
                <T v={{ en: "PRODUCTION BUNDLE · $59 VS $2,632 (SAVE $2,573)", zh: "生产源码合辑 · $59 对比 $2,632（立省 $2,573）" }} />
              </div>
              <div className="display mt-1 text-lg text-ghost-50">
                <T v={{ en: "Sovereign AI Hub (130 Tools · 128 Kits) →", zh: "Sovereign AI Hub（130 工具 · 128 源码包）→" }} />
              </div>
              <p className="mt-1 text-xs text-ghost-300">
                <T v={{ en: "130 live Base USDC x402 APIs & MCP endpoints plus 128 self-hosted kits.", zh: "130 款在线 Base USDC x402 API & MCP 端点 + 128 套自托管源码包。" }} />
              </p>
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-6 font-mono text-xs text-ghost-400">
            <a href="https://sovereign-ai.psyverse.fun/?src=rockefeller-letters&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:text-vital-300">
              <T v={{ en: "$9 Top-5 Starter Pack ↗", zh: "$9 核心 5 件套体验包 ↗" }} />
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=rockefeller-letters" target="_blank" rel="noopener noreferrer" className="hover:text-vital-300">
              <T v={{ en: "Sovereign AI Hub ↗", zh: "Sovereign AI Hub 工具总站 ↗" }} />
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=rockefeller-letters" target="_blank" rel="noopener noreferrer" className="hover:text-vital-300">
              <T v={{ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" }} />
            </a>
            <a href="https://psyverse.fun/payment?src=rockefeller-letters" target="_blank" rel="noopener noreferrer" className="hover:text-vital-300">
              <T v={{ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" }} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function RockefellerLetters() {
  return (
    <LangProvider>
      <Engine />
    </LangProvider>
  );
}
