import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import teacherPhoto from "../../assets/teacher-photo-opt.jpg";
import { localTuitionService } from "../../data/localTuitionService";

export default function HomeBelowFold() {
  return (
    <div className="ssc-home-refined ssc-home-below">
      <div className="ssc-home-shell">
        <section className="ssc-home-teacher section-light" aria-labelledby="home-teacher-heading">
          <img src={teacherPhoto} alt="Smit Thaker, Commerce teacher in Mehsana" width="594" height="700" loading="lazy" decoding="async" />
          <div>
            <p className="ssc-home-eyebrow">YOUR COMMERCE TEACHER</p>
            <h2 id="home-teacher-heading">Meet Smit Sir</h2>
            <p>Smit Thaker teaches Economics, Business Studies and Entrepreneurship, with a focus on clear explanations, practice and exam preparation.</p>
            <p>Students and parents can enquire about Class 11 and 12 tuition in Mehsana or online support. Timings, fees and availability are confirmed before you join.</p>
            <div className="ssc-home-teacher-actions">
              <Link className="ssc-home-primary" to="/commerce-coaching-mehsana">Tuition &amp; free demo details <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link to="/about">About Smit Sir <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section className="ssc-home-help section-light" aria-labelledby="home-help-heading">
          <div>
            <h2 id="home-help-heading">Need help choosing a resource?</h2>
            <p>Share your board, class, medium and subject so we can point you to the right material.</p>
            <Link to="/contact">Contact Smit Sir <ArrowRight size={17} aria-hidden="true" /></Link>
            <a href={`tel:${localTuitionService.phone}`}>{localTuitionService.phoneLabel}</a>
          </div>
          <div>
            <h3>Before you start</h3>
            <p>Free PDFs open without an account. Premium products show their own price and access details; Gujarati SPCC notes are available by enquiry.</p>
            <Link to="/faq">Read common questions <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>

        <p className="ssc-home-social-note">Commerce through real-life examples: <a href="https://www.instagram.com/reel/DhSweCgS2KI/" target="_blank" rel="noopener noreferrer">Watch Smit Sir’s Economics reel on Instagram <ExternalLink size={14} aria-hidden="true" /></a></p>
      </div>
    </div>
  );
}
