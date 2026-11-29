"use client";

import { gifts } from "../site-content";
import { useState } from "react";

function CopyDetail({ value, label }: { value: string; label: string }) {
  const [message, setMessage] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied");
      window.setTimeout(() => setMessage(""), 1800);
    } catch {
      setMessage("Copy is unavailable in this browser.");
    }
  };

  return (
    <>
      <button className="gift-details__copy" type="button" onClick={() => void copy()}>
        {message === "Copied" ? "COPIED" : `COPY ${label}`}
      </button>
      <p className="gift-details__copy-status" role="status" aria-live="polite">
        {message}
      </p>
    </>
  );
}

export default function GiftDetails() {
  if (!gifts.length) return null;

  return (
    <div className="gift-details">
      {gifts.map(({ title, recipient, number, copyLabel, fields }, index) => (
        <article className={`gift-details__card${index === 0 ? " gift-details__card--featured" : ""}`} key={index}>
          <p className="gift-details__method">{title}</p>
          <p className="gift-details__featured-number">{number}</p>
          <p className="gift-details__recipient">{recipient}</p>
          {fields?.length ? <dl>{fields.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}</dl> : null}
          <CopyDetail value={number.replace(/\s/g, "")} label={copyLabel} />
        </article>
      ))}
    </div>
  );
}
