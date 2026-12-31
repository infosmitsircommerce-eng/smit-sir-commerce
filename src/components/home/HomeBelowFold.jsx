import { Link } from "react-router-dom";
import { ArrowRight, CirclePlay } from "lucide-react";
import teacherPhoto from "../../assets/teacher-photo-opt.jpg";
import { localTuitionService } from "../../data/localTuitionService";

export default function HomeBelowFold() {
  return (
    <div className="ssc-home-refined ssc-home-below">
      <div className="ssc-home-shell">
        <section className="ssc-home-teacher section-light" aria-labelledby="home-teacher-heading">
          <div className="ss-portrait"><img src={teacherPhoto} alt="Smit Thaker, Commerce teacher in Mehsana" width="594" height="700" loading="lazy" decoding="async" /></div>
          <div>
            <p className="ssc-home-eyebrow">MEHSANA · IN PERSON &amp; ONLINE</p>
            <h2 id="home-teacher-heading">Meet Smit Sir</h2>
            <p>What does a ₹40 decision at the market have to do with Economics? That’s how Smit Thaker teaches. Start with a choice you recognise, name the concept, then put it into exam language.</p>
            <p>For Class 11 and 12 Economics, Business Studies and Entrepreneurship, try a demo lesson and ask about timings and fees before you enrol.</p>
            <div className="ssc-home-teacher-actions">
              <Link className="ssc-home-primary" to="/book-demo">Request a free demo <ArrowRight size={17} aria-hidden="true" /></Link>
              <a className="ss-watch" href="https://www.instagram.com/reel/DhSweCgS2KI/" target="_blank" rel="noopener noreferrer"><CirclePlay size={20} aria-hidden="true" /> Watch an Economics lesson</a>
              <Link to="/about">About Smit Sir <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section className="ssc-home-help section-light" aria-labelledby="home-help-heading">
          <div>
            <h2 id="home-help-heading">Need help choosing a resource?</h2>
            <p>Tell us your board, class, medium and subject. We’ll help you find the right notes or a tuition option.</p>
            <Link to="/commerce-coaching-mehsana">Tuition in Mehsana <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link to="/contact">Contact Smit Sir <ArrowRight size={17} aria-hidden="true" /></Link>
            <a href={`tel:${localTuitionService.phone}`}>{localTuitionService.phoneLabel}</a>
          </div>
          <div>
            <h3>Before you start</h3>
            <p>Free PDFs open without an account. You can read three complete PremiumBooks chapters before buying. Ask us separately about Gujarati SPCC notes.</p>
            <Link to="/faq">Read common questions <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>

      </div>
    </div>
  );
}
