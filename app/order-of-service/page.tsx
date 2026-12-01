import Link from "next/link";
import type { Metadata } from "next";
import { couple, coupleInitials, coupleName, dateDisplay, hasProgramme, programme } from "../site-content";
import "./programme.css";

export const metadata: Metadata = {
  title: `Wedding Programme | ${coupleName}`,
  description: `Order of ceremony for the wedding of ${coupleName}.`,
};

function People({ title, names }: { title: string; names: string[] }) {
  return <section className="programme__people">
    <h3>{title}</h3>
    <ul>{names.map((name) => <li key={name}>{name}</li>)}</ul>
  </section>;
}

export default function OrderOfServicePage() {
  return <main className="programme">
    {hasProgramme && <details className="programme__side-menu">
      <summary aria-label="Toggle programme navigation"><span aria-hidden="true">☰</span><span>MENU</span></summary>
      <nav className="programme__side-nav" aria-label="Quick programme navigation">
        <a href="#functionaries"><span className="programme__side-number">01</span><span>Functionaries</span></a>
        <a href="#ceremony"><span className="programme__side-number">02</span><span>Ceremony</span></a>
        {programme.ceremony.some((item) => item.hymn) && <a href="#hymns"><span className="programme__side-number">03</span><span>Hymns</span></a>}
        <a href="#photography"><span className="programme__side-number">04</span><span>Photography</span></a>
      </nav>
    </details>}
    <div className="programme__frame">
      <nav className="programme__nav"><Link href="/">← Back to our wedding</Link><span>{coupleInitials[0]} <i>&</i> {coupleInitials[1]}</span></nav>
      <header className="programme__hero" style={{ backgroundImage: `url("${programme.photo}")` }}>
        <div className="programme__ornament" aria-hidden="true">✳ &nbsp; ✦ &nbsp; ✳</div>
        <p className="programme__eyebrow">THE WEDDING OF</p>
        <h1>{couple.first} <em>&</em> {couple.second}</h1>
        <p className="programme__date">{dateDisplay.toUpperCase()}</p>
        <span className="programme__rule" aria-hidden="true" />
        <p className="programme__script">Order of Service</p>
        <p className="programme__intro">
          {hasProgramme
            ? "With love and gratitude, we welcome you to share in our special day."
            : "The wedding programme will be shared soon."}
        </p>
      </header>
      {hasProgramme && <>
        <nav className="programme__contents" aria-label="Wedding programme contents">
          <p className="programme__contents-eyebrow">FIND YOUR WAY</p>
          <h2>Programme Menu</h2>
          <div className="programme__contents-links">
            <a href="#functionaries"><span>01</span> Functionaries <span aria-hidden="true">↗</span></a>
            <a href="#ceremony"><span>02</span> Order of Ceremony <span aria-hidden="true">↗</span></a>
            {programme.ceremony.some((item) => item.hymn) && <a href="#hymns"><span>03</span> Hymns (within ceremony) <span aria-hidden="true">↗</span></a>}
            <a href="#photography"><span>04</span> Order of Photography <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
        <div className="programme__body">
          <div id="functionaries" className="programme__section-title"><span>01</span><h2>Functionaries</h2></div>
          <p className="programme__group-label">Bridal Party &amp; Wedding Functionaries</p>
          <People title="Officiating Ministers" names={programme.officiants} />
          <div className="programme__party">
            <div><h3>Best Man</h3><p>{programme.bestMan}</p></div>
            <div><h3>Maid of Honour</h3><p>{programme.maidOfHonour}</p></div>
          </div>
          <div className="programme__columns">
            <People title="Groomsmen" names={programme.groomsmen} />
            <People title="Bridesmaids" names={programme.bridesmaids} />
          </div>
          <div className="programme__party">
            <div><h3>Gift Table</h3><p>{programme.giftTable}</p></div>
            <div><h3>Protocol</h3><p>{programme.protocol}</p></div>
          </div>
          <div id="ceremony" className="programme__section-title programme__section-title--ceremony"><span>02</span><h2>Order of Ceremony</h2></div>
          <ol className="programme__ceremony">
            {programme.ceremony.map(({ title, hymn }, index) => (
              <li key={index} className="programme__ceremony-entry">
                <div className="programme__ceremony-item">
                  <span className="programme__number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{title}</span>
                </div>
                {hymn && <section
                  id={index === programme.ceremony.findIndex((item) => item.hymn) ? "hymns" : undefined}
                  className="programme__hymn programme__hymn--inline"
                >
                  <p className="programme__hymn-kicker">SING ALONG</p>
                  <h3>{hymn.title}</h3>
                  {hymn.verses.map((lines, verseIndex) => <div className="programme__stanza" key={verseIndex}>
                    <p className="programme__hymn-chorus-label">VERSE {verseIndex + 1}</p>
                    <p className="programme__hymn-verse">{lines.map((line, lineIndex) => <span key={lineIndex}>{line}<br /></span>)}</p>
                    {hymn.refrain.length > 0 && <>
                      <p className="programme__hymn-chorus-label">REFRAIN</p>
                      <p className="programme__hymn-verse">{hymn.refrain.map((line, lineIndex) => <span key={lineIndex}>{line}<br /></span>)}</p>
                    </>}
                </div>)}
              </section>}
            </li>
          ))}
        </ol>
        <section id="photography" className="programme__photography" aria-labelledby="photography-heading">
          <div className="programme__section-title"><span>04</span><h2 id="photography-heading">Order of Photography</h2></div>
          <p className="programme__photography-intro">A little moment with everyone who made our day special.</p>
          <details className="programme__photography-details">
            <summary><span>View photography sequence</span><span className="programme__photography-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></span></summary>
            <p className="programme__photography-lead">Couple with</p>
            <ol className="programme__photography-list">
              {programme.photography.map((group, index) => <li key={index}><span>{String(index + 1).padStart(2, "0")}</span><span>{group}</span></li>)}
            </ol>
          </details>
        </section>
      </div>
      </>}
      <footer className="programme__footer"><p>And so our forever begins…</p><span>{coupleName}</span><Link href="/">RETURN TO WEDDING WEBSITE ↗</Link></footer>
    </div>
  </main>;
}
