import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, MessageCircle, BookOpen, CheckCircle2 } from "lucide-react";
import SEO from "../components/ui/SEO";
import LeadCaptureForm from "../components/leads/LeadCaptureForm";
import { localTuitionService } from "../data/localTuitionService";
import { captureAcquisition } from "../lib/acquisition";
import { trackEvent } from "../lib/analytics";

const PATH = "/admissions-2027-28";
const BASE = "https://www.smitsircommerce.in";
const TITLE = "Commerce Tuition Admissions 2027–28 in Mehsana | Class 11 & 12";
const DESCRIPTION = "Request a free Class 11 or 12 Commerce demo for 2027–28. Ask Smit Sir about Economics and Business Studies at home in Mehsana or online.";
const whatsapp = "https://wa.me/" + localTuitionService.phone.replace(/\D/g, "") + "?text=" + encodeURIComponent("Hello Smit Sir, I would like to enquire about Commerce tuition for 2027–28 in Mehsana. Please share available demo and batch details.");
const schema = {"@context":"https://schema.org","@type":"WebPage","name":TITLE,"url":BASE+PATH,"description":DESCRIPTION,"about":{"@type":"Service","name":"Class 11 and 12 Commerce tuition enquiries 2027–28","areaServed":{"@type":"City","name":"Mehsana"},"provider":{"@id":BASE+"/#organization"}}};
export default function Admissions2027() {
  const location = useLocation();
  const viewed = useRef(false);
  const [copied, setCopied] = useState('');
  const q = new URLSearchParams(location.search);
  const grade = q.get('class') === '12' ? 12 : 11;
  const subject = q.get('subject') === 'Business Studies' ? 'Business Studies' : 'Economics';
  const mode = q.get('mode') === 'Online' ? 'Online' : 'Offline';
  const referral = BASE + PATH + '?utm_source=referral&utm_medium=share&utm_campaign=admissions-2027-28';
  const share = 'https://wa.me/?text=' + encodeURIComponent('Free Class 11 and 12 Commerce demo with Smit Sir in Mehsana. Check the subjects and request a time here. ' + referral);
  async function copyInvite() {
    try { await navigator.clipboard.writeText(referral); setCopied('Invitation link copied.'); event('admissions_invite_copied'); }
    catch { setCopied(referral); }
  }
  const acquisition = captureAcquisition(PATH, location.search);
  const touch = acquisition?.last?.utmCampaign === "admissions-2027-28" ? acquisition.last : acquisition?.first;
  const source = touch?.source || "Direct";
  const event = (name) => { void trackEvent(name, {campaign:"admissions-2027-28",source,utmSource:touch?.utmSource || "",placement:"admissions-page"}); };
  useEffect(() => { if (!viewed.current) { viewed.current = true; event("admissions_campaign_view"); } }, []);
  return <main style={{background:"#f7f6f1",color:"#193d36"}} className="min-h-screen ssc-admissions">
    <style>{`.ssc-admissions p { color: #49615a; } .ssc-admissions .input-field { background: #fff; color: #193d36; border: 1px solid #aabdb5; } .ssc-admissions .input-field::placeholder { color: #62756d; opacity: 1; } .ssc-admissions .input-field:focus { outline: 2px solid #13795b; outline-offset: 1px; }`}</style>
    <SEO title={TITLE} description={DESCRIPTION} path={PATH} structuredData={schema}/>
    <section className="page-container py-10 lg:py-16">
      <nav className="text-sm mb-6"><Link to="/">Home</Link> / <Link to="/commerce-coaching-mehsana">Mehsana tuition</Link> / Admissions</nav>
      <div className="grid lg:grid-cols-[1fr_440px] gap-8 lg:gap-12 items-start">
        <div>
          <p className="uppercase tracking-widest text-xs font-bold mb-4" style={{color:"#13795b"}}>2027–28 academic session · Mehsana</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight" style={{fontFamily:"var(--font-serif)",color:"#193d36"}}>Commerce tuition in Mehsana</h1>
          <p className="mt-5 text-xl leading-relaxed" style={{color:"#193d36"}}>Class 11 &amp; 12 · Economics and Business Studies with Smit Sir</p>
          <p className="mt-3 leading-7" style={{color:"#51655e"}}>Bring one tricky question or a recent test. In your free demo, we’ll work through the idea, try a similar question and decide what to practise next. Ask about home tuition in Mehsana or online support.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href="#admission-enquiry" className="btn-primary inline-flex gap-2 items-center" onClick={()=>event("admissions_demo_click")}>Request free demo <ArrowRight size={18}/></a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-ssc-contact-tracked="true" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-white bg-[#087C49]" onClick={()=>event("admissions_whatsapp_click")}><MessageCircle size={18}/> WhatsApp Smit Sir</a>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 mt-8">
            {["Simple explanations", "Chapter-wise revision", "Exam-style practice", "Free study resources"].map(t=><div key={t} className="rounded-xl bg-white border border-[#d8e3dc] p-4 flex items-center gap-2"><CheckCircle2 size={18} className="text-[#13795b]"/><span className="font-semibold">{t}</span></div>)}
          </div>
          <section className="mt-9"><h2 className="text-2xl font-bold">Try the learning approach first.</h2><p className="mt-3 leading-7" style={{color:"#49615a"}}>Explore our free Commerce notes before choosing a batch. Bring a recent test paper to your demo if you have one.</p><a href="/cbse-commerce-workbooks.html" className="inline-flex gap-2 items-center mt-3 font-semibold underline"><BookOpen size={18}/> Open free revision workbooks</a></section>
        </div>
        <section id="admission-enquiry" className="card-paper p-5 sm:p-7 scroll-mt-28" aria-label="Admission enquiry">
          <LeadCaptureForm intent="Free Demo" heading="Request a 2027–28 demo" compact parentFirst defaults={{studyMode:mode,classLevel:grade,subject}} landingContextOverride="admissions-2027-28"/>
          <p className="text-xs mt-4 leading-5">Prefer a call? <a className="underline" href={"tel:"+localTuitionService.phone}>{localTuitionService.phoneLabel}</a>. Dates, fees, location details and availability will be confirmed directly before enrolment.</p>
          <p className="text-xs mt-2"><Link className="underline" to="/privacy">Privacy policy</Link> · <Link className="underline" to="/book-demo?mode=Offline&from=admissions-2027-28">View available demo slots</Link></p>
        </section>
      </div>
      <section className="mt-12 grid sm:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white p-6 border border-[#d8e3dc]"><h2 className="text-xl font-bold">For Class 10 students</h2><p className="mt-3 leading-7">Entering Class 11 Commerce? Ask about the subjects, foundational concepts and an offline batch for your next academic session.</p></div>
        <div className="rounded-2xl bg-white p-6 border border-[#d8e3dc]"><h2 className="text-xl font-bold">For Class 11 students</h2><p className="mt-3 leading-7">Preparing for Class 12? Discuss your weak chapters, revision routine and the teaching approach before deciding on tuition.</p></div>
      </section>
      <section className="mt-8 grid md:grid-cols-2 gap-5" aria-label="Mehsana and referrals">
        <div className="rounded-2xl border border-[#b9d6cb] p-6 bg-[#e6f1eb]">
          <h2 className="text-xl font-bold">Meet Smit Sir Commerce</h2>
          <p className="mt-2 leading-7">Find our Mehsana profile and read families’ feedback. Please confirm your demo time and location before travelling.</p>
          <a href={localTuitionService.profileUrl} target="_blank" rel="noopener noreferrer" onClick={()=>event('admissions_maps_click')} className="inline-block mt-4 underline font-bold">View on Google Maps ↗</a>
        </div>
        <div className="rounded-2xl border border-[#ebdbb8] p-6 bg-[#fff5d9]">
          <h2 className="text-xl font-bold">Know a Commerce student?</h2>
          <p className="mt-2 leading-7">Send them a free demo invitation. They choose whether to enquire. The link carries no student or family details.</p>
          <div className="flex flex-wrap gap-5 mt-4 font-bold"><a className="underline" href={share} onClick={()=>event('admissions_invite_open')} data-ssc-contact-tracked="true" target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
          <button className="underline" onClick={copyInvite} type="button">Copy invitation</button></div>
          <p role="status" className="break-all text-sm mt-2">{copied}</p>
        </div>
      </section>
      <section className="mt-10"><h2 className="text-2xl font-bold">Frequently asked questions</h2><div className="mt-4 space-y-3">{[["Where is tuition available?","Home tuition in Mehsana depends on travel and timing. Ask about online options too. Confirm a time and location before travelling."],["Is it free to request a demo?","Yes. Requesting a demo does not require payment or an admission commitment."],["Which subjects does Smit Sir teach?","This campaign focuses on Economics and Business Studies. Accountancy workbooks are separate free study resources."],["How do parents book?","Submit the enquiry with a parent or guardian contact number or message Smit Sir on WhatsApp. A demo time is confirmed separately."]].map(([q,a])=><details key={q} className="bg-white border border-[#d8e3dc] rounded-xl p-4"><summary className="font-semibold cursor-pointer">{q}</summary><p className="mt-3 leading-7">{a}</p></details>)}</div></section>
    </section>
  </main>;
}
