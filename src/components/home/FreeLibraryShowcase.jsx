import MinuteClass from './MinuteClass';
import { demos } from '../../data/premiumShelf';
import BookStand from "./BookStand";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { trackEvent } from "../../lib/analytics";
import { verifiedFreePdfStats as stats } from "../../data/verifiedFreePdfStats.js";

const books = ['micro-1','bst-2','bst-9'].map(id => demos.find(b=>b.id===id)).filter(Boolean);
const previews = [
  { title: "Mind map", gu: "માઇન્ડ મૅપ", page: 3, image: "/notebook-samples/principles.webp" },
  { title: "Worked example", gu: "ઉદાહરણ", page: 14, image: "/notebook-samples/gang-plank.webp" },
];
const chapter = "/materials/cbse/class-12/business-studies/2026-27/chapter-02-principles-of-management.pdf";

export default function FreeLibraryShowcase({ search, setSearch, submitSearch }) {
  const { isGujarati: gu } = useLanguage();
  const [example, setExample] = useState(0);
  const [index, pick] = useState(0);
  const sample = previews[example];
  const choose = (en, gj) => gu ? gj : en;
  const event = (action, data={}) => { void trackEvent(action, { placement: "home", ...data }); };
  return <div data-no-translate="true" lang={gu ? "gu" : "en"}>
    <div className="notebook-front">
      <div className="notebook-start">
        <header>
          <div className="ssc-home-brand ssc-home-mobile-brand" data-brand-mark="home-mobile">
            <img src="/favicon-96.png" width="48" height="48" alt="" aria-hidden="true" />
            <span>Smit Sir Commerce</span>
          </div>
          <p className="ssc-home-eyebrow"><span className="ink-stroke" />{choose("CBSE & GSEB   /   Classes 11 & 12", "CBSE અને GSEB   /   ધોરણ 11 અને 12")}</p>
          <h1>{choose("Commerce, but", "કોમર્સ શીખો,")}<br /><em>{choose("make it interesting.", "રસ પડે એવી રીતે.")}</em></h1>
          <p className="ssc-home-lead">{choose("Free English-medium notes, worked examples and practice questions. Pick your class to start without signing in.", "અંગ્રેજી માધ્યમની મફત નોટ્સ, દાખલા અને પ્રશ્નો માટે તમારું ધોરણ પસંદ કરો. લૉગિન જરૂરી નથી.")}</p>
        </header>
        <div className="board-launch" role="group" aria-label={choose("English-medium notes", "અંગ્રેજી માધ્યમની નોટ્સ")}>
          {["CBSE","GSEB"].map(board => <div key={board}>
            <h2>{board}</h2>
            {["11","12"].map(level => <Link key={level} to={"/study-material?board="+board+"&class="+level+"&medium=english"}
              aria-label={board+choose(" Class ", " ધોરણ ")+level+choose(" English-medium free notes", " અંગ્રેજી માધ્યમની મફત નોટ્સ")}
              onClick={() => event("home_class_click", {board, class_level: level})}>
              {choose("Class ", "ધોરણ ")}{level} <ArrowRight size={17} aria-hidden="true" /></Link>)}
          </div>)}
        </div>
        <form className="ssc-home-search" onSubmit={submitSearch} role="search">
          <Search size={19} aria-hidden="true" />
          <label className="sr-only" htmlFor="home-chapter-search">{choose("Search study notes and chapters", "નોટ્સ અને પ્રકરણ શોધો")}</label>
          <input id="home-chapter-search" type="search" value={search} onChange={e => setSearch(e.target.value)}
            placeholder={choose("Try demand or planning", "પ્રકરણ અથવા વિષય શોધો")} enterKeyHint="search" />
          <button type="submit">{choose("Search", "શોધો")} <ArrowRight size={17} aria-hidden="true" /></button>
        </form>
        <div className="notebook-mini">
          <a className="try-story" href="#minute-class" onClick={()=>event('home_lesson_start',{chapter:books[index]?.id})}>{choose("Try a 60-second class", "૬૦ સેકન્ડનો ક્લાસ")} ↓</a>
          <Link to="/study-material">{choose("All free notes", "બધી મફત નોટ્સ")} <ArrowRight size={15} aria-hidden="true" /></Link>

          <a href="#gujarati-medium">ગુજરાતી માધ્યમ ↓</a>
        </div>
      </div>
      <BookStand gu={gu} books={books} index={index} onChange={pick} />
    </div>
    {stats && <div className="library-facts" aria-label={choose("PDF library","PDF લાઇબ્રેરી")}>
      <span><strong>{stats.total}</strong> {choose("free PDFs", "મફત PDF")}</span>
      <span><strong>{stats.school}</strong> {choose("school notes & workbooks", "નોટ્સ અને વર્કબુક")}</span>
      <span><strong>{stats.mocks}</strong> {choose("practice papers","પ્રેક્ટિસ પેપર")}</span>
      <span><strong>{stats.net}</strong> NET/GSET</span>
    </div>}
    <MinuteClass books={books} index={index} onChange={pick} gu={gu} />
    <div className="ss-paths">

      <aside className="notebook-demo">
        <div><h2>{choose("Study with Smit Sir", "સ્મિત સર સાથે ભણો")}</h2>
          <p>{choose("Commerce tuition in Mehsana and online", "મહેસાણા અને ઑનલાઇન કોમર્સ ટ્યુશન")}</p></div>
        <Link to="/book-demo" onClick={() => event("home_demo_click")}>{choose("Request a free demo", "મફત ડેમો માગો")} <ArrowRight size={17} aria-hidden="true" /></Link>
        <Link to="/admissions-2027-28">{choose("2027–28 admissions", "પ્રવેશ 2027–28")}</Link>
      </aside>
    <section className="ssc-home-medium" id="gujarati-medium" aria-label="Gujarati medium">
      <p><strong>{choose("Gujarati-medium resources", "ગુજરાતી માધ્યમના અભ્યાસ માટે")}</strong>{choose("Choose your GSEB class or explore SPCC.", "તમારા ધોરણ પ્રમાણે ઉપલબ્ધતા જુઓ.")}</p>
      <div>{["11","12"].map(level=><Link key={level} to={"/study-material?board=GSEB&class="+level+"&medium=gujarati"}>ધોરણ {level}</Link>)}
        <Link to="/premium#spcc-premium">SPCC Premium</Link></div>
    </section>
    </div>
    <details className="ss-notes">
      <summary>{choose("Inside the free notes", "મફત નોટ્સની ઝલક")} <span>{choose("Mind map & worked example", "માઇન્ડ મૅપ અને ઉદાહરણ")}</span></summary>
      <figure className="notebook-display">
        <div className="note-switch" role="group" aria-label={choose("Preview a notebook page","નોટબુકનું પાનું જુઓ")}>
          {previews.map((p,i) => <button type="button" key={p.page} aria-pressed={example===i} onClick={() => setExample(i)}>{choose(p.title,p.gu)}</button>)}
        </div>
        <a className="printed-note" href={chapter+"#page="+sample.page} target="_blank" rel="noopener noreferrer"
            onClick={() => event("home_sample_open", {page:sample.page})}>
          <img width="714" height="1011" loading="lazy" decoding="async" src={sample.image} alt={choose("Open the free Principles of Management PDF, page ", "મૅનેજમેન્ટના સિદ્ધાંતોની મફત PDF ખોલો, પાનું ")+sample.page} />
        </a>
        <figcaption aria-live="polite">
          <a href={chapter+"#page="+sample.page} target="_blank" rel="noopener noreferrer" onClick={() => event("home_sample_open", {page:sample.page})}>
            {choose("Open the free chapter", "મફત પ્રકરણ ખોલો")} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <span>{choose("Class 12 BST", "ધોરણ 12 BST")} · {choose("Page", "પાનું")} {sample.page}</span>
        </figcaption>
      </figure>
    </details>
  </div>;
}
