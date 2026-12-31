import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { bookPrices, offerEnds } from '../../data/premiumBookOffer';
import { shelf, demos, totalPages } from '../../data/premiumShelf';
import { useLanguage } from '../../i18n/LanguageContext';

const displayBooks=['micro-5','bst-4','micro-6'].map(id=>shelf.find(b=>b.id===id)).filter(Boolean);

export default function HomeEditions() {
  const {isGujarati:gu}=useLanguage();
  const t=(en,gj)=>gu?gj:en;
  const [price,setPrice]=useState(()=>bookPrices());
  useEffect(()=>{
    const sync=()=>setPrice(bookPrices());
    const left=offerEnds-Date.now();
    const timer=left>=0 && left<2147483646 ? setTimeout(sync,left+1):null;
    window.addEventListener('focus',sync);
    return ()=>{clearTimeout(timer);window.removeEventListener('focus',sync)};
  },[]);
  return <section className="ss-editions" aria-labelledby="edition-title" data-no-translate="true" lang={gu?'gu':'en'}>
    <div className="edition-art" aria-hidden="true">
      {displayBooks.map(book=><img key={book.id} src={book.cover} width="816" height="1154" loading="lazy" decoding="async" alt=""/>)}
    </div>
    <div className="edition-copy">
      <p className="ssc-home-eyebrow"><span className="ink-stroke"/>PremiumBooks · CBSE · English</p>
      <h2 id="edition-title">{t('From the first example to the exam answer.','પ્રથમ ઉદાહરણથી પરીક્ષાના જવાબ સુધી.')}</h2>
      <p>{t('Use the free notes for a quick recap. For a closer look, follow a worked example, try a case study and check your answer against the solution.','ઝડપી પુનરાવર્તન માટે મફત નોટ્સ વાંચો. વધુ અભ્યાસ માટે ઉદાહરણ સમજો, કેસ સ્ટડી ઉકેલો અને ઉકેલ સાથે તમારો જવાબ તપાસો.')}</p>
      <p>{t('Class 11 Microeconomics and Class 12 Business Studies','ધોરણ 11 સૂક્ષ્મ અર્થશાસ્ત્ર અને ધોરણ 12 બિઝનેસ સ્ટડીઝ')} · {totalPages} {t('pages across','પાનાં, કુલ')} {shelf.length} {t('books','પુસ્તકો')}</p>
      <div className="edition-price">
        <span><strong>₹{price.chapter.toLocaleString('en-IN')}</strong> {t('one paid chapter','એક પ્રકરણ')}</span>
        <span><strong>₹{price.collection.toLocaleString('en-IN')}</strong> {t('all','તમામ')} {shelf.length} {t('books','પુસ્તકો')}</span>
      </div>
      <div className="edition-links">
        <Link to="/premium">{t('Explore PremiumBooks','PremiumBooks જુઓ')} <ArrowRight size={17}/></Link>
        <a href={demos.find(book=>book.id==='bst-2')?.demo} target="_blank" rel="noopener noreferrer">{t('Read a full chapter free','આખું પ્રકરણ મફત વાંચો')} <ArrowUpRight size={16}/></a>
      </div>
    </div>
  </section>;
}
