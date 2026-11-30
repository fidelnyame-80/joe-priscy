"use client";

import { wallPhotos } from "../site-content";
import Image from "next/image";
import Link from "next/link";
import { type ChangeEventHandler, type ReactNode, type Ref } from "react";
import ScrollReveal from "./ScrollReveal";

export function WeddingWallNote({ shared }: { shared: boolean }) {
  return (
    <ScrollReveal className="wall-feature">
      <div className="wall-feature__image">
        <Image src={wallPhotos[1].src} alt={wallPhotos[1].alt} fill sizes="(max-width: 720px) 100vw, 45vw" />
      </div>
      <div className="wall-feature__copy">
        <h2 id="memories-heading">The Wedding Wall</h2>
        <p>Share the moments you capture so we can see our wedding through your eyes.</p>
        <Link className="wall-feature__button" href="/wedding-wall#add-to-wedding-wall">
          {shared ? "Add photos or videos" : "Add photos"}
        </Link>
        <Link className="wall-feature__view" href="/wedding-wall">View the Wedding Wall</Link>
        <p className="wall-feature__status">
          {shared
            ? "Guests can view and download shared photos and videos."
            : "Sharing isn’t ready yet. Photos are saved on this device for now."}
        </p>
      </div>
    </ScrollReveal>
  );
}

type WeddingWallPageIntroProps = {
  shared: boolean;
  accept: string;
  disabled: boolean;
  isUploading: boolean;
  onUpload: ChangeEventHandler<HTMLInputElement>;
};

export function WeddingWallPageIntro({ shared, accept, disabled, isUploading, onUpload }: WeddingWallPageIntroProps) {
  return (
    <div className="wedding-wall-page__intro">
      <p className="section-kicker">THE LITTLE MOMENTS, ALL TOGETHER</p>
      <h1 id="wedding-wall-page-heading">Our wedding <em>wall</em></h1>
      <p>A place for the laughter, the happy tears, and all the moments we&apos;ll want to remember.</p>
      <div className="wedding-wall-page__add" id="add-to-wedding-wall">
        <label className="couple-memories__upload wedding-wall-page__upload">
          <input type="file" accept={accept} multiple disabled={disabled} onChange={onUpload} />
          <span aria-hidden="true">＋</span>
          {isUploading ? "ADDING MEMORIES…" : shared ? "ADD PHOTOS & VIDEOS" : "ADD YOUR PHOTOS"}
        </label>
        <p className="wedding-wall__note-status">
          {shared
            ? "Everyone can view and download what you share. Photos up to 15 MB; videos up to 50 MB."
            : "Sharing isn't ready yet. For now, only photos can be saved on this device."}
        </p>
      </div>
    </div>
  );
}

export function WeddingWall({ children, galleryRef }: { children?: ReactNode; galleryRef?: Ref<HTMLDivElement> }) {
  return (
    <section className="wedding-wall" id="wedding-wall" aria-labelledby="wedding-wall-heading">
      <div className="wedding-wall__heading">
        <p>OUR WEDDING WALL</p>
        <h2 id="wedding-wall-heading">Moments to <em>keep</em></h2>
        <span>Every picture tells a part of our story.</span>
      </div>
      <div className="couple-memories__gallery" ref={galleryRef}>
        {wallPhotos.map((photo) => (
          <figure className="couple-memories__card wedding-wall__feature" key={photo.src}>
            <div className="couple-memories__photo"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 44vw, 230px" /></div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
        {children}
      </div>
    </section>
  );
}
