import assert from 'node:assert/strict';
import { ANY_SUBJECT, NOTES_CONTEXT, chapterHint, demoPreference, demoSubjectFor, libraryDemoLink } from '../../src/lib/notesEnquiry.js';
import { contactHistory, enquiryKind, libraryCounts, localContext, readHistory } from '../../src/lib/notesReport.js';
import { isPdfResourceHref } from '../../src/lib/funnelPath.js';

const url = new URL(libraryDemoLink({ board: 'GSEB', classLevel: '11', medium: 'gujarati', subject: 'Economics' }), 'https://example.test');
assert.equal(url.pathname, '/book-demo');
assert.equal(url.hash, '#demo-enquiry-form');
assert.deepEqual(Object.fromEntries(url.searchParams), {
  from: 'notes-library-support', board: 'GSEB', class: '11', medium: 'gujarati', subject: 'Economics',
});
assert.equal(demoPreference(url.searchParams), 'Notes medium: Gujarati');
assert.equal(ANY_SUBJECT, 'Any Commerce Subject');
assert.equal(demoSubjectFor('Business Administration'), 'Business Studies');
assert.equal(demoSubjectFor('Microeconomics'), 'Economics');
assert.equal(demoSubjectFor('Accountancy — Part 1'), '');
assert.equal(demoSubjectFor(''), '');
assert.equal(chapterHint([{items:[{title:'માગ', chapterNumber:3}]}], 'માગ'), 'Chapter 3 — માગ');
assert.equal(chapterHint([], 'Chapter 7'), 'Chapter 7');
assert.equal(chapterHint([], 'private search'), '');
assert.equal(isPdfResourceHref('/pdf-viewer-help'), false);
assert.equal(isPdfResourceHref('https://example.test/pdf-viewer?file=x'), true);
assert.equal(isPdfResourceHref('/materials/chapter-notes.PDF?v=2#page=2'), true);
assert.equal(localContext('mehsana-hub'), true);
assert.equal(localContext('admissions-2027-28'), true);
assert.equal(localContext(NOTES_CONTEXT), false);
assert.equal(enquiryKind({intent:'General Enquiry'}), 'other');
assert.equal(enquiryKind({intent:'Admission Enquiry'}), 'tuition');
for (const landing_context of ['teacher-service:custom', 'board-booster:pack', 'premium:pdf', 'spcc-11']) {
  assert.equal(enquiryKind({intent:'Free Demo',landing_context}), 'order');
}

// In-memory cases only. Never connect to an enquiry or analytics endpoint.
const ask = (lead_id, day=3, landing_context=NOTES_CONTEXT) => ({
  event_type:'enquiry_received', created_at:'2026-12-0'+day, lead_id, intent:'Free Demo', landing_context,
});
const join = (lead_id, day) => ({event_type:'owner_update', created_at:'2026-12-0'+day, lead_id, new_status:'Joined'});
const rows = [ask(1),ask(1,4),join(1,6),join(1,5),ask(2),ask(3,1),ask(4),join(4,1),
  ask(5),ask(5,4,'teacher-service:pdf'),join(5,6),ask(6,3,'board-booster:1')];
const since = '2026-12-02';
const report = contactHistory(rows.reverse(), since);
assert.deepEqual(report, {saved:5,requests:4,review:1,mixed:new Set([5]),everJoined:new Set([1,4,5]),eligible:2,joined:1});
assert.equal(contactHistory([],since).eligible, 0);
let calls = 0;
const db = {from(table) {
  const eqs = {};
  return {
    select(){return this}, in(){return this}, order(){return this}, gte(){return this},
    lt(){return this}, eq(k,v){eqs[k]=v;return this},
    range(start) { calls++; return {data:rows.slice(start,start+3),count:rows.length}; },
    then(done) {
      assert.equal(table, 'learning_events');
      assert.equal(eqs.path, '/study-material');
      if (eqs.event_name==='notes_library_cta') assert.equal(eqs['metadata->>placement'],NOTES_CONTEXT);
      else assert.equal(eqs.event_name,'funnel_pdf_click');
      done({count:({premium:1,personalised_notes:2,demo:3})[eqs['metadata->>action']] ?? 40});
    },
  };
}};
assert.deepEqual(await readHistory(db,since,'2026-12-10'),report);
assert.equal(calls,4);
assert.deepEqual(await libraryCounts(db,since,'2026-12-10'),{pdf:40,premium:1,personalised_notes:2,demo:3});
console.log('Notes links, PDF classification, contact history, distinct admissions and CRM counts passed.');
