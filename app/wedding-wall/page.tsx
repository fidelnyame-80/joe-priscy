import { coupleInitials, coupleName } from "../site-content";
import type { Metadata } from "next";
import Link from "next/link";
import WeddingWallContent from "../components/WeddingWallContent";
import { configured } from "../lib/r2";

export const metadata: Metadata = {
  title: `Wedding Wall | ${coupleName}`,
  description: `Share and revisit the moments from ${coupleName}’s wedding.`,
};

export default function WeddingWallPage() {
  return (
    <div className="site-shell wedding-wall-page">
      <header className="wedding-wall-page__nav">
        <Link href="/" className="wedding-wall-page__back">
          <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M16 10H4m0 0 5-5m-5 5 5 5" /></svg>
          BACK TO HOME
        </Link>
        <Link href="/" className="wedding-wall-page__monogram" aria-label={`${coupleName} — go to home page`}>{coupleInitials[0]} <span>&amp;</span> {coupleInitials[1]}</Link>
      </header>
      <main>
        <WeddingWallContent sharedEnabled={configured()} />
      </main>
      <footer className="wedding-wall-page__footer">
        <p>With love, {coupleName}</p>
        <Link href="/" className="wedding-wall-page__home">BACK TO HOME</Link>
      </footer>
    </div>
  );
}
