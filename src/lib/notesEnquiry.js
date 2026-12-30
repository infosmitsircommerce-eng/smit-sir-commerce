export const NOTES_CONTEXT = 'notes-library-support';
export const TAUGHT_SUBJECTS = ['Economics', 'Business Studies', 'Entrepreneurship', 'Physical Education'];
export const ANY_SUBJECT = 'Any Commerce Subject';

export function demoSubjectFor(subject) {
  if (TAUGHT_SUBJECTS.includes(subject)) return subject;
  if (['Microeconomics', 'Macroeconomics', 'Indian Economic Development'].includes(subject)) return 'Economics';
  if (subject === 'Business Administration') return 'Business Studies';
  return '';
}

export function libraryDemoLink({ board, classLevel, medium, subject }) {
  const params = new URLSearchParams({ from: NOTES_CONTEXT, board, class: classLevel });
  if (medium) params.set('medium', medium);
  if (subject) params.set('subject', subject);
  return '/book-demo?' + params + '#demo-enquiry-form';
}

// Use catalogue text or a chapter number. Never forward arbitrary search text.
export function chapterHint(groups, search) {
  const query = search.trim();
  if (!query) return '';
  if (groups.length === 1 && groups[0].items.length === 1) {
    const item = groups[0].items[0];
    return [item.chapterNumber && 'Chapter ' + item.chapterNumber, item.title].filter(Boolean).join(' — ');
  }
  const number = /^(?:chapter\s*)?(\d{1,3})$/i.exec(query);
  return number ? 'Chapter ' + number[1] : '';
}

export function demoPreference(params) {
  const medium = params.get('medium');
  const subject = params.get('subject');
  const notes = [];
  if (['english', 'gujarati'].includes(medium)) notes.push('Notes medium: ' + (medium === 'gujarati' ? 'Gujarati' : 'English'));
  if (subject && subject !== demoSubjectFor(subject) &&
      /^(Microeconomics|Macroeconomics|Indian Economic Development|Business Administration|Statistics for Economics|Commercial Correspondence|Secretarial Practice|(?:Accountancy|Statistics)(?: — Part [12])?)$/.test(subject)) {
    notes.push('Library subject: ' + subject);
  }
  return notes.join('. ');
}
