import { gsebBusinessCase } from '../data/gsebBusinessCases.js';
import { englishLesson } from '../data/gsebEnglishPractice.js';
import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Copy, Download, ExternalLink, FileText, Loader2, Share2, ShieldCheck } from 'lucide-react';
import SEO from '../components/ui/SEO';
import { getPublishedCommerceResource } from '../lib/commerceResourceStore';
import { commerceResourceContext, resourceSeoTitle } from '../lib/commerceResourceModel';
import { gujaratiLesson, otherEdition } from '../data/gujaratiPractice.js';
import { gsebMaterials } from '../data/gsebMaterials';
import { trackEvent } from '../lib/analytics';

const BASE = 'https://www.smitsircommerce.in';

function localGsebResource(pathname) {
  const material = gsebMaterials.find((item) => item.seo_path === pathname);
  if (!material) return null;
  const lesson = gujaratiLesson(material);
  const check = englishLesson(material);
  return {
    notebookId: material.notebookId,
    lesson, counterpart: otherEdition(material,gsebMaterials),
    check, seoTitle: lesson?.title || check?.title, seoDescription: lesson?.description || check?.description,
    stage: 'school',
    title: material.title,
    board: material.board,
    classLevel: material.class_level,
    subject: material.subject,
    language: material.medium === 'gujarati' ? 'gu-IN' : 'en-IN',
    part: material.part,
    resourceType: material.type || 'Notes & PDF',
    description: material.description || `Free ${material.board} Class ${material.class_level} ${material.subject} notes for ${material.chapter}.`,
    keyTopics: material.keyTopics || [],
    notes: material.notebookId ? material.provenance : material.numericalsIncluded === false
      ? 'This free edition focuses on simple explanations and chapter formats. The detailed numerical practice edition will be kept in a separate Premium collection.'
      : '',
    isFree: material.is_free,
    fileUrl: material.file_url + (material.cacheVersion ? `?v=${material.cacheVersion}` : ""),
    pages: material.pages,
    path: material.seo_path,
    sourceLabel: 'Smit Sir Commerce',
    updatedAt: (check || lesson) ? '2027-01-01' : material.updated,
  };
}

function backPath(resource) {
  if (resource?.board === 'GSEB' && resource.language === 'gu-IN') {
    const subject = resource.part ? `${resource.subject} — Part ${resource.part}` : resource.subject;
    return '/study-material?' + new URLSearchParams({ board: resource.board, class: resource.classLevel, medium: 'gujarati', subject });
  }
  if (resource?.stage === 'college') {
    return '/study-material';
  }
  if (resource?.stage === 'competitive') {
    if (resource.exam === 'UGC NET Commerce') return '/ugc-net-commerce-notes';
    if (resource.exam === 'GSET Commerce') return '/gset-commerce-code-17-notes';
    return '/net-gset-commerce';
  }
  if (resource?.board === 'GSEB' && Number(resource?.classLevel) === 11 && resource?.subject === 'Accountancy') {
    return '/gseb-class-11-accountancy-notes';
  }
  return '/study-material';
}

export default function CommerceResourcePage() {
  const { resourceSlug } = useParams();
  const location = useLocation();
  // Public local chapters must never pass through the remote noindex loading state.
  const local = localGsebResource(location.pathname);
  const [remote, setRemote] = useState(null);
  const result = remote?.path === location.pathname ? remote : null;
  const resource = local || result?.item;
  const businessCase = gsebBusinessCase(location.pathname, resource?.notebookId);
  const state = local || result ? 'ready' : 'loading';
  const [shareNotice, setShareNotice] = useState('');

  useEffect(() => {
    let active = true;
    if (localGsebResource(location.pathname)) return;
    getPublishedCommerceResource(resourceSlug)
      .then((item) => {
        if (!active) return;
        setRemote({ path:location.pathname, item });
      })
      .catch(() => {
        if (!active) return;
        setRemote({ path:location.pathname, item:null });
      });
    return () => { active = false; };
  }, [resourceSlug, location.pathname]);

  if (state === 'loading') {
    return (
      <div className="min-h-[65vh] grid place-items-center" style={{ background: 'var(--bg-ivory)' }}>
        <SEO title="Commerce Resource" description="Loading Commerce resource." path={location.pathname} noindex />
        <div className="text-center"><Loader2 className="w-7 h-7 animate-spin mx-auto" style={{ color: 'var(--gold)' }} /><p className="text-sm mt-3" style={{ color: 'var(--muted)' }}>Loading resource…</p></div>
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="min-h-[65vh] grid place-items-center px-4" style={{ background: 'var(--bg-ivory)' }}>
        <SEO title="Commerce Resource Not Found" description="This Commerce resource is not published." path={location.pathname} noindex />
        <div className="card-paper p-8 max-w-xl text-center">
          <FileText className="w-9 h-9 mx-auto" style={{ color: 'var(--gold)' }} />
          <h1 className="text-2xl mt-4" style={{ color: 'var(--ink)' }}>This resource is not published yet.</h1>
          <p className="text-sm leading-6 mt-3" style={{ color: 'var(--muted)' }}>It may still be a draft, archived, or the link may be outdated.</p>
          <Link to="/study-material" className="btn-primary inline-flex mt-6">Open Notes & PDF Library</Link>
        </div>
      </div>
    );
  }

  if (resource.path && resource.path !== location.pathname) return <Navigate to={resource.path} replace />;

  const fileUrl = resource.fileUrl || resource.externalUrl || '';
  const source = resource.sourceLabel || (resource.isOfficial ? (resource.exam || resource.university || 'Official source') : 'Smit Sir Commerce resource library');
  const shareUrl = `${BASE}${resource.path}`;
  const shareResource = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: resource.title, text: `Free ${commerceResourceContext(resource)} notes from Smit Sir Commerce.`, url: shareUrl });
        void trackEvent('resource_share_native', { placement: 'commerce_resource_page', path: resource.path });
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareNotice('Chapter link copied');
      window.setTimeout(() => setShareNotice(''), 2200);
      void trackEvent('resource_share_copy', { placement: 'commerce_resource_page', path: resource.path });
    } catch {
      setShareNotice('Copy was blocked. Copy the address from your browser.');
    }
  };
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    '@id': `${BASE}${resource.path}#resource`,
    url: `${BASE}${resource.path}`,
    name: resource.title,
    description: resource.description,
    learningResourceType: resource.resourceType,
    educationalLevel: commerceResourceContext(resource),
    inLanguage: resource.language || 'en-IN',
    isAccessibleForFree: resource.isFree !== false,
    ...(fileUrl ? { associatedMedia: { '@type': 'MediaObject', contentUrl: fileUrl } } : {}),
    ...(resource.sourceLabel ? { publisher: { '@type': 'Organization', name: resource.sourceLabel } } : {}),
  };

  return (
    <div className="min-h-screen" lang={resource.lesson ? 'gu-IN' : undefined} style={{ background: 'var(--bg-ivory)' }}>
      <SEO
        title={resource.seoTitle || resourceSeoTitle(resource)}
        description={resource.seoDescription || resource.description}
        path={resource.path}
        type="article"
        publishedTime={resource.publishedAt || resource.updatedAt}
        modifiedTime={resource.updatedAt || resource.publishedAt}
        structuredData={structuredData}
      />

      <section className="page-hero">
        <div className="page-container">
          <Link to={backPath(resource)} reloadDocument className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--gold)' }}>
            <ArrowLeft className="w-4 h-4" /> Back to {resource.stage === 'competitive' ? 'Commerce Exams' : 'Study Material'}
          </Link>
          <div className="flex flex-wrap gap-2 mt-5">
            <span className="eyebrow">{resource.resourceType}</span>
            {resource.isOfficial && <span className="eyebrow">Official source</span>}
            {resource.isFree !== false && <span className="eyebrow">Free access</span>}
          </div>
          <h1 className="mt-5 max-w-5xl">{resource.title}</h1>
          <p className="mt-4 text-sm font-semibold" style={{ color: 'var(--gold)' }}>{resource.lesson?.label || commerceResourceContext(resource)}</p>
          <p className="mt-5 max-w-4xl text-lg leading-8" style={{ color: 'var(--muted)' }}>{resource.description}</p>

          {fileUrl && (
            <div className="flex flex-wrap gap-3 mt-7">
              <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                {resource.fileUrl ? <Download className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                {resource.lesson ? 'મફત PDF ખોલો' : resource.fileUrl ? 'Open / Download PDF' : 'Open verified source'}
              </a>
              <Link to="/study-material" className="btn-outline-ink inline-flex items-center gap-2"><BookOpen className="w-4 h-4" /> Explore Notes & PDFs</Link>
              <button type="button" onClick={shareResource} className="btn-outline-ink inline-flex items-center gap-2"><Share2 className="w-4 h-4" /> Share chapter</button>
            </div>
          )}
        </div>
      </section>

      <main className="page-container section-padding">
        <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-6">
          <article className="card-paper p-6 sm:p-8">
            <h2 className="text-2xl" style={{ color: 'var(--ink)' }}>{resource.lesson ? 'જાતે અજમાવો' : 'About this resource'}</h2>
            {resource.lesson ? <div data-gu-practice className="mt-4 leading-8">
              <p>{resource.lesson.question}</p>
              <details className="rounded-xl p-4 my-4" style={{background:'#e3f4ed',color:'#123f35'}}>
                <summary className="font-semibold cursor-pointer">જવાબ અને સમજૂતી</summary>
                <p className="mt-2">{resource.lesson.answer}</p>
              </details>
            </div> : <p className="mt-4 leading-8" style={{ color: 'var(--muted)' }}>{resource.description}</p>}
            {businessCase && <section className="mt-6" data-business-case>
              <h2 className="text-2xl">{businessCase.title}</h2>
              <p className="mt-3 leading-7">{businessCase.situation}</p>
              <details className="my-4 rounded-xl bg-emerald-50 p-4 text-emerald-950">
                <summary className="cursor-pointer font-semibold">Show the explanation</summary>
                <p className="mt-2 leading-7">{businessCase.answer}</p>
              </details>
            </section>}
            {resource.check && <section className="mt-6" data-en-practice>
              <h2 className="text-2xl" style={{ color:'var(--ink)' }}>Try it yourself</h2>
              <p className="mt-3 leading-7">{resource.check.question}</p>
              <details className="rounded-xl p-4 my-4" style={{background:'#e3f4ed',color:'#123f35'}}>
                <summary className="font-semibold cursor-pointer">Show worked answer</summary>
                <p className="mt-2 leading-7">{resource.check.answer}</p>
              </details>
            </section>}
            {(resource.check || resource.lesson) && <p className="my-4"><a className="underline font-semibold" href="/gseb-commerce-practice">{resource.lesson ? 'વધુ અભ્યાસ · ગુજરાતી અને અંગ્રેજી' : 'More practice in English and Gujarati'}</a></p>}
            {resource.counterpart && <a data-medium-link className="inline-block underline my-3 font-semibold" lang={resource.counterpart.lang} href={resource.counterpart.path}>{resource.counterpart.text}</a>}

            {resource.keyTopics?.length > 0 && <>
              <h2 className="text-2xl mt-8" style={{ color: 'var(--ink)' }}>{resource.lesson ? 'પ્રકરણના મુખ્ય મુદ્દા' : 'Topics covered'}</h2>
              <ul className="mt-4 space-y-2">{resource.keyTopics.map((topic) => <li key={topic} className="text-sm leading-6" style={{ color: 'var(--charcoal)' }}>• {topic}</li>)}</ul>
            </>}

            {resource.notes && <>
              <h2 className="text-2xl mt-8" style={{ color: 'var(--ink)' }}>{resource.lesson ? 'અભ્યાસ માટે સૂચના' : 'Study guidance'}</h2>
              <p className="mt-4 leading-8 whitespace-pre-line" style={{ color: 'var(--muted)' }} lang={resource.lesson ? 'en-IN' : undefined}>{resource.notes}</p>
            </>}
          </article>

          <aside className="space-y-5">
            <section className="card-paper p-6">
              <ShieldCheck className="w-6 h-6" style={{ color: 'var(--gold)' }} />
              <h2 className="text-xl mt-4" style={{ color: 'var(--ink)' }}>Resource details</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div><dt className="font-semibold" style={{ color: 'var(--ink)' }}>Source</dt><dd className="mt-1" style={{ color: 'var(--muted)' }}>{source}</dd></div>
                {resource.academicYear && <div><dt className="font-semibold" style={{ color: 'var(--ink)' }}>Academic year</dt><dd className="mt-1" style={{ color: 'var(--muted)' }}>{resource.academicYear}</dd></div>}
                {resource.subjectCode && <div><dt className="font-semibold" style={{ color: 'var(--ink)' }}>Subject code</dt><dd className="mt-1" style={{ color: 'var(--muted)' }}>{resource.subjectCode}</dd></div>}
                {resource.pages && <div><dt className="font-semibold" style={{ color: 'var(--ink)' }}>Pages</dt><dd className="mt-1" style={{ color: 'var(--muted)' }}>{resource.pages}</dd></div>}
                {resource.language === 'gu-IN' && <div><dt className="font-semibold" style={{ color: 'var(--ink)' }}>Medium</dt><dd className="mt-1" style={{ color: 'var(--muted)' }}>Gujarati</dd></div>}
                <div><dt className="font-semibold" style={{ color: 'var(--ink)' }}>Access</dt><dd className="mt-1" style={{ color: 'var(--muted)' }}>{resource.isFree === false ? 'Restricted' : 'Free'}</dd></div>
              </dl>
              {resource.board === 'GSEB' && Number(resource.classLevel) === 11 && resource.subject === 'Accountancy' && (
                <Link to="/gseb-class-11-accountancy-notes" className="btn-outline-ink mt-5 inline-flex items-center gap-2"><BookOpen className="w-4 h-4" /> All Accountancy chapters</Link>
              )}
            </section>

            {resource.isOfficial && (
              <section className="rounded-2xl p-5" style={{ background: '#fff8e8', border: '1px solid #ead4a4' }}>
                <div className="font-bold" style={{ color: '#7a520d' }}>Official-source material</div>
                <p className="text-sm leading-6 mt-2" style={{ color: '#765f35' }}>This item is labelled separately so an official syllabus or notice is not confused with notes created or organised by Smit Sir Commerce.</p>
              </section>
            )}
          </aside>
        </div>
      </main>
      <p className="sr-only" aria-live="polite">{shareNotice}</p>
      {shareNotice && <div role="status" className="fixed right-4 bottom-4 z-[100] rounded-xl px-4 py-3 text-xs font-bold text-white shadow-xl" style={{ background: '#26312b', border: '1px solid #b68d49' }}><Copy className="w-4 h-4 inline mr-2" />{shareNotice}</div>}
    </div>
  );
}
