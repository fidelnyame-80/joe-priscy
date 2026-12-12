"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { coupleName, couplePhotos, storyMilestones, storyPhotos } from "../site-content";

type Photo = { src: string; alt: string };
type Selection = { photos: Photo[]; index: number };

export default function PhotoGallery() {
  const [selection, setSelection] = useState<Selection | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selection && dialog && !dialog.open) dialog.showModal();
  }, [selection]);

  const move = (direction: number) => {
    setSelection((current) => current && {
      ...current,
      index: (current.index + direction + current.photos.length) % current.photos.length,
    });
  };

  return (
    <div className="photo-gallery__chapters">
      <section className="photo-gallery__chapter" id="history" aria-labelledby="history-heading">
        <div className="photo-gallery__chapter-heading">
          <div>
            <p>THE STORY THAT BROUGHT US HERE</p>
            <h3 id="history-heading">From classmates <em>to forever</em></h3>
          </div>
        </div>
        <ol className="story-milestones">
          {storyMilestones.map(({ label, title, description, photos }) => (
            <li key={label}>
              <div className="story-milestones__copy">
                <span>{label}</span>
                <h4>{title}</h4>
                {description && <p>{description}</p>}
              </div>
              {photos.length > 0 && <div className="story-album__grid">
                {photos.map((photo) => (
                  <figure key={photo.src} className="story-print">
                    <button
                      className="story-album__photo"
                      type="button"
                      aria-label={`View photo: ${photo.alt}`}
                      onClick={() => setSelection({ photos: storyPhotos, index: storyPhotos.indexOf(photo) })}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 720px) 44vw, 240px"
                        style={{ objectPosition: photo.objectPosition }}
                      />
                    </button>
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>}
            </li>
          ))}
        </ol>
      </section>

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
                onClick={() => setSelection({ photos: couplePhotos, index })}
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
        onClose={() => setSelection(null)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        {selection && (
          <div className="gallery-viewer__content">
            <button className="gallery-viewer__close" type="button" aria-label="Close photo viewer" onClick={() => dialogRef.current?.close()}>×</button>
            <div className="gallery-viewer__image">
              <Image src={selection.photos[selection.index].src} alt={selection.photos[selection.index].alt} fill sizes="(max-width: 720px) 90vw, 650px" unoptimized />
            </div>
            <div className="gallery-viewer__controls">
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo">←</button>
              <span>{selection.index + 1} / {selection.photos.length}</span>
              <button type="button" onClick={() => move(1)} aria-label="Next photo">→</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
