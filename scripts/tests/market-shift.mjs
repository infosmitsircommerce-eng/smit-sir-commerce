import assert from 'node:assert/strict';
import {fresh,next,ledger,normalize,PRICES,DEMAND,questions,finish,score,stage,recall,RECALL} from '../../src/lib/marketShift.js';
let branches=0;
for(let paid=0;paid<=4000;paid+=500)for(const p of PRICES)for(const credit of [0,10]){
 let s=fresh();assert.equal(stage(s),0);
 s=next(s,paid);let b=ledger(s);assert.equal(b.assets,b.rhs);assert.equal(b.cash,50000-paid);assert.equal(b.debt,4000-paid);assert.equal(b.profit,0);
 s=next(s,p);assert.equal(ledger(s).profit,0);
 s=next(s,credit);b=ledger(s);assert.equal(b.assets,b.rhs);assert.equal(b.units,100-DEMAND[p]);assert.equal(b.profit,DEMAND[p]*(p-40));assert.equal(b.receivable,credit*p);assert.equal(b.cash,50000-paid+(DEMAND[p]-credit)*p);
 const prev=b;s=next(s,true);b=ledger(s);assert.equal(b.assets,b.rhs);assert.equal(b.profit,prev.profit);assert.equal(b.cash,prev.cash+prev.receivable-prev.debt);assert.equal(b.receivable,0);assert.equal(b.debt,0);
 assert.throws(()=>finish(s));s=finish({...s,answers:Object.fromEntries(questions(s).map(q=>[q.id,q.answer]))});assert.equal(score(s),3);assert.deepEqual(normalize(s),s);branches++;
}
assert.throws(()=>next(fresh(),9999));assert.equal(stage(normalize({version:2,paid:500,price:99,credit:10,settled:true})),1);
console.log('PASS Market Shift: '+branches+' fully balanced transaction paths, demand schedule, sale and settlement invariants, independent assessment and validated saved state.');

let rev=next(next(next(next(fresh(),2000),60),10),true);rev=finish({...rev,answers:Object.fromEntries(questions(rev).map(q=>[q.id,q.answer]))},Date.parse('2027-01-01T12:00:00Z'));assert.equal(rev.reviewDue,'2027-01-02');rev=recall(rev,RECALL[0].answer,Date.parse('2027-01-02T12:00:00Z'));assert.equal(rev.reviewDue,'2027-01-05');assert.equal(rev.reviewIndex,1);rev=recall(rev,0,Date.parse('2027-01-05T12:00:00Z'));assert.equal(rev.reviewDue,'2027-01-06');assert.deepEqual(normalize(rev),rev);console.log('PASS Memory Lab: rotating recall prompts, IST scheduling and persisted attempts.');
