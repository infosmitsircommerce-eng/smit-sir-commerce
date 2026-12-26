import { Link } from 'react-router-dom';
import SEO from '../ui/SEO';
import { PREPARING_PREMIUM_LIBRARIES } from '../../data/premiumPublication';

export default function PreparingPremiumLibrary({ productId, chapters }) {
  const library = PREPARING_PREMIUM_LIBRARIES[productId];
  return (
    <div className="page-container max-w-5xl py-10 sm:py-14">
      <SEO title={`${library.title} Premium — In Preparation`} description={`See the planned ${library.title} Premium catalogue and use the available free resources. Protected PDFs are in preparation.`} path={library.path} />
      <nav aria-label="Breadcrumb" className="text-sm"><Link to="/">Home</Link> / <Link to="/premium">Premium</Link> / {library.title}</nav>
      <section className="card-paper p-6 sm:p-9 mt-6">
        <p className="text-xs font-bold tracking-wider" style={{ color: '#805a14' }}>PREMIUM PDFs · IN PREPARATION</p>
        <h1 className="text-3xl sm:text-5xl mt-3" style={{ fontFamily: 'var(--font-serif)', color: '#14213d' }}>{library.title}</h1>
        <p className="mt-3 text-sm font-semibold">{library.medium}</p>
        <p className="mt-5 leading-7">The protected PDFs in this catalogue are being prepared. They are not available to download today, including with Complete Commerce access. Published page counts and download buttons will appear after the files are checked.</p>
        <h2 className="text-xl font-bold mt-7">Study with the available free resources</h2>
        <div className="flex flex-wrap gap-3 mt-4">
          {library.freeResources.map(resource => <a key={resource.href} href={resource.href} className="btn-primary">{resource.label}</a>)}
          <Link to="/quizzes" className="btn-secondary">Open chapter practice</Link>
        </div>
      </section>
      <section className="mt-10" aria-labelledby="planned-chapters-title">
        <h2 id="planned-chapters-title" className="text-2xl font-bold">Planned chapter coverage</h2>
        <p className="mt-3 leading-7" style={{ color: 'var(--muted)' }}>This is a catalogue of work in preparation. It does not represent a downloadable book or a promised release date.</p>
        <ol className="grid sm:grid-cols-2 gap-3 mt-5">
          {chapters.map(chapter => <li key={chapter.resourceKey} id={chapter.resourceKey} className="card-paper p-4"><strong>{chapter.part ? `Part ${chapter.part} · ` : ''}Chapter {chapter.chapterNumber}: {chapter.title}</strong><span className="block mt-2 text-sm" style={{ color: '#805a14' }}>In preparation</span></li>)}
        </ol>
      </section>
      <p className="mt-9 leading-7"><Link to="/premium" className="underline font-bold">See currently published Premium options</Link> or <Link to="/study-material" className="underline font-bold">browse free study material</Link>. You can inspect these catalogues without signing in.</p>
    </div>
  );
}
