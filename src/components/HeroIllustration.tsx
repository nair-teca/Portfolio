"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./HeroIllustration.module.css";

type Props = {
  t: Dictionary["hero"]["illustration"];
};

// Shared isometric slab: side faces + top face. Every layer reuses these points.
const LEFT_FACE = "150,300 300,386 300,402 150,316";
const RIGHT_FACE = "300,386 450,300 450,316 300,402";
const TOP_FACE = "300,214 450,300 300,386 150,300";

const STROKE = "#C2AFAA";
const STROKE_HOT = "#F0D3D9";

export default function HeroIllustration({ t }: Props) {
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(-1);
  const tiltRef = useRef<SVGGElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Open once on load to show it's interactive, then close again.
  useEffect(() => {
    const a = setTimeout(() => setOpen(true), 700);
    const b = setTimeout(() => {
      if (!stageRef.current?.matches(":hover")) setOpen(false);
    }, 3000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const mx = (e.clientX - r.left) / r.width - 0.5;
    const my = (e.clientY - r.top) / r.height - 0.5;
    if (tiltRef.current) tiltRef.current.style.transform = `translate(${(mx * 16).toFixed(1)}px, ${(my * 10).toFixed(1)}px)`;
  };

  const onLeave = () => {
    setOpen(false);
    setHot(-1);
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  // Vertical offset of each layer: stacked when closed, spread apart when open.
  const layerStyle = (i: number): React.CSSProperties => {
    const y = open ? i * 84 + (i === hot ? 18 : 0) - 60 : i * 30 - 10;
    return {
      transform: `translate(0px, ${-y}px)`,
      transitionDelay: `${open ? i * 70 : (2 - i) * 50}ms`,
    };
  };

  const layerHandlers = (i: number) => ({
    onPointerEnter: () => {
      setHot(i);
      setOpen(true);
    },
    onPointerLeave: () => setHot(-1),
    onClick: () => {
      setOpen(true);
      setHot((h) => (h === i ? -1 : i));
    },
  });

  const edge = (i: number) => (i === hot ? STROKE_HOT : STROKE);
  const labelOpacity = (i: number) => (open ? (hot === -1 || hot === i ? 1 : 0.3) : 0);

  const slab = (i: number) => (
    <>
      <polygon points={LEFT_FACE} fill="#2A0F17" stroke={edge(i)} strokeWidth="1" className={styles.edge} />
      <polygon points={RIGHT_FACE} fill="#200A11" stroke={edge(i)} strokeWidth="1" className={styles.edge} />
      <polygon points={TOP_FACE} fill="url(#hero-top)" stroke={edge(i)} strokeWidth="1" className={styles.edge} />
      <polyline points="150,300 300,386 450,300" fill="none" stroke="#E8C6CD" strokeWidth="0.6" opacity="0.6" />
    </>
  );

  const highlight = (i: number) => (
    <polygon points={TOP_FACE} fill="none" stroke={STROKE_HOT} strokeWidth="1.6" className={styles.fade} opacity={i === hot ? 1 : 0} />
  );

  const label = (i: number) => (
    <g className={styles.fade} opacity={labelOpacity(i)}>
      <line x1="470" y1="308" x2="506" y2="308" style={{ stroke: "var(--ill-label-num, #C9A0A9)" }} strokeWidth="0.6" />
      <text x="514" y="304" style={{ fill: "var(--ill-label-num, #C9A0A9)" }} fontSize="12">
        {`0${i + 1}`}
      </text>
      <text x="536" y="304" style={{ fill: "var(--ill-label, #F2E8E4)" }} fontSize="14" fontWeight="500">
        {t.layers[i].name}
      </text>
      <text x="536" y="322" style={{ fill: "var(--ill-label-muted, #C2AFAA)" }} fontSize="12">
        {t.layers[i].text}
      </text>
    </g>
  );

  return (
    <div
      ref={stageRef}
      className={`${styles.stage} ${open ? styles.open : ""}`}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={onLeave}
      onPointerMove={onMove}
    >
      <svg viewBox="120 40 540 410" role="img" aria-labelledby="hero-ill-title hero-ill-desc" className={styles.svg}>
        <title id="hero-ill-title">{t.title}</title>
        <desc id="hero-ill-desc">{t.description}</desc>
        <defs>
          <linearGradient id="hero-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#62303F" />
            <stop offset="1" stopColor="#3B1822" />
          </linearGradient>
        </defs>

        <g ref={tiltRef} className={styles.tilt}>
          <g className={styles.bob}>
            {/* ground shadow */}
            <polygon points="300,240 470,338 300,436 130,338" style={{ fill: "var(--ill-shadow, #1E080E)" }} opacity="0.55" />
            <polygon points="300,260 436,338 300,416 164,338" style={{ fill: "var(--ill-shadow, #1E080E)" }} opacity="0.35" />

            {/* floating motes */}
            <g fill="#E8C6CD">
              <polygon className={styles.mote} style={{ animationDelay: "0s" }} points="160,250 163,252 160,254 157,252" />
              <polygon className={styles.mote} style={{ animationDelay: "1.5s" }} points="470,240 473,242 470,244 467,242" />
              <polygon className={styles.mote} style={{ animationDelay: "3s" }} points="430,190 433,192 430,194 427,192" />
              <polygon className={styles.mote} style={{ animationDelay: "4.2s" }} points="190,200 193,202 190,204 187,202" />
              <polygon className={styles.mote} style={{ animationDelay: "2.2s" }} points="250,150 252,151.5 250,153 248,151.5" />
            </g>

            {/* construction guides */}
            <g className={styles.fade} opacity={open ? 1 : 0} stroke="#C9A0A9" strokeWidth="0.6" strokeDasharray="2 5" fill="none">
              <line x1="150" y1="40" x2="150" y2="312" />
              <line x1="450" y1="40" x2="450" y2="312" />
              <line x1="300" y1="30" x2="300" y2="398" />
            </g>

            {/* 01 Foundation: floor plan */}
            <g className={styles.layer} style={layerStyle(0)} {...layerHandlers(0)}>
              {slab(0)}
              <g stroke="#E2CDD2" strokeWidth="1.8" strokeLinecap="round" fill="none">
                <polyline points="285,222.6 180,283 180,317 300,386" />
                <polyline points="315,222.6 420,283 420,317 300,386" />
                <line x1="240" y1="265.6" x2="282" y2="289.7" />
                <line x1="303" y1="301.7" x2="360" y2="334.4" />
                <line x1="300" y1="300" x2="258" y2="324" />
              </g>
              <path d="M282 289.7 Q 290 280 303 284" fill="none" stroke="#C9A0A9" strokeWidth="0.7" strokeDasharray="2 2" />
              <g stroke="#C2AFAA" strokeWidth="0.7" fill="none" opacity="0.85">
                <polygon points="330,284 352,297 330,310 308,297" />
                <line x1="330" y1="284" x2="330" y2="310" />
                <polygon points="232,304 246,312 232,320 218,312" />
                <circle cx="378" cy="322" r="5" />
                <circle cx="378" cy="322" r="2" />
              </g>
              {highlight(0)}
              {label(0)}
            </g>

            {/* 02 Structure: process flow */}
            <g className={styles.layer} style={layerStyle(1)} {...layerHandlers(1)}>
              {slab(1)}
              <g stroke="#E8C6CD" strokeWidth="1.2" fill="none">
                <polyline className={styles.flow} points="232,262 300,300" />
                <polyline className={styles.flow} points="300,300 368,262" />
                <polyline className={styles.flow} points="300,300 368,338" />
                <polyline className={styles.flow} points="368,262 410,286" />
              </g>
              <g fill="#3A1620" stroke="#D9C2C7" strokeWidth="1">
                <polygon points="232,253 248,262 232,271 216,262" />
                <polygon points="300,284 328,300 300,316 272,300" />
                <polygon points="368,253 384,262 368,271 352,262" />
                <polygon points="368,329 384,338 368,347 352,338" />
                <polygon points="410,279 422,286 410,293 398,286" />
              </g>
              <polygon points="300,290 318,300 300,310 282,300" fill="#C9A0A9" />
              <polyline points="226,262 230,265 238,258" fill="none" stroke="#E8C6CD" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle r="3" fill="#F6E1E5">
                <animateMotion dur="2.6s" repeatCount="indefinite" path="M232 262 L300 300 L368 262 L410 286" />
              </circle>
              {highlight(1)}
              {label(1)}
            </g>

            {/* 03 Interface: screens + character */}
            <g className={styles.layer} style={layerStyle(2)} {...layerHandlers(2)}>
              {slab(2)}
              <polygon points="205,298 315,235 315,165 205,228" fill="#2E111A" stroke="#D9C2C7" strokeWidth="1" />
              <polygon points="205,298 209,300.3 209,230.3 205,228" fill="#1E080E" />
              <line x1="205" y1="240" x2="315" y2="177" stroke="#C2AFAA" strokeWidth="0.6" />
              <circle cx="213" cy="232" r="2" fill="#C9A0A9" />
              <circle cx="220" cy="228" r="2" fill="#C2AFAA" />
              <circle cx="227" cy="224" r="2" fill="#C2AFAA" />
              <g fill="#C9A0A9">
                <polygon className={styles.bar} points="222,282 232,276 232,258 222,264" />
                <polygon className={styles.bar} points="240,272 250,266 250,236 240,242" />
                <polygon className={styles.bar} points="258,261 268,255 268,240 258,246" opacity="0.6" />
                <polygon className={styles.bar} points="276,251 286,245 286,212 276,218" />
              </g>
              <polyline points="227,262 245,244 263,248 281,220" fill="none" stroke="#F6E1E5" strokeWidth="1" strokeLinejoin="round" />
              <g stroke="#C2AFAA" strokeWidth="0.8">
                <line x1="292" y1="232" x2="308" y2="223" />
                <line x1="292" y1="240" x2="304" y2="233" />
              </g>
              <polygon points="330,322 356,307 356,262 330,277" fill="#2E111A" stroke="#D9C2C7" strokeWidth="1" />
              <g stroke="#C2AFAA" strokeWidth="0.7">
                <line x1="335" y1="287" x2="351" y2="277.8" />
                <line x1="335" y1="295" x2="347" y2="288" />
              </g>
              <polygon points="336,309 350,301 350,306 336,314" fill="#C9A0A9" />

              {/* character */}
              <g>
                <ellipse cx="403" cy="297" rx="20" ry="6.5" fill="#1E080E" opacity="0.65" />
                <path d="M389 292 Q389 288 395 288 L400 289 Q401 293 396 294 Z" fill="#140806" />
                <path d="M404 294 Q404 290 410 290 L415 291 Q416 295 411 296 Z" fill="#140806" />
                <polygon points="391,250 400,250 399,289 392,289" fill="#2E141C" />
                <polygon points="403,250 412,250 413,291 405,291" fill="#22101A" />
                <line x1="399" y1="252" x2="398.5" y2="288" stroke="#4A2632" strokeWidth="0.6" />
                <g className={styles.wave}>
                  <path d="M389 216 L380 205" stroke="#B88E98" strokeWidth="7" strokeLinecap="round" />
                  <path d="M380 205 L374 192" stroke="#C9A0A9" strokeWidth="6.5" strokeLinecap="round" />
                  <path d="M376.5 197 L372 195" stroke="#E8C6CD" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="372.5" cy="188.5" r="3.6" fill="#6B4231" />
                  <path d="M371.5 185.5 L370 180.5" stroke="#6B4231" strokeWidth="2.2" strokeLinecap="round" />
                </g>
                <polygon points="386,212 416,212 419,255 384,255" fill="#C9A0A9" />
                <polygon points="404,212 416,212 419,255 406,255" fill="#B28994" />
                <polygon points="396,212 401.5,212 401.5,236 392,222" fill="#E0BBC3" />
                <polygon points="407,212 401.5,212 401.5,236 411,222" fill="#A57D88" />
                <polygon points="397.5,212 405.5,212 401.5,226" fill="#F6EEEA" />
                <circle cx="401.5" cy="241" r="1.1" fill="#7A2335" />
                <circle cx="401.5" cy="248" r="1.1" fill="#7A2335" />
                <rect x="398" y="203" width="7" height="10" fill="#5E3A2B" />
                <rect x="401.5" y="203" width="3.5" height="10" fill="#4E2F22" />
                <path d="M416 216 L420 231" stroke="#B88E98" strokeWidth="7" strokeLinecap="round" />
                <path d="M420 231 L414 241" stroke="#A57D88" strokeWidth="6.5" strokeLinecap="round" />
                <polygon points="400,236 418,226 422,242 404,252" fill="#1E080E" stroke="#D9C2C7" strokeWidth="0.8" />
                <polygon points="402.5,237.5 416.5,229.7 419.5,241 405.5,248.8" fill="#4C2531" />
                <polygon className={styles.tap} points="405,243 413,238.5 414,241.5 406,246" fill="#F6E1E5" />
                <circle cx="413" cy="243" r="3.4" fill="#6B4231" />
                <circle cx="401.5" cy="187" r="14.5" fill="#1B0E0A" />
                <circle cx="391" cy="181" r="7" fill="#1B0E0A" />
                <circle cx="412" cy="181" r="7" fill="#1B0E0A" />
                <circle cx="401.5" cy="174" r="8" fill="#1B0E0A" />
                <circle cx="388" cy="191" r="5.5" fill="#1B0E0A" />
                <circle cx="415" cy="191" r="5.5" fill="#1B0E0A" />
                <g fill="none" stroke="#3E2418" strokeWidth="0.9" strokeLinecap="round">
                  <path d="M394 172 q2 -2 4 0" />
                  <path d="M405 171 q2 -2 4 0" />
                  <path d="M386 182 q1 -2 3 -1" />
                  <path d="M413 178 q2 -1 3 1" />
                </g>
                <circle cx="402" cy="197" r="8.6" fill="#6B4231" />
                <path d="M405 189.2 A8.6 8.6 0 0 1 405 204.8 A9 9 0 0 0 405 189.2 Z" fill="#563425" />
                <path d="M402 205.6 A8.6 8.6 0 0 0 410.4 199 Q408 205 402 205.6 Z" fill="#563425" />
                <path d="M393.4 194 Q395.5 186.5 402 186.5 Q408.5 186.5 410.6 194 Q406 189.5 402 189.8 Q397.5 190 393.4 194 Z" fill="#1B0E0A" />
                <path d="M397.3 194.6 L400.2 194.1" stroke="#1B0E0A" strokeWidth="0.8" strokeLinecap="round" />
                <path d="M403.8 194.1 L406.7 194.6" stroke="#1B0E0A" strokeWidth="0.8" strokeLinecap="round" />
                <circle cx="398.8" cy="197.4" r="1" fill="#1B0E0A" />
                <circle cx="405.2" cy="197.4" r="1" fill="#1B0E0A" />
                <path d="M399.4 201.4 Q402 203.6 404.6 201.4" fill="none" stroke="#2A1218" strokeWidth="0.9" strokeLinecap="round" />
                <circle cx="393.3" cy="200.8" r="1.6" fill="#E8C6CD" />
                <circle cx="410.7" cy="200.8" r="1.6" fill="#E8C6CD" />
              </g>
              {highlight(2)}
              {label(2)}
            </g>

            {/* the idea */}
            <g className={styles.spark} style={{ transform: `translate(0px, ${open ? -56 : 26}px)` }}>
              <polygon className={styles.halo} points="340,90 380,113 340,136 300,113" fill="#E8C6CD" />
              <polygon className={`${styles.halo} ${styles.haloLate}`} points="340,98 366,113 340,128 314,113" fill="#F6E1E5" />
              <polygon points="340,104 356,113 340,122 324,113" fill="#F6E1E5" />
              <polygon points="340,104 356,113 340,113" fill="#FFFFFF" opacity="0.55" />
              <line x1="340" y1="122" x2="340" y2="146" stroke="#C9A0A9" strokeWidth="0.6" strokeDasharray="2 3" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
