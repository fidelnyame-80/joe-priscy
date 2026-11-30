import Quiz from "./components/Quiz";
import Reveal from "./components/Reveal";
import Countdown from "./components/Countdown";
import InvitationConfetti from "./components/InvitationConfetti";
import WeddingBingo from "./components/WeddingBingo";
import HeroSlideshowControls from "./components/HeroSlideshowControls";
import MomentsCarousel from "./components/MomentsCarousel";
import PhotoGallery from "./components/PhotoGallery";
import CoupleMemories from "./components/CoupleMemories";
import VenueDirections from "./components/VenueDirections";
import GiftDetails from "./components/GiftDetails";
import ScrollReveal from "./components/ScrollReveal";
import WeddingLoader from "./components/WeddingLoader";
import { colours, couple, coupleName, dateDisplay, heroPhotos, photos, questions, timeDisplay, wedding } from "./site-content";
import "./home.css";
import { configured } from "./lib/r2";

type PhotoSlotProps = {
  src: string;
  label: string;
  className: string;
};

function PhotoSlot({ src, label, className }: PhotoSlotProps) {
  return (
    <div
      className={`photo-slot ${src ? "photo-slot--filled" : "photo-slot--empty"} ${className}`}
      role="img"
      aria-label={src ? label : `${label} photo placeholder`}
      style={src ? { backgroundImage: `url("${src}")` } : undefined}
    />
  );
}

export default function Home() {
  return (
    <WeddingLoader>
    <div className="site-shell home-page" id="top">
      <main>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero__content">
            <p className="hero__eyebrow">Together with our families</p>
            <h1 id="hero-heading" aria-label={coupleName}>
              <span>{couple.first}</span>
              <span className="hero__ampersand" aria-hidden="true">&amp;</span>
              <span>{couple.second}</span>
            </h1>
            <time className="hero__date" dateTime={wedding.startsAt}>{dateDisplay}</time>
            <a className="hero__scroll" href="#our-day">Explore the wedding <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero__visual">
            <div className="hero__photos" id="hero-photos" role="img" aria-label={`${coupleName} in yellow outfits in the garden and by the river`}>
              {heroPhotos.map((photo, index) => (
                <div
                  key={photo.src}
                  className={`hero__photo hero__photo--${index + 1}`}
                  aria-hidden="true"
                  style={{ backgroundImage: `url("${photo.src}")` }}
                />
              ))}
            </div>
            <HeroSlideshowControls />
          </div>
        </section>

        <section className="day-details" id="our-day" aria-labelledby="day-heading">
          <h2 id="day-heading">The wedding day</h2>
          <div className="day-details__grid">
            <section aria-labelledby="date-heading">
              <h3 id="date-heading">When</h3>
              <time dateTime={wedding.startsAt}>{dateDisplay}</time>
              <p>{timeDisplay}</p>
              <a className="day-details__link" href="/wedding.ics" download>Add to calendar</a>
            </section>
            <section id="venue" aria-labelledby="venue-heading">
              <h3 id="venue-heading">Where</h3>
              <p>{wedding.venueName}</p>
              <p>{wedding.venueDescription}</p>
              <VenueDirections />
            </section>
            <section id="order-of-service" aria-labelledby="service-preview-heading">
              <h3 id="service-preview-heading">The ceremony</h3>
              <a className="day-details__link" href="/order-of-service">View order of service</a>
            </section>
          </div>
          <div className="day-details__countdown">
            <InvitationConfetti />
            <Countdown target={wedding.startsAt} />
          </div>
          <div className="day-details__colours">
            <h3>Wedding colours</h3>
            <ul>
              {colours.swatches.map(({ name, hex }) => (
                <li key={name}><span aria-hidden="true" style={{ backgroundColor: hex }} />{name}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="moments" id="moments" aria-labelledby="moments-heading">
          <ScrollReveal className="moments__intro">
            <h2 id="moments-heading">Our kind of <em>forever</em></h2>
          </ScrollReveal>
          <ScrollReveal><MomentsCarousel /></ScrollReveal>
        </section>

        <section className="photo-gallery" id="gallery" aria-labelledby="gallery-heading">
          <ScrollReveal className="photo-gallery__intro">
            <h2 id="gallery-heading">Our photographs</h2>
          </ScrollReveal>
          <ScrollReveal><PhotoGallery /></ScrollReveal>
        </section>

        <CoupleMemories sharedEnabled={configured()} />

        <section className="info-band rsvp-band" id="rsvp" aria-labelledby="rsvp-heading">
          <div className="portrait-frame portrait-frame--rsvp">
            <PhotoSlot src={photos.rsvp} label={`Portrait of ${coupleName}`} className="portrait portrait--rsvp" />
          </div>
          <ScrollReveal><Reveal className="info-band__copy rsvp-band__copy">
            <p className="section-kicker">WITH LOVE & GRATITUDE</p>
            <h2 id="rsvp-heading">SHOW US SOME LOVE</h2>
            <p className="section-intro">Your presence means the world to us.</p>
            <GiftDetails />
            {wedding.rsvpContacts.length > 0 && <div className="rsvp-contacts">
              <p>RSVP OR WEDDING-DAY QUESTIONS</p>
              <ul>
                {wedding.rsvpContacts.map(({ name, phone }) => (
                  <li key={phone}>
                    <span>{name}</span>
                    <a href={`tel:${phone}`}>{phone}</a>
                  </li>
                ))}
              </ul>
            </div>}
          </Reveal></ScrollReveal>
        </section>

        <section className="quiz-band" id="quiz" aria-labelledby="quiz-heading">
          <ScrollReveal><Reveal className="quiz-intro">
            <p className="section-kicker">A LITTLE GAME</p>
            <h2 id="quiz-heading">How well do you <em>know</em> the couple?</h2>
            <p>{questions.length} quick questions, just for fun.</p>
          </Reveal></ScrollReveal>
          <ScrollReveal delay={0.12}><Reveal className="quiz-wrap" delay={80}>
            <Quiz />
          </Reveal></ScrollReveal>
        </section>

        <section className="bingo-band" id="bingo" aria-labelledby="bingo-heading">
          <ScrollReveal>
            <p className="section-kicker">LET THE GOOD TIMES BLOOM</p>
            <h2 id="bingo-heading">Wedding day <em>bingo</em></h2>
            <p>Little moments make the best memories. How many can you find?</p>
            <WeddingBingo />
          </ScrollReveal>
        </section>

        <section className="closing-photo" aria-label={`Photo of ${coupleName}`}>
          <PhotoSlot src={photos.closing} label={`Photo of ${coupleName} together`} className="closing-photo__image" />
          <ScrollReveal className="closing-photo__caption"><p>See you at the celebration.</p></ScrollReveal>
        </section>
        <section className="wedding-verse" aria-label="Wedding scripture">
          <ScrollReveal>
            <p>“{wedding.scripture.quote}”</p>
            <span>{wedding.scripture.reference.toUpperCase()}</span>
          </ScrollReveal>
        </section>
      </main>
      <footer className="site-footer">
        <span>{couple.first} <i>&</i> {couple.second}</span>
        <a href="#top" aria-label="Back to top">↑</a>
      </footer>
    </div>
    </WeddingLoader>
  );
}
