"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const positions = [
  { top: 4, motif: "trail" }, { top: 10, motif: "hearts" },
  { top: 19, motif: "swirl" }, { top: 25, motif: "ribbon" },
  { top: 34, motif: "hearts" }, { top: 40, motif: "trail" },
  { top: 49, motif: "swirl" }, { top: 55, motif: "hearts" },
  { top: 64, motif: "ribbon" }, { top: 70, motif: "trail" },
  { top: 79, motif: "swirl" }, { top: 85, motif: "ribbon" },
  { top: 93, motif: "hearts" }, { top: 97, motif: "trail" },
] as const;

function Heart({ x, y, size = 1, turn = 0, tone = "rose" }: {
  x: number;
  y: number;
  size?: number;
  turn?: number;
  tone?: "rose" | "wine" | "blush";
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} className={`love-art__heart love-art__heart--${tone}`}>
      <path d="M0 14C-2 12-14 3-14-5c0-9 11-12 14-2 3-10 14-7 14 2 0 8-12 17-14 19Z" />
      <path className="love-art__heart-glint" d="M-8-7c1-3 4-4 7-3" />
    </g>
  );
}

function TrailMotif() {
  return (
    <svg viewBox="0 0 180 420" fill="none" focusable="false" aria-hidden="true">
      <g className="love-art__lines">
        <path d="M-8 397c43-34 75-59 70-102-4-34-41-48-40-79 1-26 30-42 56-34 24 7 28 31 12 41-13 8-27-2-25-14" />
        <path d="M42 380c56-11 84-41 79-74-4-28-39-36-38-63 1-20 23-33 47-28 25 5 35 25 21 38-9 9-24 5-27-5" />
        <path d="M83 183c9-30 30-50 52-55 19-4 31 8 26 19-4 9-17 10-22 2" />
      </g>
      <Heart x={28} y={216} size={0.66} turn={-12} />
      <Heart x={123} y={298} size={0.58} turn={14} tone="wine" />
      <Heart x={140} y={110} size={0.48} turn={-8} tone="blush" />
      <g className="love-art__sparkles">
        <path d="M38 115c0 8-4 12-11 12 7 0 11 4 11 12 0-8 4-12 11-12-7 0-11-4-11-12Z" />
        <path d="M151 354c0 6-3 9-8 9 5 0 8 3 8 9 0-6 3-9 8-9-5 0-8-3-8-9Z" />
        <circle cx="23" cy="324" r="2.5" />
        <circle cx="79" cy="82" r="2" />
      </g>
    </svg>
  );
}

function HeartsMotif() {
  return (
    <svg viewBox="0 0 180 420" fill="none" focusable="false" aria-hidden="true">
      <g className="love-art__lines">
        <path d="M8 368c32-21 56-51 54-81-2-24-25-38-23-61 2-17 17-27 33-27" />
        <path d="M55 350c35-28 57-58 52-85-4-22-25-35-23-54 2-14 13-22 28-23" />
        <path d="M95 143c15-23 34-39 52-42 16-3 25 8 20 17-4 7-13 7-17 1" />
        <path d="M31 118c-9-14-8-30 1-41" />
      </g>
      <Heart x={39} y={164} size={0.72} turn={-18} tone="wine" />
      <Heart x={111} y={242} size={0.65} turn={13} />
      <Heart x={45} y={319} size={0.48} turn={-9} tone="blush" />
      <Heart x={159} y={83} size={0.43} turn={12} />
      <g className="love-art__sparkles">
        <path d="M127 324c0 9-4 13-12 13 8 0 12 4 12 13 0-9 4-13 12-13-8 0-12-4-12-13Z" />
        <path d="M27 258c0 5-2 7-7 7 5 0 7 2 7 7 0-5 2-7 7-7-5 0-7-2-7-7Z" />
        <circle cx="146" cy="174" r="2.5" />
        <circle cx="88" cy="90" r="2" />
      </g>
    </svg>
  );
}

function RibbonMotif() {
  return (
    <svg viewBox="0 0 180 250" fill="none" focusable="false" aria-hidden="true">
      <g className="love-art__lines">
        <path d="M14 205c31-10 50-30 64-61 12-27 28-49 61-62" />
        <path d="M76 145c-21-9-33-24-24-35 8-10 24-1 29 18 2 6 1 11-5 17Zm0 0c7-21 24-38 36-28 12 9-2 24-36 28Z" />
        <path d="M76 145c-7 16-10 31-5 46m6-45c12 13 25 22 42 23" />
        <path d="M29 218c34-6 56-24 69-49" />
      </g>
      <Heart x={132} y={78} size={0.62} turn={14} tone="wine" />
      <Heart x={31} y={70} size={0.42} turn={-12} tone="blush" />
      <g className="love-art__sparkles">
        <path d="M139 26c0 8-4 12-10 12 6 0 10 4 10 12 0-8 4-12 10-12-6 0-10-4-10-12Z" />
        <circle cx="115" cy="192" r="2.5" />
        <circle cx="56" cy="52" r="2" />
      </g>
    </svg>
  );
}

function SwirlMotif() {
  return (
    <svg viewBox="0 0 180 420" fill="none" focusable="false" aria-hidden="true">
      <g className="love-art__lines">
        <path d="M-12 390c65-12 106-45 109-87 2-31-30-45-32-71-2-28 34-47 67-36 25 9 28 31 12 39-12 6-24-4-20-15" />
        <path d="M-7 404c74-18 126-50 127-102 1-29-28-49-32-72-4-21 14-37 34-39" />
        <path d="M17 117c20-17 48-15 63-2 11 10 9 24-2 28-9 3-17-4-14-12" />
        <path d="M104 72c14-13 34-16 50-8" />
      </g>
      <Heart x={112} y={239} size={0.76} turn={12} />
      <Heart x={35} y={180} size={0.47} turn={-16} tone="blush" />
      <Heart x={139} y={95} size={0.5} turn={-10} tone="wine" />
      <g className="love-art__sparkles">
        <path d="M135 54c0 8-4 12-11 12 7 0 11 4 11 12 0-8 4-12 11-12-7 0-11-4-11-12Z" />
        <path d="M62 294c0 6-3 9-8 9 5 0 8 3 8 9 0-6 3-9 8-9-5 0-8-3-8-9Z" />
        <circle cx="146" cy="344" r="2.5" />
        <circle cx="24" cy="245" r="2" />
      </g>
    </svg>
  );
}

function Ornament({ motif }: { motif: typeof positions[number]["motif"] }) {
  switch (motif) {
    case "trail": return <TrailMotif />;
    case "hearts": return <HeartsMotif />;
    case "ribbon": return <RibbonMotif />;
    case "swirl": return <SwirlMotif />;
  }
}

function useLoveMotion(rootRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (!rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ornaments = rootRef.current?.querySelectorAll<HTMLElement>(".love-decorations__ornament") ?? [];
      ornaments.forEach((ornament, index) => {
        gsap.fromTo(ornament, { y: index % 2 ? 34 : 42, rotation: index % 2 ? -5 : 5, autoAlpha: 0.35 }, {
          y: index % 2 ? -38 : -30,
          rotation: index % 2 ? 5 : -5,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ornament,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    });

    return () => media.revert();
  }, [rootRef]);
}

export default function LoveDecorations() {
  const rootRef = useRef<HTMLDivElement>(null);
  useLoveMotion(rootRef);

  return (
    <div ref={rootRef} className="love-decorations" aria-hidden="true">
      {positions.map(({ top, motif }, index) => (
        <div
          key={top}
          className={`love-decorations__ornament love-decorations__ornament--${index % 2 ? "right" : "left"}`}
          style={{ top: `${top}%` }}
        >
          <Ornament motif={motif} />
        </div>
      ))}
    </div>
  );
}

export function InvitationLoveArt() {
  const rootRef = useRef<HTMLDivElement>(null);
  useLoveMotion(rootRef);

  return (
    <div ref={rootRef} className="invitation-love-art" aria-hidden="true">
      {["top-left", "top-right", "bottom-left", "bottom-right"].map((placement, index) => (
        <div
          key={placement}
          className={`love-decorations__ornament invitation-love-art__ornament invitation-love-art__ornament--${placement}${index % 2 ? " love-decorations__ornament--right" : ""}`}
        >
          <Ornament motif={index === 0 || index === 3 ? "swirl" : "hearts"} />
        </div>
      ))}
    </div>
  );
}
