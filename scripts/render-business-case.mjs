import { gsebBusinessCase } from '../src/data/gsebBusinessCases.js';

export function renderBusinessCase(path, notebookId, escape) {
  const lesson = gsebBusinessCase(path, notebookId);
  if (!lesson) return '';
  return `<section data-business-case><h2>${escape(lesson.title)}</h2><p>${escape(lesson.situation)}</p><details><summary>Show the explanation</summary><p>${escape(lesson.answer)}</p></details></section>`;
}
