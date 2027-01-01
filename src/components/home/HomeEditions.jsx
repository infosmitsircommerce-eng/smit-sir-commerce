import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { bookPrices, offerEnds } from '../../data/premiumBookOffer';
import { shelf, demos, totalPages } from '../../data/premiumShelf';
import { useLanguage } from '../../i18n/LanguageContext';
import { trackEvent } from '../../lib/analytics';

const samples = [
  ['micro-1', '/materials/cbse/class-11/microeconomics/chapter-01-economics-and-economy.pdf?v=20261224'],
  ['bst-2', '/materials/cbse/class-12/business-studies/2026-27/chapter-02-principles-of-management.pdf'],
  ['bst11-1', '/materials/cbse/class-11/business-studies/01-business-trade-and-commerce.pdf']
].map(([id,notes])=>({book:demos.find(b=>b.id===id),notes})).filter(s=>s.book?.demo);
const money=n=>'₹'+n.toLocaleString('en-IN');

export default function HomeEditions() {
  const {isGujarati:gu}=useLanguage();
  const t=(en,gj)=>gu?gj:en;
  const [choice,choose]=useState(Math.max(0,samples.findIndex(s=>s.book.id==='bst11-1')));
  const [price,setPrice]=useState(()=>bookPrices());
  useEffect(()=>{
    const sync=()=>setPrice(bookPrices());
    const left=offerEnds-Date.now();
    const timer=left>=0 && left<2147483646 ? setTimeout(sync,left+1):null;
    window.addEventListener('focus',sync);
    return ()=>{clearTimeout(timer);window.removeEventListener('focus',sync)};
  },[]);
  if(!samples.length)return null;
  const {book,notes}=samples[choice];
  const difference=4*price.chapter-price.collection;
  const log=type=>void trackEvent('home_sample_open',{placement:'compare',chapter:book.id,edition:type});
  return <section className="ss-editions" id="compare-books" aria-labelledby="edition-title" data-no-translate="true" lang={gu?'gu':'en'}>
    <div className="edition-copy">
      <p className="ssc-home-eyebrow"><span className="ink-stroke"/>PremiumBooks · CBSE · English</p>
      <h2 id="edition-title">{t('One chapter. Two ways to study.','એક પ્રકરણ, અભ્યાસની બે રીત.')}</h2>
      <p>{t('Use the free notes for a quick revision. Open the full PremiumBook to work through examples, practise questions and check the solutions.','ઝડપી પુનરાવર્તન માટે મફત નોટ્સ વાંચો. ઉદાહરણો, પ્રશ્નો અને ઉકેલો માટે આખું PremiumBook ખોલો.')}</p>
      <div className="edition-tabs" role="group" aria-label={t('Choose a chapter to compare','પ્રકરણ પસંદ કરો')}>
        {samples.map(({book:b},i)=><button key={b.id} type="button" aria-pressed={i===choice} onClick={()=>choose(i)}>
          {b.subject==='micro'?t('11 · Economics','11 · અર્થશાસ્ત્ર'):b.subject==='bst11'?t('11 · Business Studies','11 · બિઝનેસ સ્ટડીઝ'):t('12 · Business Studies','12 · બિઝનેસ સ્ટડીઝ')}
        </button>)}
      </div>
      <div className="edition-demo" aria-live="polite">
        <strong>{book.title}</strong>
        <div className="edition-links">
          <a href={notes} onClick={()=>log('standard')} target="_blank" rel="noopener noreferrer">{t('Free notes','મફત નોટ્સ')} <ArrowUpRight size={16}/></a>
          <a href={book.demo} onClick={()=>log('premium')} target="_blank" rel="noopener noreferrer">{t('Free Premium sample','મફત Premium નમૂનો')} · {book.pages} {t('pages','પાનાં')} <ArrowUpRight size={16}/></a>
        </div>
      </div>
    </div>
    <div className="edition-art" aria-hidden="true">
      {['micro-5','bst-4',book.id].map(id=><img key={id} src={'/bookshelf/'+id+'.webp'} width="816" height="1154" loading="lazy" decoding="async" alt=""/>)}
    </div>
    <div className="edition-decision">
      <div>
        <div className="edition-price">
          <span><strong>{money(price.chapter)}</strong> {t('per paid chapter','પ્રતિ પ્રકરણ')}</span>
          <span><strong>{money(price.collection)}</strong> {t('all','તમામ')} {shelf.length} {t('books','પુસ્તકો')}</span>
        </div>
        <p>{t('Class 11 Microeconomics + Class 11 & 12 Business Studies','ધોરણ 11 સૂક્ષ્મ અર્થશાસ્ત્ર + ધોરણ 11 અને 12 બિઝનેસ સ્ટડીઝ')} · {totalPages} {t('pages','પાનાં')} · {demos.length} {t('free samples included','મફત નમૂના સામેલ')}</p>
        {difference>0 && <p>{t('Need four paid chapters? The collection saves you ','ચાર પ્રકરણ ખરીદવાં છે? આખા સંગ્રહ પર ')}<b>{money(difference)}</b>{t(' compared with buying them separately.','ની બચત થાય છે.')}</p>}
      </div>
      <Link to="/premium?subject=bst11#chapters">{t('Explore PremiumBooks','PremiumBooks જુઓ')} <ArrowRight size={17}/></Link>
    </div>
  </section>;
}
