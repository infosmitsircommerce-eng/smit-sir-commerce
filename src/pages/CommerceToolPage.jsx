import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calculator, ArrowLeft, ArrowRight, BookOpen, RotateCcw, Lightbulb, CheckCircle2 } from 'lucide-react';
import SEO from '../components/ui/SEO';
import { commerceToolBySlug, commerceTools } from '../data/allCommerceTools';

import SearchPractice from '../components/growth/SearchPractice';
import { validateCalculatorInputs } from '../lib/calculatorInputs';
import { calculatorStudyLinks } from '../data/toolLearningLinks.js';

const BASE = 'https://www.smitsircommerce.in';

const searchBoostBySlug = {
  'proprietary-ratio-calculator': {
    title: 'Proprietary Ratio Formula & Calculator — Class 12 Accountancy',
    answer: 'Proprietary Ratio = Shareholders’ Funds ÷ Total Assets.',
    detail: 'For shareholders’ funds of ₹6,00,000 and total assets of ₹10,00,000, the ratio is 0.6:1 (60%). Use the calculator to see each step.',
    examTip: 'Use total assets as the denominator and express the ratio according to the question.',
  },
  'nfia-calculator': {
    title: 'NFIA Formula & Calculator — Class 12 Economics',
    answer: 'NFIA = Factor income earned from abroad − Factor income paid abroad.',
    detail: 'If factor income received is 120 and income paid is 90, NFIA is +30. If received is 90 and paid is 120, NFIA is −30. Enter your own values below.',
    examTip: 'In national-income conversions, add NFIA when moving from domestic to national aggregates and subtract it when moving back.',
  },
  'apc-aps-calculator': {
    title: 'APC & APS Formula Calculator | Class 12',
    answer: 'APC = Consumption ÷ Income; APS = Saving ÷ Income.',
    detail: 'When income is 1,000 and consumption is 800, saving is 200. APC = 800 ÷ 1,000 = 0.8 and APS = 200 ÷ 1,000 = 0.2. APC + APS = 1.',
    examTip: 'APC uses total income and consumption; MPC uses changes in income and consumption.',
  },
  'mpc-mps-calculator': {
    title: 'MPC & MPS Calculator with Formula — Class 12 Economics',
    answer: 'MPC = ΔC ÷ ΔY and MPS = ΔS ÷ ΔY. In the simple model, MPC + MPS = 1.',
    detail: 'Use the change in income and change in consumption from the question. The calculator finds MPC, MPS and the change in saving with complete working.',
    examTip: 'Use changes, not total income and total consumption. That common mix-up produces APC and APS instead.',
  },
  'net-indirect-tax-calculator': {
    title: 'Net Indirect Tax Formula & Calculator — Class 12',
    answer: 'Net Indirect Tax (NIT) = Indirect taxes − Subsidies.',
    detail: 'If indirect taxes are 100 and subsidies are 20, NIT is 80. If taxes are 30 and subsidies are 50, NIT is −20. A negative NIT means subsidies exceed indirect taxes.',
    examTip: 'Subtract NIT when converting market price to factor cost; add NIT when converting factor cost to market price.',
  },
  'factor-cost-from-market-price-calculator': {
    title: 'Market Price to Factor Cost Calculator & Formula',
    answer: 'Factor Cost = Market Price − Indirect Taxes + Subsidies, or Market Price − NIT.',
    detail: 'Enter the market-price value and net indirect taxes (NIT). If indirect taxes and subsidies are provided separately, work out NIT = indirect taxes − subsidies first. For example, MP 1,550, taxes 140 and subsidies 35 give NIT 105 and FC 1,445.',
    examTip: 'Taxes make market price higher; subsidies make it lower. This sign logic helps you remember the formula.',
  },
  'cost-curves-calculator': {
    title: 'TFC & TVC Formulas | Cost Calculator',
    answer: 'TC = TFC + TVC; TFC = TC − TVC; TVC = TC − TFC.',
    detail: 'Find any missing TFC or TVC from the total cost identity. Enter TFC, TVC, current output and previous cost/output to calculate TC, AFC, AVC, AC and MC.',
    examTip: 'For positive Q, AC = AFC + AVC. Average cost is undefined at zero output, and MC over an interval is the change in TC divided by the change in output.',
  },
  'gdp-to-ndp-calculator': {
    title: 'GDP to NDP Formula & Calculator — Class 12 Economics',
    answer: 'NDP = GDP − Depreciation (Consumption of Fixed Capital).',
    detail: 'Enter GDP and depreciation below to convert a gross domestic aggregate into its net domestic value.',
    examTip: 'Gross to net always means subtract depreciation; net to gross means add it.',
  },
  'debt-equity-ratio-calculator': {
    title: 'Debt–Equity Ratio Calculator with Formula — Class 12',
    answer: 'Debt–Equity Ratio = Long-term Debt ÷ Shareholders’ Funds.',
    detail: 'Enter the figures exactly as classified in your question. The calculator returns the ratio and shows the substitution step.',
    examTip: 'Follow the definition required by your board question before deciding which liabilities belong in debt.',
  },
};

const getSearchBoost = (slug, tool) => searchBoostBySlug[slug] || {
  title: `${tool.title} — Free ${tool.classLevel} ${tool.category} Tool`,
  answer: tool.formula,
  detail: tool.description,
  examTip: 'Write the formula, substitute values with the same units and show the final calculation clearly.',
};

export default function CommerceToolPage() {
  const { toolSlug } = useParams();
  return <CalculatorDetails key={toolSlug} toolSlug={toolSlug} />;
}

function CalculatorDetails({ toolSlug }) {
  const tool = commerceToolBySlug[toolSlug];
  const initialValues = useMemo(() => Object.fromEntries((tool?.fields || []).map((f) => [f.key, ''])), [tool]);
  const [values, setValues] = useState(initialValues);
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);
  useEffect(() => {
    if (!result || !resultRef.current) return;
    resultRef.current.focus({preventScroll:true});
    if (window.matchMedia('(max-width: 1023px)').matches) resultRef.current.scrollIntoView({block:'start',behavior:'auto'});
  }, [result]);

  if (!tool) {
    return (
      <div className="page-container section-padding text-center">
        <h1 className="text-4xl" style={{ color: 'var(--ink)' }}>Calculator not found</h1>
        <Link to="/tools" className="btn-primary inline-flex mt-6">Browse Commerce tools</Link>
      </div>
    );
  }

  const path = `/tools/${tool.slug}`;
  const searchBoost = getSearchBoost(tool.slug, tool);
  const related = commerceTools.filter((item) => item.category === tool.category && item.slug !== tool.slug).slice(0, 5);
  const faqs = [
    { q: `What formula does the ${tool.title} use?`, a: `This calculator uses: ${tool.formula}. The result section also shows the working step by step.` },
    { q: `Is this ${tool.title} free?`, a: 'Yes. The calculator is free to use and does not require a login.' },
    { q: 'Can I use the answer directly in an exam?', a: 'Use the calculator to understand and check your working. In an exam, show the formula, substitution and calculation in the format required by your teacher or board.' },
  ];
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${BASE}${path}#calculator`,
        name: tool.h1,
        url: `${BASE}${path}`,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        description: tool.description,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
        provider: { '@id': `${BASE}/#organization` },
      },
      {
        '@type': 'LearningResource',
        '@id': `${BASE}${path}#learning-resource`,
        name: tool.h1,
        description: tool.description,
        educationalLevel: tool.classLevel,
        learningResourceType: 'Calculator',
        teaches: tool.formula,
        isAccessibleForFree: true,
        inLanguage: 'en-IN',
        url: `${BASE}${path}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Commerce Tools', item: `${BASE}/tools` },
          { '@type': 'ListItem', position: 3, name: tool.title, item: `${BASE}${path}` },
        ],
      },
    ],
  };

  function onSubmit(event) {
    event.preventDefault();
    const error = validateCalculatorInputs(tool.fields, values);
    setResult(error ? { error } : tool.calculate(values));
  }

  function loadExample() {
    const next = Object.fromEntries(tool.fields.map((f) => [f.key, f.placeholder]));
    setValues(next);
    const error = validateCalculatorInputs(tool.fields, next);
    setResult(error ? { error } : tool.calculate(next));
  }

  function reset() {
    setValues(initialValues);
    setResult(null);
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-ivory)' }}>
      <SEO title={searchBoost.title} description={`${searchBoost.answer} ${searchBoost.detail}`} path={path} structuredData={structuredData} />

      <section className="page-container pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
          <Link to="/">Home</Link><span>/</span><Link to="/tools">Tools</Link><span>/</span><span>{tool.title}</span>
        </nav>
      </section>

      <section className="page-container pt-7 pb-8">
        <Link to="/tools" className="inline-flex items-center gap-1.5 text-sm font-semibold mb-5" style={{ color: 'var(--gold)' }}><ArrowLeft className="w-4 h-4" /> All Commerce tools</Link>
        <div className="max-w-4xl">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="eyebrow">{tool.category}</span>
            <span className="eyebrow">{tool.classLevel}</span>
          </div>
          <h1 className="headline">{tool.h1}</h1>
          <p className="mt-4 text-base leading-8 max-w-3xl" style={{ color: 'var(--muted)' }}>{tool.description}</p>
        </div>
      </section>

      <section className="page-container pb-6">
        <div className="card-paper p-5 sm:p-7" aria-labelledby="quick-answer-heading">
          <span className="eyebrow">Quick answer</span>
          <h2 id="quick-answer-heading" className="text-2xl sm:text-3xl mt-3" style={{ fontFamily: 'var(--font-serif)', color: 'var(--ink)' }}>{searchBoost.answer}</h2>
          <p className="mt-3 text-sm sm:text-base leading-7" style={{ color: 'var(--muted)' }}>{searchBoost.detail}</p>
          <div className="mt-4 rounded-xl p-4 text-sm leading-6" style={{ background: 'var(--gold-bg)', color: 'var(--ink)' }}><strong>Exam tip:</strong> {searchBoost.examTip}</div>
          {calculatorStudyLinks(tool.slug).length > 0 && <div className="mt-4 flex flex-wrap gap-3"><a href="#calculator-inputs" className="btn-primary inline-flex items-center gap-2">Enter your own values <ArrowRight size={16} aria-hidden="true" /></a><button type="button" onClick={loadExample} className="btn-outline-ink">Try a worked example</button></div>}
        </div>
      </section>

      <section className="page-container pb-10">
        <div className="grid lg:grid-cols-[1.03fr_.97fr] gap-6 items-start">
          <form id="calculator-inputs" onSubmit={onSubmit} className="card-paper p-5 sm:p-7 scroll-mt-28">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'var(--gold-bg)' }}><Calculator className="w-5 h-5" style={{ color: 'var(--gold)' }} /></div>
              <div><h2 className="text-2xl" style={{ fontFamily: 'var(--font-serif)', color: 'var(--ink)' }}>Enter the question values</h2><p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Enter 0 for a zero component. Use the same unit throughout monetary calculations.</p></div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {tool.fields.map((f) => (
                <label key={f.key} className="block">
                  <span className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>{f.label}{f.optional ? ' (optional)' : ''}</span>
                  <input
                    type="number"
                    step="any"
                    required={!f.optional}
                    inputMode="decimal"
                    value={values[f.key] ?? ''}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, [f.key]: e.target.value }));
                      setResult(null);
                    }}
                    placeholder={f.placeholder}
                    className="mt-2 w-full rounded-xl border px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ borderColor: 'var(--border)', background: 'var(--bg-white)', color: 'var(--ink)' }}
                  />
                  {f.helper && <span className="text-xs mt-1.5 block leading-5" style={{ color: 'var(--subtle)' }}>{f.helper}</span>}
                </label>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" className="btn-primary inline-flex items-center gap-2"><Calculator className="w-4 h-4" /> Calculate</button>
              <button type="button" onClick={loadExample} className="btn-outline-ink">Try example</button>
              <button type="button" onClick={reset} className="btn-outline-ink inline-flex items-center gap-2"><RotateCcw className="w-4 h-4" /> Reset</button>
            </div>
          </form>

          <aside ref={resultRef} tabIndex={-1} className="card-paper p-5 sm:p-7 lg:sticky lg:top-28 scroll-mt-28" aria-live="polite" aria-label="Calculator formula and result">
            <span className="eyebrow">Formula</span>
            <div className="mt-4 rounded-2xl p-5 text-lg leading-8 font-semibold" style={{ background: 'var(--gold-bg)', color: 'var(--ink)' }}>{tool.formula}</div>

            {!result && <div className="mt-6 text-sm leading-7" style={{ color: 'var(--muted)' }}><Lightbulb className="w-5 h-5 mb-2" style={{ color: 'var(--gold)' }} />Enter your figures and press Calculate. The full working will appear here — not just the final answer.</div>}

            {result?.error && <div role="alert" className="mt-6 rounded-xl p-4 text-sm" style={{ background: 'rgba(185,28,28,0.08)', color: '#991b1b' }}>{result.error}</div>}

            {result && !result.error && (
              <div className="mt-6">
                <div className="rounded-2xl p-5" style={{ background: 'var(--ink-bg)', color: 'var(--ivory-on-ink)' }}>
                  <div className="text-xs uppercase tracking-widest" style={{ color: 'var(--gold-bright)' }}>Answer</div>
                  <div className="text-2xl sm:text-3xl font-semibold mt-2">{result.primary}</div>
                  {result.secondary && <div className="text-sm mt-2" style={{ color: 'var(--muted-on-ink)' }}>{result.secondary}</div>}
                </div>
                <div className="mt-5 space-y-3">
                  <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>Step-by-step working</h3>
                  {result.steps?.map((step, index) => <div key={`${step}-${index}`} className="flex gap-3 text-sm leading-6"><CheckCircle2 className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: 'var(--gold)' }} /><span style={{ color: 'var(--muted)' }}>{step}</span></div>)}
                </div>
                {result.note && <div className="mt-5 rounded-xl p-4 text-xs leading-6" style={{ background: 'var(--bg-ivory)', color: 'var(--muted)' }}>{result.note}</div>}
              </div>
            )}
          </aside>
        </div>
      </section>

      {calculatorStudyLinks(tool.slug).length > 0 && <section className="page-container pb-8"><div className="card-paper p-5 sm:p-7"><h2 className="text-xl font-semibold" style={{color:'var(--ink)'}}>Study the full chapter</h2><p className="text-sm mt-2" style={{color:'var(--muted)'}}>Free notes and examples to understand why the formula works.</p>{tool.slug === 'cost-curves-calculator' && (
          <div className="mt-4 leading-7">
            <h3 className="font-bold">Can average cost fall while marginal cost rises?</h3>
            <p>Yes. A printer spends ₹102 to make 9 notebooks, ₹110 for 10 and ₹119 for 11. The extra cost rises from ₹8 to ₹9.</p>
            <p>The eleventh notebook still costs less than the previous average of ₹110 ÷ 10 = ₹11. That brings the average down to ₹119 ÷ 11 ≈ ₹10.82.</p>
          </div>
        )}<ul className="mt-3 space-y-2">{calculatorStudyLinks(tool.slug).map(link=><li key={link.href}><Link to={link.href} className="underline font-semibold" style={{color:'var(--ink)'}}>{link.label}</Link></li>)}</ul></div></section>}
      <div className="page-container"><SearchPractice path={`/tools/${tool.slug}`} /></div>

      <section className="page-container pb-10">
        <div className="card-paper p-6 sm:p-8">
          <span className="eyebrow">Worked example</span>
          <h2 className="text-3xl mt-4" style={{ fontFamily: 'var(--font-serif)', color: 'var(--ink)' }}>How this formula is used</h2>
          <p className="mt-4 text-sm leading-7" style={{ color: 'var(--muted)' }}>{tool.example}</p>
          <button type="button" onClick={loadExample} className="mt-5 btn-outline-ink">Load this example into the calculator</button>
        </div>
      </section>

      <section className="page-container pb-10">
        <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-6">
          <div className="card-paper p-6 sm:p-8">
            <span className="eyebrow">Quick FAQ</span>
            <div className="mt-5 space-y-6">
              {faqs.map((faq) => <div key={faq.q}><h3 className="text-lg font-semibold" style={{ color: 'var(--ink)' }}>{faq.q}</h3><p className="text-sm leading-7 mt-2" style={{ color: 'var(--muted)' }}>{faq.a}</p></div>)}
            </div>
          </div>
          <div className="card-paper p-6 sm:p-8">
            <BookOpen className="w-6 h-6" style={{ color: 'var(--gold)' }} />
            <h2 className="text-2xl mt-4" style={{ fontFamily: 'var(--font-serif)', color: 'var(--ink)' }}>Don’t stop at the calculator</h2>
            <p className="text-sm leading-7 mt-3" style={{ color: 'var(--muted)' }}>The calculator checks a numerical. Your exam still rewards concept clarity, correct formula selection and written working.</p>
            <div className="mt-5 flex flex-col gap-2 items-start">
              {tool.category === 'Accountancy' && <a href="/accountancy-ratio-formulas-class-12.html" className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--gold)' }}>Class 12 accounting ratio formula sheet <ArrowRight className="w-4 h-4" /></a>}
              <Link to="/cbse-notes" className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--gold)' }}>Free CBSE notes <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/quizzes" className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--gold)' }}>Practice quizzes <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/book-demo" className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--gold)' }}>Free paper analysis / demo <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="page-container pb-16">
        <h2 className="text-3xl mb-5" style={{ fontFamily: 'var(--font-serif)', color: 'var(--ink)' }}>Related {tool.category} calculators</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {related.map((item) => <Link key={item.slug} to={`/tools/${item.slug}`} className="card-paper p-5 flex items-center justify-between gap-3"><div><div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--gold)' }}>{item.classLevel}</div><div className="font-semibold mt-1" style={{ color: 'var(--ink)' }}>{item.title}</div></div><ArrowRight className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--gold)' }} /></Link>)}
        </div>
      </section>
    </div>
  );
}
