import { FileText, MessageCircle, LockKeyhole } from 'lucide-react';
import { localTuitionService } from '../../data/localTuitionService';
import { trackWhatsAppEnquiry } from '../ui/WhatsAppButton';

const packs = [
  { medium: 'English Medium', classLevel: '11', chapters: 15, pages: 687, bonus: 'Includes an 80-page examination practice workbook.' },
  { medium: 'English Medium', classLevel: '12', chapters: 13, pages: 595 },
  { medium: 'Gujarati Medium', classLevel: '11', chapters: 15, pages: 260 },
  { medium: 'Gujarati Medium', classLevel: '12', chapters: 13, pages: 237 },
];
const phone = localTuitionService.phone.replace(/\D/g, '');
export function spccEnquiryUrl(selection) {
  return 'https://wa.me/' + phone + '?text=' + encodeURIComponent('Hello Smit Sir! I am interested in the GSEB SPCC Premium Notes — ' + selection + '. Please share the price, sample and payment/delivery details.');
}
export default function SpccPremiumCatalogue({ classLevel, placement = 'premium', pathname = '/premium' }) {
  const visible = classLevel ? packs.filter(pack => pack.classLevel === String(classLevel)) : packs;
  const bundleClass = classLevel ? 'Class ' + classLevel : 'Class 11 + 12';
  return (
    <section id="spcc-premium" tabIndex={-1} aria-label="GSEB SPCC premium notes" className="rounded-[1.75rem] p-5 sm:p-7 my-7" style={{ background: '#fffaf0', border: '1px solid #e5ddcf' }}>
      <span className="inline-flex items-center gap-2 text-xs font-black tracking-wider" style={{ color: '#805a14' }}><LockKeyhole size={15} aria-hidden="true" /> PREMIUM PDF COLLECTION</span>
      <h2 className="text-2xl sm:text-3xl font-black mt-2" style={{ color: '#14213d' }}>GSEB SPCC — {bundleClass}</h2>
      <p className="mt-2 text-sm leading-6" style={{ color: 'var(--muted)' }}>Secretarial Practice &amp; Commercial Correspondence. Chapter-wise premium notebook notes in English and Gujarati, with detailed theory, model letters, exam-oriented questions and revision support.</p>
      <p className="mt-3 text-sm font-semibold leading-6" style={{ color: '#805a14' }}>Separate purchase through WhatsApp. These packs are not included in ₹999 Complete Commerce. Confirm the price, sample and delivery before paying.</p>
      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        {visible.map(pack => {
          const selection = 'Class ' + pack.classLevel + ', ' + pack.medium;
          return <article key={selection} className="rounded-2xl p-4 flex flex-col gap-3" style={{ background: '#fff', border: '1px solid #e5ddcf' }}>
            <div className="flex items-center gap-3"><FileText size={24} aria-hidden="true" style={{ color: '#8b6418' }} /><div><h3 className="font-black text-lg" style={{ color: '#14213d' }}>Class {pack.classLevel} — {pack.medium}</h3><p className="text-sm" style={{ color: '#665e52' }}>{pack.chapters} chapters · {pack.pages} pages</p></div></div>
            {pack.bonus && <p className="text-sm" style={{ color: '#665e52' }}>{pack.bonus}</p>}
            <a href={spccEnquiryUrl(selection)} target="_blank" rel="noopener noreferrer" data-ssc-contact-tracked="true" onClick={() => trackWhatsAppEnquiry('spcc-' + placement + '-' + pack.classLevel + '-' + pack.medium, pathname)} className="inline-flex justify-center items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white mt-auto" style={{ background: '#087C49' }} aria-label={'Request price and sample for ' + selection + ' SPCC premium notes on WhatsApp (opens in a new tab)'}><MessageCircle size={18} aria-hidden="true" /> Request price &amp; sample</a>
          </article>;
        })}
      </div>
      {!classLevel && <div className="flex flex-wrap gap-3 mt-5">
        {['English Medium', 'Gujarati Medium'].map(medium => <a key={medium} href={spccEnquiryUrl('Class 11 + 12 bundle, ' + medium)} target="_blank" rel="noopener noreferrer" data-ssc-contact-tracked="true" onClick={() => trackWhatsAppEnquiry('spcc-bundle-' + medium, pathname)} className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold" style={{ color: '#087C49', border: '1px solid #087C49' }}><MessageCircle size={16} aria-hidden="true" /> Enquire for both classes · {medium}</a>)}
      </div>}
      <p className="text-xs leading-5 mt-4" style={{ color: '#665e52' }}>Separate WhatsApp purchase; price and delivery confirmed by Smit Sir before payment. PDFs are delivered privately after purchase, not as public downloads. Not included in automatic website checkout. Existing free notes remain free.</p>
    </section>
  );
}
