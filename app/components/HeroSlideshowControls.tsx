"use client";

import { useState } from "react";

export default function HeroSlideshowControls() {
  const [paused, setPaused] = useState(false);

  return (
    <button
      type="button"
      className="hero__pause"
      aria-controls="hero-photos"
      data-paused={paused}
      onClick={() => setPaused(!paused)}
    >
      {paused ? "Play slideshow" : "Pause slideshow"}
    </button>
  );
}
