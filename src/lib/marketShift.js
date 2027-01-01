// All rupee amounts are integers. Fictional, no real money, GST, interest or overheads.
export const KEY='ssc-market-shift-v2';
export const PRICES=[50,60,70];
export const DEMAND={50:100,60:70,70:40};
export const STAGES=['Supplier','Market','Counter','Settlement','Audit'];
export const INITIAL={cash:50000,stock:0,receivable:0,debt:0,units:0,capital:50000,profit:0,sales:0,cogs:0};
export function fresh(){return {version:2,paid:null,price:null,credit:null,settled:false,answers:{},completed:false,reviewed:false,reviewIndex:0,reviewDue:null,reviewHistory:[]}}
const paidOK=v=>Number.isInteger(v)&&v>=0&&v<=4000&&v%500===0;
const creditOK=v=>v===0||v===10;
export function normalize(v){
 const s=fresh();if(v?.version!==2)return s;
 if(paidOK(v.paid))s.paid=v.paid;else return s;
 if(PRICES.includes(v.price))s.price=v.price;else return s;
 if(creditOK(v.credit))s.credit=v.credit;else return s;
 if(v.settled===true)s.settled=true;else return s;
 for(const q of questions(s)){const a=v.answers?.[q.id];if(Number.isInteger(a)&&a>=0&&a<=1000000)s.answers[q.id]=a}
 s.completed=v.completed===true&&questions(s).every(q=>Object.hasOwn(s.answers,q.id));s.reviewed=s.completed&&v.reviewed===true;
 if(s.completed){s.reviewIndex=Number.isInteger(v.reviewIndex)&&v.reviewIndex>=0?v.reviewIndex%RECALL.length:0;s.reviewDue=validDay(v.reviewDue)?v.reviewDue:afterDays(dayIST(),1);s.reviewHistory=Array.isArray(v.reviewHistory)?v.reviewHistory.filter(x=>x&&validDay(x.day)&&typeof x.correct==='boolean'&&RECALL.some(q=>q.id===x.id)).slice(-30):[]}
 return s
}
export function stage(s){return s.paid===null?0:s.price===null?1:s.credit===null?2:!s.settled?3:4}
export function ledger(s){
 let b={...INITIAL};
 if(s.paid!==null){b.cash-=s.paid;b.units=100;b.stock=4000;b.debt=4000-s.paid}
 if(s.credit!==null&&s.price!==null){const n=DEMAND[s.price];b.sales=n*s.price;b.cogs=n*40;b.profit=b.sales-b.cogs;b.units-=n;b.stock=b.units*40;b.receivable=s.credit*s.price;b.cash+=b.sales-b.receivable}
 if(s.settled){b.cash+=b.receivable-b.debt;b.receivable=0;b.debt=0}
 b.assets=b.cash+b.stock+b.receivable;b.equity=b.capital+b.profit;b.rhs=b.debt+b.equity;
 return b
}
export function next(s,value){switch(stage(s)){
 case 0:if(!paidOK(value))throw Error('Invalid supplier payment');return {...s,paid:value};
 case 1:if(!PRICES.includes(value))throw Error('Invalid price');return {...s,price:value};
 case 2:if(!creditOK(value))throw Error('Invalid credit units');return {...s,credit:value};
 case 3:return {...s,settled:true};
 default:throw Error('Shift already complete');
}}
export function questions(s){return [
 {id:'asset',prompt:'A different shop has ₹24,000 cash, ₹6,000 stock and ₹2,000 owed by customers. What are its total assets?',answer:32000,why:'Assets = cash + inventory + receivables = ₹24,000 + ₹6,000 + ₹2,000.'},
 {id:'profit',prompt:'Another trader sells 25 items for ₹80 each. Each item cost ₹50. What is gross profit, before other expenses?',answer:750,why:'Gross profit = revenue − cost of goods sold = ₹2,000 − ₹1,250 = ₹750.'},
 {id:'cash',prompt:'A shop with ₹12,000 cash collects ₹1,500 from a debtor and pays ₹2,000 to a creditor. What is its cash balance now?',answer:11500,why:'₹12,000 + ₹1,500 − ₹2,000 = ₹11,500. Neither settlement creates new profit.'}
]}
export function score(s){const qs=questions(s);return qs.filter(q=>s.answers[q.id]===q.answer).length}
export const RECALL=[{id:'r1',prompt:'A shop sells 20 items costing ₹30 each for ₹45 each, all on credit. What is gross profit?',answer:300,why:'20 × (₹45 − ₹30) = ₹300 gross profit. No cash is collected yet.'},{id:'r2',prompt:'A trader buys ₹2,500 stock on credit, starting with ₹10,000 cash and ₹10,000 capital. What are total assets immediately after purchase?',answer:12500,why:'Cash ₹10,000 + stock ₹2,500 = assets ₹12,500. Creditors rise by ₹2,500.'},{id:'r3',prompt:'A trader earns ₹900 gross profit on an earlier credit sale. The debtor pays the full outstanding amount today. How much additional profit does the collection create?',answer:0,why:'Collection converts receivable into cash. No new sales revenue or gross profit arises.'}];
const validDay=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v+'T00:00:00Z'));
export function afterDays(d,n){return new Date(Date.parse(d+'T00:00:00Z')+n*86400000).toISOString().slice(0,10)}
export function recall(s,n,now=Date.now()){if(!s.completed||!Number.isInteger(n)||n<0||n>1000000)throw Error('Invalid recall answer');const q=RECALL[s.reviewIndex],correct=n===q.answer,day=dayIST(now);const last=s.reviewHistory.at(-1);const delay=correct?(last?.correct?7:3):1;return {...s,reviewed:true,reviewIndex:(s.reviewIndex+1)%RECALL.length,reviewDue:afterDays(day,delay),reviewHistory:[...s.reviewHistory,{id:q.id,day,correct}].slice(-30)}}
export function finish(s,now=Date.now()){if(stage(s)!==4||!questions(s).every(q=>Object.hasOwn(s.answers,q.id)))throw Error('Complete all independent questions');return {...s,completed:true,reviewDue:afterDays(dayIST(now),1)}}
export function dayIST(now=Date.now()){return new Date(now+19800000).toISOString().slice(0,10)}
