const books = [
  {
    "n": 1,
    "title": "Business, Trade and Commerce",
    "pages": 53,
    "demo": "/premium/demos/cbse-11-bst-chapter-01.pdf"
  },
  {
    "n": 2,
    "title": "Forms of Business Organisation",
    "pages": 56,
    "demo": null
  },
  {
    "n": 3,
    "title": "Private, Public and Global Enterprises",
    "pages": 50,
    "demo": null
  },
  {
    "n": 4,
    "title": "Business Services",
    "pages": 60,
    "demo": null
  },
  {
    "n": 5,
    "title": "Emerging Modes of Business",
    "pages": 46,
    "demo": null
  },
  {
    "n": 6,
    "title": "Social Responsibilities of Business and Business Ethics",
    "pages": 52,
    "demo": null
  },
  {
    "n": 7,
    "title": "Formation of a Company",
    "pages": 41,
    "demo": null
  },
  {
    "n": 8,
    "title": "Sources of Business Finance",
    "pages": 55,
    "demo": "/premium/demos/cbse-11-bst-chapter-08.pdf"
  },
  {
    "n": 9,
    "title": "Small Business and Enterprises",
    "pages": 57,
    "demo": null
  },
  {
    "n": 10,
    "title": "Internal Trade",
    "pages": 61,
    "demo": null
  },
  {
    "n": 11,
    "title": "International Business",
    "pages": 63,
    "demo": null
  }
];
const enquiry = chapter => 'https://wa.me/916353709585?text=' + encodeURIComponent('Hello Smit Sir, I would like to enquire about CBSE Class 11 Business Studies PremiumBooks' + (chapter ? ' Chapter ' + chapter : ' (complete collection)') + '.');

export default function Class11BstPreview() {
  return <section className="pb-shell pb-section" id="class11-business-studies" aria-labelledby="bst11-heading">
    <div className="pb-small">NEW · CBSE CLASS 11 · ENGLISH MEDIUM</div>
    <h2 id="bst11-heading">Business Studies PremiumBooks</h2>
    <p className="pb-muted">11 complete chapter workbooks · 594 pages · NCERT chapter numbering · Detailed illustrated explanations, case studies, original practice and solutions.</p>
    <div style={{background:'#e7f2ea',borderRadius:18,padding:'clamp(16px,4vw,28px)',color:'#143e35',marginBlock:20}}>
      <strong>Read two complete chapters free — 108 pages.</strong>
      <p style={{marginBlock:8}}>No sign-in needed for either sample. For the nine remaining premium chapters, contact Smit Sir for availability and purchase assistance. Online checkout for this new set is not enabled yet.</p>
      <div style={{display:'flex',flexWrap:'wrap',gap:12}}>
        {books.filter(b=>b.demo).map(b=><a className="pb-button" key={b.n} href={b.demo} target="_blank" rel="noopener noreferrer">Read Ch {b.n} free · {b.pages} pages</a>)}
        <a className="pb-link" href={enquiry()} target="_blank" rel="noopener noreferrer">Enquire about the complete set</a>
      </div>
    </div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))',gap:12}}>
      {books.map(b=><article key={b.n} style={{border:'1px solid #d5ded4',borderRadius:14,padding:16,background:'#fffdf6',color:'#143e35',display:'flex',flexDirection:'column',gap:8}}>
        <div className="pb-small">CHAPTER {String(b.n).padStart(2,'0')} · {b.pages} PAGES</div>
        <strong>{b.title}</strong>
        <a className="pb-link" style={{marginTop:'auto'}} href={b.demo||enquiry(b.n)} target="_blank" rel="noopener noreferrer">{b.demo?'Open free full PDF':'Premium · Enquire'}</a>
      </article>)}
    </div>
  </section>;
}
