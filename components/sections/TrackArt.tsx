/**
 * Illustrations for the four hackathon tracks, built from the same line style
 * as the kit drawings (glove, robocar) so the page reads as one system.
 */
import type { ReactNode } from "react";
import { kitArt, type KitArtName } from "@/components/sections/KitArt";

const INK = "#25282A";
const MINT = "#6CD4B1";
const DEEP = "#2A7D62";
const SAND = "#D9CBB8";
const METAL = "#C3C8CC";

/** Place a kit drawing (160 by 120) inside the 320 by 200 track canvas. */
function Part({ name, x, y, w, rotate = 0 }: { name: KitArtName; x: number; y: number; w: number; rotate?: number }) {
  const h = (w * 120) / 160;
  return (
    <g transform={rotate ? `rotate(${rotate} ${x + w / 2} ${y + h / 2})` : undefined}>
      <svg x={x} y={y} width={w} height={h} viewBox="0 0 160 120" overflow="visible">
        {kitArt[name]}
      </svg>
    </g>
  );
}

const dash = { fill: "none", stroke: DEEP, strokeWidth: 3, strokeLinecap: "round" as const, strokeDasharray: "2 8" };

export type TrackArtName = "gesture" | "voice" | "learning" | "assistive";

const art: Record<TrackArtName, ReactNode> = {
  gesture: (
    <>
      <Part name="glove" x={10} y={34} w={130} rotate={-16} />
      <path d="M138 72c22-26 52-30 74-12" {...dash} />
      <path d="M206 50l8 11-13 3" fill="none" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Part name="car" x={170} y={78} w={140} />
      <path d="M182 176h112" stroke={INK} strokeOpacity="0.12" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  voice: (
    <>
      {[
        { x: 22, y: 30, t: "GO" },
        { x: 92, y: 18, t: "LEFT" },
        { x: 52, y: 78, t: "STOP" },
      ].map((b) => (
        <g key={b.t}>
          <rect x={b.x} y={b.y} width={b.t.length * 15 + 26} height="36" rx="18" fill={b.t === "GO" ? MINT : "#fff"} stroke={INK} strokeWidth="2.5" />
          <text x={b.x + 13} y={b.y + 24} className="display" fontSize="19" letterSpacing="1" fill={INK}>
            {b.t}
          </text>
        </g>
      ))}
      <g transform="translate(40 128)">
        {[10, 22, 16, 30, 12, 26, 18, 8, 20, 14].map((h, i) => (
          <rect key={i} x={i * 9} y={20 - h / 2} width="5" height={h} rx="2.5" fill={DEEP} />
        ))}
      </g>
      <path d="M150 140c14 0 22-8 30-8" {...dash} />
      <Part name="car" x={170} y={80} w={140} />
    </>
  ),
  learning: (
    <>
      <Part name="glove" x={8} y={46} w={118} />
      <circle cx="160" cy="68" r="26" {...dash} />
      <path d="M140 136l18-14 18 14 18-14" {...dash} />
      <g stroke={INK} strokeOpacity="0.35" strokeWidth="1.8">
        {[48, 100, 152].map((y1) => [72, 128].map((y2) => <line key={`${y1}-${y2}`} x1="238" y1={y1} x2="290" y2={y2} />))}
      </g>
      {[48, 100, 152].map((y) => (
        <circle key={y} cx="238" cy={y} r="11" fill="#fff" stroke={INK} strokeWidth="2.5" />
      ))}
      {[72, 128].map((y, i) => (
        <circle key={y} cx="290" cy={y} r="12" fill={i === 0 ? MINT : SAND} stroke={INK} strokeWidth="2.5" />
      ))}
      <path d="M194 100h24" stroke={DEEP} strokeWidth="3" strokeLinecap="round" />
      <path d="M212 93l8 7-8 7" fill="none" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  assistive: (
    <>
      <Part name="glove" x={14} y={26} w={96} rotate={-8} />
      <Part name="wifi" x={96} y={30} w={70} />
      <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M206 46v62h52l14 32" />
        <path d="M206 78h46" />
        <path d="M188 108h18" />
      </g>
      <rect x="200" y="96" width="62" height="12" rx="4" fill={MINT} stroke={INK} strokeWidth="2.5" />
      <rect x="196" y="40" width="14" height="44" rx="5" fill={SAND} stroke={INK} strokeWidth="2.5" />
      <circle cx="226" cy="146" r="30" fill="none" stroke={INK} strokeWidth="6" />
      <circle cx="226" cy="146" r="6" fill={METAL} stroke={INK} strokeWidth="2.5" />
      <circle cx="282" cy="166" r="10" fill={METAL} stroke={INK} strokeWidth="2.5" />
      <path d="M142 168h40" {...dash} />
    </>
  ),
};

export function TrackArt({ name, label, className = "" }: { name: TrackArtName; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={label} className={className}>
      {art[name]}
    </svg>
  );
}
