import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Download, FileText } from 'lucide-react';
import { getHubPdfUrl } from '../../data/seoMaterials';

const heading = { fontFamily: 'var(--font-serif)', color: 'var(--ink)' };
const muted = { color: 'var(--muted)' };
const gold = { color: 'var(--gold)' };

function PdfActions({ url, title, full = false }) {
  return <div className="flex flex-wrap gap-3">
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={'Open ' + title}
       className={(full ? 'btn-primary' : 'btn-outline-ink') + ' inline-flex items-center justify-center gap-2'}>
      <FileText size={17} aria-hidden="true" />{full ? 'Open full notebook' : 'Open PDF'}
    </a>
    <a href={url} download aria-label={'Download ' + title}
       className={(full ? 'btn-outline-ink' : 'btn-primary') + ' inline-flex items-center justify-center gap-2'}>
      <Download size={17} aria-hidden="true" />{full ? 'Download full PDF' : 'Download PDF'}
    </a>
  </div>;
}

export function NotebookLessons({ material }) {
  const url = getHubPdfUrl(material);
  if (!url || !material.notebook?.lessons?.length) return null;
  return <details className="mt-5 border-y py-3" style={{ borderColor: 'var(--border-soft)' }}>
    <summary className="cursor-pointer font-semibold text-sm" style={{ color: 'var(--ink)' }}>
      Jump to a lesson · {material.notebook.lessons.length} pages
    </summary>
    <ol className="mt-2">
      {material.notebook.lessons.map(lesson => (
        <li key={lesson.page}>
          <a className="flex items-baseline justify-between gap-3 py-2 text-sm leading-relaxed hover:underline"
             style={muted} href={url + '#page=' + lesson.page} target="_blank" rel="noopener noreferrer">
            <span>{lesson.title}</span><span className="shrink-0 font-semibold" style={gold}>p. {lesson.page}</span>
          </a>
        </li>
      ))}
    </ol>
  </details>;
}

export default function NotebookCollection({ hub, materials }) {
  const full = hub.fullNotebook;
  const bst = hub.id === 'class-12-business-studies';
  const prefix = bst ? 'bst' : 'ied';
  const unitLabel = bst ? 'Units' : 'Unit';
  const total = hub.units.reduce((sum, unit) => sum + unit.marks, 0);
  return <>
    <section className="grid gap-5 lg:grid-cols-[1.25fr_1fr] mb-10" aria-label="Complete notebook and unit list">
      <article className="card-paper p-5 sm:p-7">
        <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase" style={gold}>
          <BookOpen size={17} aria-hidden="true" /> {bst ? 'Parts A and B' : 'Part B'} · {full.pages} pages
        </div>
        <h2 className="text-3xl mt-3" style={heading}>Complete {bst ? 'BST' : 'IED'} notebook</h2>
        <p className="mt-3 mb-5 leading-relaxed" style={muted}>{full.label} Use the clickable contents on page 2 to move between chapters.</p>
        <PdfActions url={full.pdf} title={full.title} full />
      </article>
      <nav className="card-paper p-5 sm:p-7" aria-label="Jump to a CBSE unit">
        <div className="eyebrow">CBSE 2026–27 · {total} marks</div>
        <h2 className="text-2xl mt-2 mb-3" style={heading}>Choose {bst ? 'a unit group' : 'a unit'}</h2>
        {hub.units.map(unit => <a key={unit.number} href={'#' + prefix + '-unit-' + unit.number}
          className="flex items-center justify-between gap-3 py-3 border-t text-sm hover:underline"
          style={{ color: 'var(--ink)', borderColor: 'var(--border-soft)' }}>
          <span><strong>{unitLabel} {unit.number}</strong> · {unit.title}</span>
          <span className="shrink-0 font-semibold" style={gold}>{unit.marks} marks</span>
        </a>)}
      </nav>
    </section>
    {hub.units.map(unit => (
      <section key={unit.number} id={prefix + '-unit-' + unit.number} aria-labelledby={prefix + '-title-' + unit.number}
        className="mb-10" style={{ scrollMarginTop: '7rem' }}>
        <span className="eyebrow">{unitLabel} {unit.number} · {unit.marks} marks</span>
        <h2 className="text-2xl sm:text-3xl mt-2 mb-5" style={heading} id={prefix + '-title-' + unit.number}>{unit.title}</h2>
        <div className="grid gap-5 lg:grid-cols-2 items-start">
          {materials.filter(material => (material.notebook?.group ?? material.unit) === unit.number).map(material => (
            <article key={material.id} className="card-paper p-5 sm:p-6 min-w-0">
              <p className="text-xs font-semibold tracking-wide" style={gold}>
                {bst ? 'Chapter' : 'Topic'} {material.chapterNumber} · {material.notebook.range} · {material.pages} pages
              </p>
              <h3 className="text-xl sm:text-2xl leading-snug mt-2" style={heading}>
                <Link to={material.seo_path}>{material.chapter}</Link>
              </h3>
              <p className="mt-3 mb-5 text-sm leading-6" style={muted}>{material.summary}</p>
              {getHubPdfUrl(material) && <PdfActions url={getHubPdfUrl(material)} title={material.chapter} />}
              <NotebookLessons material={material} />
              <Link to={material.seo_path} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold" style={gold}>
                Study guide, MCQs and answers <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    ))}
  </>;
}
