"use client";

import { useEffect, useRef } from "react";

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VOID = "#0a0808";
const GOLD_PRI = "#d4af55";
const GOLD_LIT = "#f3d77c";
const OXBLOOD = "#c4304a";
const EMERALD = "#2eb88c";
const SEPIA_BLUE = "#8aa5bf";
const PLUM = "#8a5bb3";
const GHOST = "#ede0c0";
const WORD_COLORS = [GOLD_PRI, OXBLOOD, EMERALD, SEPIA_BLUE, PLUM];
const WORDS = ["Diligence","勤奋","Patience","忍耐","Courage","胆识","Honor","信","Profit","利","Letter","书"];

interface Envelope { x:number; y:number; w:number; h:number; speed:number; opacity:number; fadeDir:number; tilt:number; sealAlpha:number; sealTime:number; sealed:boolean; sparks:Spark[]; }
interface Spark    { x:number; y:number; vx:number; vy:number; life:number; maxLife:number; }
interface Stroke   { x:number; y:number; vx:number; len:number; alpha:number; phase:number; }
interface Word     { text:string; x:number; y:number; speed:number; phase:number; color:string; size:number; }
interface Candle   { cx:number; cy:number; r:number; phase:number; speed:number; }

export default function LetterField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const ctx2d = canvasEl.getContext("2d");
    if (!ctx2d) return;
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = ctx2d;

    const rng = mulberry32(0xdeadbeef);
    let W = 0, H = 0, raf = 0, lastTime = 0;
    const envelopes: Envelope[] = [], strokes: Stroke[] = [], words: Word[] = [], candles: Candle[] = [];
    let nextSealAt = 0;

    function initEnvelope(env: Envelope) {
      env.w = 30 + rng() * 22; env.h = env.w * 0.68;
      env.x = rng() * W; env.y = H + rng() * 200;
      env.speed = 0.01 + rng() * 0.022; env.opacity = 0; env.fadeDir = 1;
      env.tilt = (rng() - 0.5) * 0.18;
      env.sealAlpha = 0; env.sealTime = 0; env.sealed = false; env.sparks = [];
    }

    function buildScene() {
      envelopes.length = strokes.length = words.length = candles.length = 0;
      for (let i = 0; i < 22; i++) {
        const env = {} as Envelope; initEnvelope(env); env.y = rng() * H; envelopes.push(env);
      }
      for (let i = 0; i < 8; i++) strokes.push({ x:rng()*W, y:rng()*H, vx:(rng()-0.5)*0.008, len:30+rng()*50, alpha:0.04+rng()*0.07, phase:rng()*Math.PI*2 });
      for (let i = 0; i < 12; i++) words.push({ text:WORDS[i%WORDS.length], x:rng()*W, y:rng()*H, speed:0.005+rng()*0.012, phase:rng()*Math.PI*2, color:WORD_COLORS[i%WORD_COLORS.length], size:10+rng()*8 });
      for (const [cx,cy] of [[0,0],[1,0],[0,1],[1,1]]) candles.push({ cx, cy, r:0.38+rng()*0.12, phase:rng()*Math.PI*2, speed:0.0004+rng()*0.0003 });
    }

    const dpr = window.devicePixelRatio || 1;
    function resize() {
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    function drawEnvelope(e: Envelope) {
      ctx.save();
      ctx.translate(e.x, e.y); ctx.rotate(e.tilt); ctx.globalAlpha = e.opacity;
      const hw = e.w / 2, hh = e.h / 2;
      // parchment body
      ctx.fillStyle = GHOST; ctx.strokeStyle = GOLD_PRI; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.rect(-hw, -hh, e.w, e.h); ctx.fill(); ctx.stroke();
      // inner gold rule
      ctx.strokeStyle = GOLD_LIT; ctx.lineWidth = 0.4; ctx.globalAlpha = e.opacity * 0.5;
      ctx.beginPath(); ctx.rect(-hw+2, -hh+2, e.w-4, e.h-4); ctx.stroke();
      // envelope flap
      ctx.globalAlpha = e.opacity * 0.85; ctx.fillStyle = "#e8d5a8"; ctx.strokeStyle = GOLD_PRI; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(-hw,-hh); ctx.lineTo(0,-hh+e.h*0.38); ctx.lineTo(hw,-hh); ctx.closePath(); ctx.fill(); ctx.stroke();
      // wax seal + glow
      if (e.sealAlpha > 0) {
        const sr = e.w * 0.13;
        ctx.globalAlpha = e.opacity * e.sealAlpha;
        const g = ctx.createRadialGradient(0,0,0,0,0,sr*2.8);
        g.addColorStop(0, OXBLOOD+"cc"); g.addColorStop(1, OXBLOOD+"00");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0,0,sr*2.8,0,Math.PI*2); ctx.fill();
        ctx.fillStyle = OXBLOOD; ctx.beginPath(); ctx.arc(0,0,sr,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle = "#e07a8a"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.arc(0,0,sr*0.6,0,Math.PI*2); ctx.stroke();
      }
      ctx.restore();
      // sparks in world-space
      for (const s of e.sparks) {
        const a = (s.life / s.maxLife) * e.opacity;
        if (a <= 0) continue;
        ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = GOLD_LIT;
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.2, 0, Math.PI*2); ctx.fill(); ctx.restore();
      }
    }

    function drawStroke(s: Stroke, t: number) {
      ctx.save();
      ctx.globalAlpha = s.alpha * (0.6 + 0.4*Math.sin(s.phase + t*0.0003));
      ctx.strokeStyle = GHOST; ctx.lineWidth = 1.2; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.bezierCurveTo(s.x+s.len*0.25, s.y-s.len*0.3, s.x+s.len*0.75, s.y+s.len*0.3, s.x+s.len, s.y);
      ctx.stroke(); ctx.restore();
    }

    function drawWord(w: Word, t: number) {
      ctx.save();
      ctx.globalAlpha = 0.06 + 0.09*(0.5+0.5*Math.sin(w.phase+t*0.0006));
      ctx.fillStyle = w.color; ctx.font = `${w.size}px Georgia,serif`;
      ctx.fillText(w.text, w.x, w.y); ctx.restore();
    }

    function drawCandles(t: number) {
      for (const c of candles) {
        const i = 0.12 + 0.04*Math.sin(c.phase + t*c.speed*1000);
        const r = Math.min(W,H)*c.r, rx = c.cx*W, ry = c.cy*H;
        const g = ctx.createRadialGradient(rx,ry,0,rx,ry,r);
        g.addColorStop(0, `rgba(212,175,85,${i.toFixed(3)})`); g.addColorStop(1,"rgba(212,175,85,0)");
        ctx.save(); ctx.fillStyle = g; ctx.fillRect(0,0,W,H); ctx.restore();
      }
    }

    function drawVignette() {
      const g1 = ctx.createRadialGradient(W*0.28,H*0.5,0,W*0.28,H*0.5,W*0.72);
      g1.addColorStop(0,"rgba(10,8,8,0.38)"); g1.addColorStop(1,"rgba(10,8,8,0)");
      ctx.save(); ctx.fillStyle = g1; ctx.fillRect(0,0,W,H); ctx.restore();
      const g2 = ctx.createRadialGradient(W/2,H/2,H*0.3,W/2,H/2,Math.max(W,H)*0.78);
      g2.addColorStop(0,"rgba(10,8,8,0)"); g2.addColorStop(1,"rgba(10,8,8,0.55)");
      ctx.save(); ctx.fillStyle = g2; ctx.fillRect(0,0,W,H); ctx.restore();
    }

    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(now - lastTime, 40);
      lastTime = now;

      ctx.fillStyle = VOID; ctx.fillRect(0,0,W,H);
      drawCandles(now);

      for (const s of strokes) {
        s.x += s.vx*dt;
        if (s.x > W+s.len) s.x = -s.len; else if (s.x < -s.len) s.x = W+s.len;
        drawStroke(s, now);
      }
      for (const w of words) {
        w.y -= w.speed*dt;
        if (w.y < -20) { w.y = H+20; w.x = rng()*W; }
        drawWord(w, now);
      }

      // seal trigger
      if (now > nextSealAt) {
        if (envelopes.filter(e => e.sealed && e.sealAlpha > 0).length < 3) {
          const cands = envelopes.filter(e => e.opacity > 0.4 && !e.sealed);
          if (cands.length > 0) {
            const pick = cands[Math.floor(rng()*cands.length)];
            pick.sealed = true; pick.sealTime = now; pick.sealAlpha = 1;
            for (let k = 0; k < 6+Math.floor(rng()*5); k++) {
              const a = rng()*Math.PI*2, sp = 0.04+rng()*0.06;
              pick.sparks.push({ x:pick.x, y:pick.y, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp-0.02, life:1, maxLife:1 });
            }
          }
        }
        nextSealAt = now + 2800 + rng()*1200;
      }

      for (const e of envelopes) {
        e.y -= e.speed*dt;
        if (e.y > H*0.75) e.opacity = Math.min(1, e.opacity+dt*0.001);
        else if (e.y < H*0.18) e.opacity = Math.max(0, e.opacity-dt*0.0008);
        if (e.y < -80 && e.opacity <= 0.01) initEnvelope(e);
        if (e.sealed) {
          e.sealAlpha = Math.max(0, 1-(now-e.sealTime)/1200);
          if (e.sealAlpha <= 0) e.sealed = false;
        }
        e.sparks = e.sparks.filter(s => s.life > 0);
        for (const s of e.sparks) { s.x+=s.vx*dt; s.y+=s.vy*dt; s.life-=dt*0.002; }
        drawEnvelope(e);
      }

      drawVignette();
    }

    raf = requestAnimationFrame((now) => { lastTime = now; nextSealAt = now+2000; tick(now); });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 w-full h-full" aria-hidden="true" />;
}
