import { Link } from "react-router-dom";
import { ArrowRight, CirclePlay, ArrowUpRight, Star } from "lucide-react";
import teacherPhoto from "../../assets/teacher-photo-opt.jpg";
import { localTuitionService } from "../../data/localTuitionService";
import WhatsAppButton from "../ui/WhatsAppButton";
import { trackEvent } from "../../lib/analytics";
import { useLanguage } from "../../i18n/LanguageContext";

export default function HomeBelowFold() {
  const {isGujarati:gu}=useLanguage();
  const t=(en,gj)=>gu?gj:en;
  return (
    <div className="ssc-home-refined ssc-home-below" data-no-translate="true" lang={gu?'gu':'en'}>
      <div className="ssc-home-shell">
        <section id="meet-smit" className="ssc-home-teacher section-light" aria-labelledby="home-teacher-heading">
          <div className="ss-portrait"><img src={teacherPhoto} alt="Smit Thaker, Commerce teacher in Mehsana" width="594" height="700" loading="lazy" decoding="async" /></div>
          <div>
            <p className="ssc-home-eyebrow">{t("Mehsana · In person & online","મહેસાણા · રૂબરૂ અને ઑનલાઇન")}</p>
            <h2 id="home-teacher-heading">{t("Meet Smit Sir","સ્મિત સરને મળો")}</h2>
            <p>{t("Bring one question you’re stuck on to a free demo. Ask Smit Thaker how to explain it with an everyday example and turn that example into an exam answer.","જે પ્રશ્નમાં મુશ્કેલી પડે છે તે મફત ડેમોમાં લઈને આવો. સ્મિત ઠાકરને પૂછો કે રોજિંદા ઉદાહરણથી તે કેવી રીતે સમજી શકાય અને પરીક્ષામાં તેનો જવાબ કેવી રીતે લખાય.")}</p>
            <p>{t("Classes 11 & 12 · Economics, Business Studies and Entrepreneurship","ધોરણ 11 અને 12 · અર્થશાસ્ત્ર, બિઝનેસ સ્ટડીઝ અને ઉદ્યોગસાહસિકતા")}</p>
            <div className="ssc-home-teacher-actions">
              <Link className="ssc-home-primary" to="/book-demo" onClick={()=>void trackEvent("home_demo_click",{placement:"home"})}>{t("Request a free demo","મફત ડેમો માગો")} <ArrowRight size={17} aria-hidden="true" /></Link>
              <WhatsAppButton inline />
              <a className="ss-watch" href="https://www.instagram.com/reel/DhSweCgS2KI/" target="_blank" rel="noopener noreferrer"><CirclePlay size={19} aria-hidden="true" /> {t('Watch a lesson','પાઠ જુઓ')}</a>
            </div>
          </div>
          <aside className="ss-reviews" aria-label={t('Google reviews of Smit Sir Commerce Classes','ક્લાસના Google રિવ્યૂ')}>
            <div><Star size={24} aria-hidden="true" fill="currentColor"/><strong>4.9</strong><span>/ 5</span></div>
            <b>{t('9 Google reviews of the classes','ક્લાસના 9 Google રિવ્યૂ')}</b>
            <p>{t('Reviewers mention clear examples and patience with questions.','રિવ્યૂમાં સરળ ઉદાહરણો અને પ્રશ્નોના ધીરજથી મળતા જવાબોનો ઉલ્લેખ છે.')}</p>
            <small>{t('Checked 31 Dec 2026','31 ડિસે. 2026ના રોજ તપાસ્યું')}</small>
            <a href={localTuitionService.mapsUrl} rel="noopener noreferrer" target="_blank">{t('Read reviews on Google','Google પર રિવ્યૂ વાંચો')} <ArrowUpRight size={16} aria-hidden="true"/></a>
          </aside>
        </section>
        <nav className="ssc-home-support-links ss-info" aria-label={t("Tuition and help","ટ્યુશન અને મદદ")}>
          <Link to="/about">{t("About Smit Sir","સ્મિત સર વિશે")}</Link>
          <Link to="/commerce-coaching-mehsana">{t("Tuition in Mehsana","મહેસાણામાં ટ્યુશન")}</Link>
          <Link to="/admissions-2027-28">{t("2027–28 admissions","2027–28 પ્રવેશ")}</Link>
          <Link to="/faq">{t("Common questions","સામાન્ય પ્રશ્નો")}</Link>
          <Link to="/contact">{t("Contact","સંપર્ક")}</Link>
          <a href={'tel:'+localTuitionService.phone}>{localTuitionService.phoneLabel}</a>
        </nav>
      </div>
    </div>
  );
}
