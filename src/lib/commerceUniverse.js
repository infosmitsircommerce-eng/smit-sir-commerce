// Commerce Universe: deterministic, original CBSE XI Accountancy pilot.
export const VERSION = 1;
export const STORAGE_KEY = 'ssc-commerce-universe-pilot-v1';
export const OPENING = Object.freeze({ cash:50000, units:0, unitCost:40, creditors:0, capital:50000, profit:0 });
export const PURCHASE = Object.freeze({ units:100, unitCost:40, total:4000 });
export const OPTIONS = Object.freeze([
  {id:'cash',title:'Pay in full',subtitle:'₹4,000 today · no amount due',paid:4000,benefit:'No supplier debt. Less cash remains available.'},
  {id:'split',title:'Pay half now',subtitle:'₹2,000 today · ₹2,000 due in 7 days',paid:2000,benefit:'Keep some cash available while accepting a smaller liability.'},
  {id:'credit',title:'Buy on credit',subtitle:'₹0 today · ₹4,000 due in 7 days',paid:0,benefit:'Keep cash today, but plan to repay the full supplier balance.'}
]);
export const LESSONS = [
  ['01','The First Investment','Accountancy · Assets, capital and creditors'],
  ['02','The Pricing Dilemma','Economics · Law of demand'],
  ['03','The Customer Who Will Pay Later','Accountancy · Credit sales'],
  ['04','The Supplier’s Deadline','Accountancy · Cash and liabilities'],
  ['05','The Defective Product','Business Studies · Ethics'],
  ['06','The Expansion Opportunity','Business Studies · Sources of finance'],
  ['07','The First Financial Report','Accountancy · Financial position']
];
export const CONCEPTS = [
  {term:'Capital',meaning:'The owner’s investment in the business, adjusted for profits, losses and drawings.',example:'The ₹50,000 introduced by the owner.'},
  {term:'Assets',meaning:'Economic resources controlled by the business from which future benefits are expected.',example:'Cash and notebooks held for sale.'},
  {term:'Creditors',meaning:'Persons or businesses to whom money is owed for credit purchases.',example:'The notebook supplier, if payment is still due.'},
  {term:'Accounting equation',meaning:'Assets = Liabilities + Capital (owner’s equity).',example:'Every purchase changes the composition or amount of assets and/or liabilities.'}
];
export const BASELINE = {id:'baseline',prompt:'A shop buys ₹3,000 of goods on credit. What happens immediately?',options:['Cash falls by ₹3,000.','Stock and creditors both increase by ₹3,000.','Capital increases by ₹3,000.','Profit increases by ₹3,000.'],correct:1,why:'Credit means payment is deferred. Goods and the liability increase; cash and capital do not change.'};
export const ASSESSMENT = [
  {id:'cash-purchase',prompt:'A different shop buys ₹1,500 of goods entirely in cash. What happens to total assets?',options:['Increase by ₹1,500.','Decrease by ₹1,500.','Remain unchanged.','Cannot be calculated.'],correct:2,why:'Cash decreases by ₹1,500 and stock increases by ₹1,500. Both are assets, so total assets stay unchanged.'},
  {id:'transfer',prompt:'Riya has ₹20,000 cash and ₹20,000 capital. She buys ₹5,000 of goods, paying ₹2,000 immediately and leaving ₹3,000 due. What are her total assets?',options:['₹18,000','₹20,000','₹23,000','₹25,000'],correct:2,why:'Cash ₹18,000 + stock ₹5,000 = assets ₹23,000. Capital ₹20,000 + creditors ₹3,000 = ₹23,000.'},
  {id:'credit-profit',prompt:'The supplier agrees to let Riya pay next week. Does this create profit?',options:['Yes, because more cash remains.','No, postponing payment creates a liability, not profit.','Yes, because capital increases.','No, because inventory is not an asset.'],correct:1,why:'A credit purchase creates a liability. Holding goods for resale has not yet created sales revenue or profit.'}
];
export const REVISION = [
  {id:'recall-1',prompt:'A business has assets ₹32,000 and creditors ₹7,000. What is its capital?',options:['₹39,000','₹32,000','₹25,000','₹7,000'],correct:2,why:'Capital = Assets − Liabilities = ₹32,000 − ₹7,000 = ₹25,000.'},
  {id:'recall-2',prompt:'A shop pays ₹2,000 to an existing creditor. Which change is correct?',options:['Cash and creditors both decrease.','Cash increases and creditors decrease.','Stock decreases and profit increases.','Capital increases.'],correct:0,why:'Paying an existing supplier reduces cash and the amount owed by the same amount. It is not a new expense.'},
  {id:'recall-3',prompt:'The owner introduces another ₹4,000 in cash. Which items increase?',options:['Creditors and stock.','Cash and capital.','Sales and profit.','Cash and creditors.'],correct:1,why:'Owner investment increases business cash and owner’s capital. It is not sales revenue.'}
];
export const WRITTEN = {question:'A business starts with capital of ₹30,000 in cash, then buys goods worth ₹6,000, paying ₹2,000 in cash. Show the accounting equation after both transactions and explain why capital is unchanged after the purchase. (3 marks)',steps:['Cash ₹30,000 − ₹2,000 = ₹28,000; stock ₹6,000. (1 mark)','Total assets ₹34,000 = creditors ₹4,000 + capital ₹30,000. (1 mark)','The purchase changes assets and creates a liability; no profit, loss or drawings arise at this point. (1 mark)']};
export const QUESTIONS=[BASELINE,...ASSESSMENT,...REVISION];
export const STEPS=['Briefing','Decide','Business report','Learn','Exam checkpoint','Mission complete'];
export function simulate(choice) {
  const option=OPTIONS.find(x=>x.id===choice);
  if(!option) throw new Error('Unknown supplier payment choice');
  const cash=OPENING.cash-option.paid,stock=PURCHASE.total,creditors=PURCHASE.total-option.paid;
  const capital=OPENING.capital,assets=cash+stock,liabilities=creditors,profit=0;
  return {cash,stock,units:PURCHASE.units,unitCost:PURCHASE.unitCost,creditors,capital,assets,liabilities,profit,equityAndLiabilities:capital+creditors,paid:option.paid,balanced:assets===capital+creditors};
}
export function dayIST(now=Date.now()) {return new Date(now+19800000).toISOString().slice(0,10)}
export function afterDays(day,days) {return new Date(Date.parse(day+'T00:00:00Z')+days*86400000).toISOString().slice(0,10)}
export function fresh() {return {version:VERSION,step:0,choice:null,baseline:null,answers:{},writtenReviewed:false,completedOn:null,reviewIndex:0,reviewDue:null,reviews:[]}}
const dayPattern=/^\d{4}-\d{2}-\d{2}$/;
function validDay(x){return typeof x==='string'&&dayPattern.test(x)&&Number.isFinite(Date.parse(x+'T00:00:00Z'))}
function validAnswer(q,x){return Number.isInteger(x)&&x>=0&&x<q.options.length}
export function normalize(raw) {
  if(!raw||raw.version!==VERSION) return fresh();
  const s=fresh();
  s.choice=OPTIONS.some(o=>o.id===raw.choice)?raw.choice:null;
  s.baseline=validAnswer(BASELINE,raw.baseline)?raw.baseline:null;
  for(const q of ASSESSMENT) if(validAnswer(q,raw.answers?.[q.id])) s.answers[q.id]=raw.answers[q.id];
  s.writtenReviewed=raw.writtenReviewed===true;
  const all=ASSESSMENT.every(q=>Object.hasOwn(s.answers,q.id));
  s.completedOn=all&&s.choice&&s.baseline!==null&&s.writtenReviewed&&validDay(raw.completedOn)?raw.completedOn:null;
  s.step=Number.isInteger(raw.step)?Math.max(0,Math.min(raw.step,5)):0;
  if(s.baseline===null)s.step=0;
  else if(!s.choice)s.step=Math.min(s.step,1);
  else if(!s.completedOn)s.step=Math.min(s.step,4);
  else s.step=5;
  if(s.completedOn) {
    s.reviews=Array.isArray(raw.reviews)?raw.reviews.filter(x=>x&&REVISION.some(q=>q.id===x.id)&&typeof x.correct==='boolean'&&validDay(x.day)).slice(-30):[];
    s.reviewIndex=Number.isInteger(raw.reviewIndex)?Math.max(0,raw.reviewIndex)%REVISION.length:0;
    s.reviewDue=validDay(raw.reviewDue)?raw.reviewDue:afterDays(s.completedOn,1);
  }
  return s;
}
export function complete(s,now=Date.now()) {
  if(!s.choice||s.baseline===null||!s.writtenReviewed||!ASSESSMENT.every(q=>validAnswer(q,s.answers[q.id])))throw Error('Finish the checkpoint first');
  const day=dayIST(now);
  return {...s,step:5,completedOn:day,reviewDue:afterDays(day,1),reviewIndex:0,reviews:[]};
}
export function review(s,index,now=Date.now()) {
  if(!s.completedOn)throw Error('Complete the mission first');
  const q=REVISION[s.reviewIndex%REVISION.length];
  if(!validAnswer(q,index))throw Error('Invalid answer');
  const correct=index===q.correct,day=dayIST(now);
  const consecutive=correct?(s.reviews.slice().reverse().findIndex(x=>!x.correct)===-1?s.reviews.length+1:s.reviews.slice().reverse().findIndex(x=>!x.correct)+1):0;
  const delay=correct?(consecutive===1?3:7):1;
  return {...s,reviewIndex:(s.reviewIndex+1)%REVISION.length,reviewDue:afterDays(day,delay),reviews:[...s.reviews,{id:q.id,correct,day}].slice(-30)};
}
export function result(s){return {correct:ASSESSMENT.filter(q=>s.answers[q.id]===q.correct).length,total:ASSESSMENT.length,baselineCorrect:s.baseline===BASELINE.correct}}
