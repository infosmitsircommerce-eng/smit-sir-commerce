// The sale window applies only to new orders. Previously purchased workbooks remain available.
export const WORKBOOK_END = Date.parse('2027-01-08T00:00:00+05:30');
export const WORKBOOK_TABLE = 'gseb_workbooks_2027';
const route = '/premium?section=gseb-workbooks';
const manifest = [["ssc-ny27-11-a","Accountancy",22,35,"b71a3d932193cd35b25373c49952da974b66d3713f6be1fa0b357a677baedf2e",184640],
  ["ssc-ny27-11-e","Economics",12,22,"17c137aa8def715c27f054a364542ec509567c84232f1cd41748c9ec35049b86",144164],
  ["ssc-ny27-11-o","OCM",11,21,"f44aed8760469c92d6def2627446cf1ff3bf8f96296d61c9e50bd6b99d2068ea",144567],
  ["ssc-ny27-11-t","Statistics",9,19,"ada913f79410d835f85c872e0aed16505a03fc6fd19c72ef744db330b7883766",127003],
  ["ssc-ny27-12-a","Accountancy",13,24,"522aec7ca9a9cbf4c70f170d392b8d76264fb331727700c162e7cc55cf1f7941",152272],
  ["ssc-ny27-12-e","Economics",12,22,"ba3cdd351767959118607b1047731d7a425d5038fffd09bfe1cdd712bdf4ced5",146938],
  ["ssc-ny27-12-o","OCM",12,22,"7b2b41140f46c56e46b8a64ed514d818e669349bec460d097a9c4516648f6544",145570],
  ["ssc-ny27-12-t","Statistics",9,19,"a1c5ba8a86409f1fb05f4b18a54cd553613f08e2a65a0588690531745d149f30",138046],
  ["ssc-ny27-11-p","SPCC",15,27,"46f4c69772cfa068f777e0baa4aac9cfab8af0dd9863db34bb36e21eac5c51f4",159562],
  ["ssc-ny27-12-p","SPCC",13,24,"69723df1efab93f5737fba46c90abffb5669a540f28fc6b23e773107b774170d",152988]];
export const SINGLES = manifest.map(([id,subject,topics,pages,sha,bytes]) => {
  const classLevel = Number(id.split('-')[2]);
  const shortName = 'GSEB ' + classLevel + ' ' + subject;
  return { id, subject, topics, pages, sha, bytes, classLevel, shortName, board:'GSEB',
    name: shortName + ' • Exam Workbook', price:199, workbook:true,
    accessPath:route, previewPath:route };
});
export const BUNDLE = { id:'ssc-ny27-all', shortName:'GSEB 11 + 12', subject:'Commerce',
  classLevel:'11 & 12', board:'GSEB', name:'GSEB Mega Combo • 10 Exam Workbooks', price:799,
  workbook:true, accessPath:route, previewPath:route };
export const WORKBOOKS = [BUNDLE, ...SINGLES];
export const workbookWindowOpen = (now = Date.now()) => now < WORKBOOK_END;
export const isStocked = (rows, item) => {
  const required = item.id === BUNDLE.id ? SINGLES : [item];
  return required.every(book => rows.some(row => row.product_id === book.id &&
    row.content_hash === book.sha && row.bytes === book.bytes && row.pages === book.pages));
};
