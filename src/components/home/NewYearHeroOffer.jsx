import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { bookPrices, offerEnds } from "../../data/premiumBookOffer.js";
import { trackEvent } from "../../lib/analytics";
import "./NewYearHeroOffer.css";

const startsAt = Date.parse("2027-01-01T00:00:00+05:30");
const campaign = "new_year_2027";
const isActive = (now = Date.now()) => now >= startsAt && bookPrices(now).onOffer;
const bursts = [
  { x: 442, y: 40, hue: "#ffcf72", delay: "0s" },
  { x: 532, y: 108, hue: "#f4faf0", delay: ".65s" },
  { x: 365, y: 119, hue: "#71e0bc", delay: "1.25s" },
  { x: 510, y: 25, hue: "#ffbf8f", delay: "1.9s" },
];

function Fireworks() {
  return (
    <svg className="ssc-ny-fireworks" viewBox="0 0 560 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {bursts.map(({x, y, hue, delay}, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="ssc-ny-burst" style={{"--burst-delay": delay}} fill={hue} stroke={hue}>
            {Array.from({length: 12}, (_, ray) => (
              <g key={ray} transform={`rotate(${ray * 30})`}>
                <path d="M0 -12 L0 -35" strokeWidth="1.7" strokeLinecap="round" />
                <circle cx="0" cy="-43" r="1.5" stroke="none" />
              </g>
            ))}
            <circle r="4" fill="none" strokeWidth="1" />
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function NewYearHeroOffer({ gu = false }) {
  const [active, setActive] = useState(isActive);
  const [replay, setReplay] = useState(0);
  useEffect(() => {
    let timer;
    const sync = () => {
      window.clearTimeout(timer);
      const now = Date.now();
      setActive(isActive(now));
      const nextBoundary = now < startsAt ? startsAt : offerEnds;
      if (now < nextBoundary) timer = window.setTimeout(sync, Math.min(nextBoundary - now, 2147483647));
    };
    sync();
    window.addEventListener("focus", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  if (!active) return null;
  const pricing = bookPrices();
  if (!pricing.onOffer) return null;
  const regular = bookPrices(offerEnds);
  const chapterOff = Math.round((1 - pricing.chapter / regular.chapter) * 100);
  const collectionOff = Math.round((1 - pricing.collection / regular.collection) * 100);
  const choose = (en, gj) => gu ? gj : en;
  return (
    <aside className="ssc-ny-offer" aria-label={choose("New Year PremiumBooks offer", "નવા વર્ષની PremiumBooks ઑફર")}>
      <Fireworks key={replay} />
      <div className="ssc-ny-content">
        <span className="ssc-ny-kicker">{choose("NEW YEAR • NEW GOALS", "નવું વર્ષ • નવા લક્ષ્યો")}</span>
        <p className="ssc-ny-greeting">{choose("Happy New Year", "નવા વર્ષની શુભકામનાઓ")} <span>2027</span>!</p>
        <div className="ssc-ny-prices">
          <span><strong>₹{pricing.chapter}</strong><small>{choose("Single chapter", "એક પ્રકરણ")} · {chapterOff}% {choose("off", "છૂટ")}</small></span>
          <span><strong>₹{pricing.collection}</strong><small>{choose("Full collection", "સંપૂર્ણ સંગ્રહ")} · {collectionOff}% {choose("off", "છૂટ")}</small></span>
        </div>
        <div className="ssc-ny-actions">
          <Link className="ssc-ny-cta" to="/premium?plan=999&from=home_new_year" onClick={() => { void trackEvent("home_new_year_offer_click", { placement: "home_hero", campaign }); }}>
            {choose("Explore New Year offer", "નવા વર્ષની ઑફર જુઓ")} <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <span className="ssc-ny-deadline">{choose("Ends 10 Jan · IST", "૧૦ જાન્યુઆરી સુધી · IST")}</span>
        </div>
      </div>
      <button type="button" className="ssc-ny-replay" onClick={() => setReplay(n => n + 1)} aria-label={choose("Replay celebration", "ઉજવણી ફરી જુઓ")} title={choose("Replay celebration", "ઉજવણી ફરી જુઓ")}>↻</button>
    </aside>
  );
}
