"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { coupleName, storyPhotos } from "../site-content";

const canLoop = storyPhotos.length > 1;
const slides = canLoop ? [...storyPhotos, ...storyPhotos] : storyPhotos;

export default function MomentsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScroll: number } | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !canLoop || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let previousTime = 0;
    let pauseUntil = 0;
    let interacting = false;
    const slideElements = track.querySelectorAll<HTMLElement>(".moments-carousel__slide");
    const loopWidth = () => {
      const first = slideElements[0];
      const clone = slideElements[storyPhotos.length];
      return first && clone ? clone.offsetLeft - first.offsetLeft : track.scrollWidth / 2;
    };
    const pauseGlide = () => { pauseUntil = performance.now() + 1400; };
    const startInteraction = () => { interacting = true; pauseGlide(); };
    const endInteraction = () => { interacting = false; pauseGlide(); };
    const glide = (time: number) => {
      if (previousTime && !interacting && time >= pauseUntil && !document.hidden) {
        const distance = Math.min(time - previousTime, 50) * 0.035;
        const width = loopWidth();
        if (width > 0) {
          track.scrollLeft += distance;
          if (track.scrollLeft >= width) track.scrollLeft -= width;
        }
      }
      previousTime = time;
      frame = window.requestAnimationFrame(glide);
    };

    track.addEventListener("pointerdown", startInteraction);
    window.addEventListener("pointerup", endInteraction);
    window.addEventListener("pointercancel", endInteraction);
    track.addEventListener("wheel", pauseGlide, { passive: true });
    track.addEventListener("touchstart", startInteraction, { passive: true });
    track.addEventListener("touchend", endInteraction);
    track.addEventListener("touchcancel", endInteraction);
    track.addEventListener("mouseenter", startInteraction);
    track.addEventListener("mouseleave", endInteraction);
    track.addEventListener("focusin", startInteraction);
    track.addEventListener("focusout", endInteraction);
    track.addEventListener("keydown", pauseGlide);
    frame = window.requestAnimationFrame(glide);

    return () => {
      window.cancelAnimationFrame(frame);
      track.removeEventListener("pointerdown", startInteraction);
      window.removeEventListener("pointerup", endInteraction);
      window.removeEventListener("pointercancel", endInteraction);
      track.removeEventListener("wheel", pauseGlide);
      track.removeEventListener("touchstart", startInteraction);
      track.removeEventListener("touchend", endInteraction);
      track.removeEventListener("touchcancel", endInteraction);
      track.removeEventListener("mouseenter", startInteraction);
      track.removeEventListener("mouseleave", endInteraction);
      track.removeEventListener("focusin", startInteraction);
      track.removeEventListener("focusout", endInteraction);
      track.removeEventListener("keydown", pauseGlide);
    };
  }, []);

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canLoop || event.pointerType !== "mouse") return;
    const track = event.currentTarget;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
    };
    track.setPointerCapture(event.pointerId);
  };

  const continueDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.currentTarget.scrollLeft = drag.startScroll - (event.clientX - drag.startX);
  };

  const stopDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div className="moments-carousel">
      <div
        ref={trackRef}
        className="moments-carousel__track"
        aria-label={`Photos from ${coupleName}’s story`}
        tabIndex={canLoop ? 0 : undefined}
        onPointerDown={startDrag}
        onPointerMove={continueDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
      >
        {slides.map((photo, index) => {
          const isClone = index >= storyPhotos.length;
          return (
            <figure
              className="moments-carousel__slide"
              key={`${photo.src}-${index}`}
              aria-hidden={isClone || undefined}
            >
              <Image
                src={photo.src}
                alt={isClone ? "" : photo.alt}
                fill
                sizes="(max-width: 720px) 66vw, 480px"
                loading="lazy"
                quality={65}
                style={{ objectPosition: photo.objectPosition }}
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
