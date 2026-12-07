import Quiz from "./components/Quiz";
import Reveal from "./components/Reveal";
import Countdown from "./components/Countdown";
import InvitationConfetti from "./components/InvitationConfetti";
import WeddingBingo from "./components/WeddingBingo";
import HeroAnimation from "./components/HeroAnimation";
import MomentsCarousel from "./components/MomentsCarousel";
import PhotoGallery from "./components/PhotoGallery";
import CoupleMemories from "./components/CoupleMemories";
import VenueDirections from "./components/VenueDirections";
import GiftDetails from "./components/GiftDetails";
import ScrollReveal from "./components/ScrollReveal";
import LoveDecorations, { InvitationLoveArt } from "./components/LoveDecorations";
import WeddingLoader from "./components/WeddingLoader";
import { colours, couple, coupleName, dateDisplay, dateStamp, hasProgramme, heroPhotos, photos, questions, storyPhotos, timeDisplay, venueDestination, wedding } from "./site-content";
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
    <div className="site-shell" id="top">
      <LoveDecorations />
      <main>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero__photos" role="img" aria-label={`Wedding portraits of ${coupleName}`}>
            {heroPhotos.map((photo, index) => (
              <div
                key={photo.src}
                className={`hero__photo hero__photo--${index + 1}`}
                aria-hidden="true"
                style={{ backgroundImage: `url("${photo.src}")` }}
              />
            ))}
          </div>
          <HeroAnimation />
          <div className="hero__content">
            <p className="hero__eyebrow">A WEDDING CELEBRATION</p>
            <h1 id="hero-heading" aria-label={coupleName}>
              <span className="hero__typewriter" aria-hidden="true">
                {Array.from(coupleName).map((character, index) => (
                  <span
                    key={index}
                    className={`hero__letter${character === "&" ? " hero__letter--ampersand" : ""}`}
                  >
                    {character}
                  </span>
                ))}
              </span>
            </h1>
            <span className="hero__rule" aria-hidden="true" />
            <p className="hero__invitation">We cannot wait to celebrate with you.</p>
          </div>
          <a className="hero__scroll" href="#our-day">SCROLL TO EXPLORE <b aria-hidden="true">↓</b></a>
        </section>


        <section className="wedding-invitation" id="our-day" aria-labelledby="day-heading">
          <InvitationLoveArt />
          <InvitationConfetti />
          <ScrollReveal className="wedding-invitation__card">
            <p className="wedding-invitation__eyebrow">A DAY FOR LOVE. A LIFETIME TOGETHER.</p>
            <h2 className="wedding-invitation__heading" id="day-heading">
              <span>The</span> WEDDING <span>of</span>
            </h2>
            <p className="wedding-invitation__names">{couple.first} <span>&</span> {couple.second}</p>
            <div className="wedding-invitation__date">
              <time dateTime={wedding.startsAt}>{dateDisplay}</time>
              <span className="wedding-invitation__time">{timeDisplay}</span>
            </div>
            <Countdown target={wedding.startsAt} />
            <div className="wedding-colours" aria-label={`Wedding colour theme: ${colours.title}`}>
              <span>{colours.title}</span>
              <div className="wedding-colours__swatches" aria-hidden="true">{colours.swatches.map(({ name, hex }) => <i key={name} style={{ background: hex }} />)}</div>
            </div>
            <p className="wedding-invitation__closing">We’d love to celebrate this special day with you.</p>
            <a className="calendar-link" href="/wedding.ics" download>ADD TO CALENDAR <span aria-hidden="true">↗</span></a>
          </ScrollReveal>
        </section>

        <section className="service-preview" id="order-of-service" aria-labelledby="service-preview-heading">
          <ScrollReveal className="service-preview__inner">
            <div className="service-preview__corner service-preview__corner--tl" aria-hidden="true">✿</div>
            <div className="service-preview__corner service-preview__corner--tr" aria-hidden="true">✿</div>
            <div className="service-preview__corner service-preview__corner--bl" aria-hidden="true">✿</div>
            <div className="service-preview__corner service-preview__corner--br" aria-hidden="true">✿</div>
            <div className="service-preview__stamp" aria-hidden="true"><span>{dateStamp.day}</span><small>{dateStamp.month}<br />{dateStamp.year}</small></div>
            <p className="section-kicker">THE WEDDING PROGRAMME</p>
            <div className="service-preview__flourish" aria-hidden="true">
              <svg viewBox="0 0 310 50" fill="none"><path d="M4 25h94c25 0 26-20 9-20-18 0-8 40 48 20 56-20 66 20 48 20-17 0-16-20 9-20h94" stroke="currentColor" strokeWidth="1.5"/><path d="M155 16l8 9-8 9-8-9z" fill="currentColor"/></svg>
            </div>
            <h2 id="service-preview-heading">Order of <em>Service</em></h2>
            <p className="service-preview__subtitle">
              {hasProgramme ? "A beautiful beginning, one sacred moment at a time." : "The wedding programme will be shared soon."}
            </p>
            {hasProgramme && <div className="service-preview__details" aria-label="Programme highlights">
              <span>THE PROCESSION</span><b aria-hidden="true">✦</b>
              <span>THE VOWS</span><b aria-hidden="true">✦</b>
              <span>THE BLESSING</span>
            </div>}
            <a className="service-preview__button" href="/order-of-service">
              <span>Tap to View Order of Service</span>
            </a>
            <span className="service-preview__button-heart" aria-hidden="true">♡</span>
            <p className="service-preview__footnote">{couple.first} <span>&amp;</span> {couple.second} · Forever starts here</p>
          </ScrollReveal>
        </section>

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

        <section className="moments" id="moments" aria-labelledby="moments-heading">
          <div id="history">
            <ScrollReveal className="moments__intro">
              <p className="section-kicker">A LITTLE LOOK AT US</p>
              <h2 id="moments-heading">Our kind of <em>forever</em></h2>
              <p>{storyPhotos.length > 0
                ? "A few favourite moments from our journey together."
                : "We’ll share photos from our journey together here soon."}</p>
            </ScrollReveal>
            {storyPhotos.length > 0 && <ScrollReveal><MomentsCarousel /></ScrollReveal>}
            <ScrollReveal delay={0.12}><a className="moments__story-link" href="#history">Read our story <span aria-hidden="true">↓</span></a></ScrollReveal>
          </div>
        </section>

        <section className="photo-gallery" id="gallery" aria-labelledby="gallery-heading">
          <ScrollReveal className="photo-gallery__intro">
            <p className="section-kicker">THE PHOTO GALLERY</p>
            <h2 id="gallery-heading">Little pieces of <em>forever</em></h2>
            <p>From our school days to the days before the wedding.</p>
          </ScrollReveal>
          <ScrollReveal><PhotoGallery /></ScrollReveal>
        </section>

        <section className="colour-story" aria-labelledby="colour-heading">
          <ScrollReveal>
            <p className="section-kicker">A LITTLE INSPIRATION</p>
            <h2 id="colour-heading">{colours.title}</h2>
            <p>{colours.description}</p>
            <div className="colour-story__palette" aria-label="Wedding colours">
              {colours.swatches.map(({ name, hex, text }) => <span key={name} style={{ background: hex, color: text }}>{name}</span>)}
            </div>
          </ScrollReveal>
        </section>

        <section
          className="info-band venue"
          id="venue"
          aria-labelledby="venue-heading"
          style={photos.venue ? { backgroundImage: `url("${photos.venue}")` } : undefined}
        >
          <ScrollReveal><Reveal className="info-band__copy venue__copy">
            <p className="section-kicker">WHERE WE&apos;LL GATHER</p>
            <h2 id="venue-heading">THE VENUE</h2>
            <p className="venue__name">{wedding.venueName || "Venue details coming soon"}</p>
            {wedding.venueDescription && <p className="venue__address">{wedding.venueDescription}</p>}
            {venueDestination && <VenueDirections />}
          </Reveal></ScrollReveal>
        </section>

        <CoupleMemories sharedEnabled={configured()} />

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
