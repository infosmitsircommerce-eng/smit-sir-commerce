import { useState } from 'react';
import { trackEvent } from '../../lib/analytics';

const lessons = [
  ['11 · Statistics for Economics','Which typical value would you use?', 'Four lunches cost ₹20, ₹25, ₹25 and ₹130. Find the median.', '₹25. The middle two amounts are ₹25 each. The mean is ₹50 because the most expensive lunch pulls it up.'],
  ['11 · Accountancy','The shop buys a printer','The business pays ₹6,000 in cash for a printer for office use. Does total capital change?', 'No. Debit Office Equipment ₹6,000 and credit Cash ₹6,000. One asset rises as the other falls.'],
  ['11 · Business Studies','Which form of business?', 'A seller runs her own stall, takes every decision and is personally responsible for all debts. Which form does this suggest?', 'Sole proprietorship. The clues are individual ownership, direct control and unlimited liability.'],
  ['12 · Macroeconomics','Avoid double counting','A mill buys wheat for ₹50 and sells flour for ₹85. There are no other intermediate inputs. How much value does the mill add?', '₹35. Deduct intermediate consumption from output. The ₹50 of wheat is already included in the flour.'],
  ['12 · Indian Economic Development','What does training build?', 'An employer trains machine operators to reduce errors. Identify the source of human capital formation.', 'On-the-job training. Workers gain knowledge and skills that can raise productivity.'],
  ['12 · Accountancy','Can profit rise while the margin falls?', 'Profit rises from ₹10 to ₹12 as sales rise from ₹100 to ₹150. What happens to the profit margin?', 'It falls from 10% to 8%. Sales grew faster than profit. That is a fall of two percentage points.'],
];

export default function SubjectSampler() {
  const [index, choose] = useState(0);
  const [label, title, question, answer] = lessons[index];
  const record = (action, n=index) => void trackEvent('pb_subject_' + action,{subject:lessons[n][0]});
  const contact = 'https://wa.me/916353709585?text=' + encodeURIComponent('Hello Smit Sir, please let me know about the PremiumBooks practice workbook for Class ' + label + '.');
  return <section className="pb-shell pb-section" id="subject-preview" aria-labelledby="sample-heading">
    <div className="pb-small">Practice workbooks · Preview</div>
    <h2 id="sample-heading">Try another subject.</h2>
    <p className="pb-muted">These six CBSE practice workbooks are separate from the 25-book collection. Try a question here before you enquire.</p>
    <div style={{background:'#e7f2ea',borderRadius:22,padding:'clamp(16px,4vw,34px)',marginTop:18,color:'#143e35'}}>
      <label style={{fontWeight:700}}>Choose class and subject
        <select id="sample-subject" style={{display:'block',width:'100%',maxWidth:440,marginTop:8,border:'1px solid #79998a',borderRadius:12,padding:12,background:'#fff',color:'#12372d',fontSize:16}}
          value={index} onChange={e=>{const n=Number(e.target.value);choose(n);record('select',n)}}>
          {lessons.map(([text],n)=><option value={n} key={text}>{text}</option>)}
        </select>
      </label>
      <div key={label} style={{maxWidth:680}} aria-live="polite">
        <h3 style={{marginTop:24,fontSize:'1.4rem'}}>{title}</h3>
        <p style={{marginBlock:12}}>{question}</p>
        <details onToggle={e=>{if(e.currentTarget.open)record('answer')}} style={{padding:16,background:'#fffdf6',borderRadius:12}}>
          <summary style={{cursor:'pointer',fontWeight:700}}>Check the answer</summary>
          <p style={{marginTop:10}}>{answer}</p>
        </details>
        <a className="pb-link" style={{display:'inline-block',marginTop:20}} href={contact} target="_blank" rel="noopener noreferrer"
          data-ssc-contact-tracked="true" onClick={()=>record('enquiry')}>Ask about this workbook ↗</a>
      </div>
    </div>
  </section>;
}
