import assert from 'node:assert/strict';
import {simulate,OPTIONS,BASELINE,ASSESSMENT,REVISION,fresh,normalize,complete,review,result,dayIST,afterDays} from '../../src/lib/commerceUniverse.js';
for(const option of OPTIONS){const b=simulate(option.id);assert.equal(b.cash,50000-option.paid);assert.equal(b.stock,4000);assert.equal(b.creditors,4000-option.paid);assert.equal(b.capital,50000);assert.equal(b.profit,0);assert.equal(b.assets,b.equityAndLiabilities);assert.ok(b.balanced);assert.equal(b.units,100)}
assert.throws(()=>simulate('arbitrary'));
const now=Date.parse('2027-01-01T18:31:00Z');
assert.equal(dayIST(now),'2027-01-02');assert.equal(afterDays('2027-01-31',1),'2027-02-01');
assert.throws(()=>complete(fresh(),now));
let s={...fresh(),baseline:BASELINE.correct,choice:'split',step:4,writtenReviewed:true,answers:Object.fromEntries(ASSESSMENT.map(q=>[q.id,q.correct]))};
s=complete(s,now);assert.equal(s.reviewDue,'2027-01-03');assert.equal(s.step,5);assert.equal(result(s).correct,3);assert.deepEqual(normalize(s),s);
s=review(s,REVISION[0].correct,now);assert.equal(s.reviewDue,'2027-01-05');assert.equal(s.reviewIndex,1);s=review(s,1,now);assert.equal(s.reviewDue,'2027-01-03');assert.equal(s.reviews[1].correct,false);assert.equal(s.reviewIndex,2);
assert.equal(normalize({version:1,step:5,choice:'bogus',baseline:99,completedOn:'bad'}).step,0);
assert.equal(normalize({...fresh(),step:5,choice:'cash',baseline:1}).step,4);
assert.deepEqual(normalize(null),fresh());
console.log('PASS Commerce Universe: 3 payment branches balance, capital and profit invariant, assessment gates, review timing in IST, progress validation.');
