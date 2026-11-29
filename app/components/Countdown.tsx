"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type CountdownProps = { target: string };

function FlipCard({ value }: { value: string }) {
  const [display, setDisplay] = useState(value);
  const [previous, setPrevious] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (value === display) return;

    setPrevious(display);
    setDisplay(value);
    if (display !== "—") {
      setFlipping(true);
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setFlipping(false), 730);
    }
  }, [value, display]);

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
  }, []);

  return (
    <span className={`countdown__flip${flipping ? " countdown__flip--active" : ""}`} aria-hidden="true">
      <span className="countdown__flip-top"><span>{display}</span></span>
      <span className="countdown__flip-bottom"><span>{flipping ? previous : display}</span></span>
      {flipping && (
        <>
          <span className="countdown__flip-leaf countdown__flip-leaf--top"><span>{previous}</span></span>
          <span className="countdown__flip-leaf countdown__flip-leaf--bottom"><span>{display}</span></span>
        </>
      )}
    </span>
  );
}

function FlipNumber({ value }: { value: number | null }) {
  const formatted = value === null ? "—" : String(value).padStart(2, "0");
  return (
    <span className="countdown__flip-number" aria-label={formatted}>
      {Array.from(formatted, (digit, index) => (
        <FlipCard key={index} value={digit} />
      ))}
    </span>
  );
}

export default function Countdown({ target }: CountdownProps) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const targetTime = new Date(target).getTime();
    let timeout: number | null = null;
    const update = () => {
      if (timeout !== null) window.clearTimeout(timeout);
      const millisecondsLeft = targetTime - Date.now();
      if (millisecondsLeft <= 0) {
        setRemaining(0);
        return;
      }

      const secondsLeft = Math.ceil(millisecondsLeft / 1000);
      setRemaining(secondsLeft);
      const untilNextTick = millisecondsLeft - (secondsLeft - 1) * 1000;
      timeout = window.setTimeout(update, Math.max(1, untilNextTick));
    };

    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      if (timeout !== null) window.clearTimeout(timeout);
      document.removeEventListener("visibilitychange", update);
    };
  }, [target]);

  const units = [
    { label: "Days", value: remaining === null ? null : Math.floor(remaining / 86400) },
    { label: "Hours", value: remaining === null ? null : Math.floor((remaining % 86400) / 3600) },
    { label: "Minutes", value: remaining === null ? null : Math.floor((remaining % 3600) / 60) },
    { label: "Seconds", value: remaining === null ? null : remaining % 60 },
  ];

  return (
    <div className="countdown">
      <div className="countdown__foreground">
        <p className={`countdown__caption${remaining === 0 ? " countdown__caption--celebration" : ""}`} role="status">
          {remaining === 0 ? "It's our wedding!" : "Until our wedding day"}
        </p>
        {remaining !== 0 && <dl className="countdown__clock" role="timer" aria-label="Time until our wedding" aria-live="off">
          {units.map(({ label, value }) => (
            <div className="countdown__unit" key={label}>
              <dt className="countdown__label">{label}</dt>
              <dd className="countdown__number"><FlipNumber value={value} /></dd>
            </div>
          ))}
        </dl>}
      </div>
    </div>
  );
}
