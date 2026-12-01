"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { coupleName, couplePhotos } from "../site-content";

export default function PhotoGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selectedPhoto = selectedIndex === null ? null : couplePhotos[selectedIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedIndex !== null && dialog && !dialog.open) dialog.showModal();
  }, [selectedIndex]);

  const move = (direction: number) => {
    setSelectedIndex((current) => current === null
      ? null
      : (current + direction + couplePhotos.length) % couplePhotos.length);
  };

  return (
    <div className="photo-gallery__chapters">
      <section className="photo-gallery__chapter" aria-labelledby="pre-wedding-heading">
        <div className="photo-gallery__chapter-heading">
          <div>
            <p>THE DAYS BEFORE FOREVER</p>
            <h3 id="pre-wedding-heading">Pre-wedding <em>Photoshoot</em></h3>
          </div>
        </div>
        <div className="photo-gallery__grid">
          {couplePhotos.map((photo, index) => (
            <figure className="photo-gallery__item" key={photo.src}>
              <button
                className="photo-gallery__photo"
                type="button"
                aria-label={`View pre-wedding photo ${index + 1}: ${photo.alt}`}
                onClick={() => setSelectedIndex(index)}
              >
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 720px) 42vw, 270px" unoptimized />
              </button>
              <figcaption><span>{String(index + 1).padStart(2, "0")}</span> {coupleName}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <dialog
        className="gallery-viewer"
        ref={dialogRef}
        aria-label="Photo viewer"
        onClose={() => setSelectedIndex(null)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        {selectedPhoto && selectedIndex !== null && (
          <div className="gallery-viewer__content">
            <button className="gallery-viewer__close" type="button" aria-label="Close photo viewer" onClick={() => dialogRef.current?.close()}>×</button>
            <div className="gallery-viewer__image">
              <Image src={selectedPhoto.src} alt={selectedPhoto.alt} fill sizes="(max-width: 720px) 90vw, 650px" unoptimized />
            </div>
            <div className="gallery-viewer__controls">
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo">←</button>
              <span>{selectedIndex + 1} / {couplePhotos.length}</span>
              <button type="button" onClick={() => move(1)} aria-label="Next photo">→</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
