import assert from 'node:assert/strict';
import fs from 'node:fs';import vm from 'node:vm';
const html=fs.readFileSync('public/commerce-chronicle.html','utf8');
const script=html.match(/<script type="module">([\s\S]+?)<\/script>/)?.[1];assert.ok(script);
const dom=new Map(),storage=new Map();
const doc={getElementById(id){if(!dom.has(id))dom.set(id,{innerHTML:'',textContent:'',focus(){}});return dom.get(id)},querySelectorAll(){return[]},addEventListener(){}};
const ctx=vm.createContext({console,Date,URLSearchParams,location:{search:''},document:doc,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}});
vm.runInContext(script,ctx);const run=s=>vm.runInContext(s,ctx);
assert.equal(run('editions.length'),7);assert.equal(run('new Set(editions.map(e=>e.subject)).size'),7);
assert.equal(run('dateIST(Date.parse("2027-01-01T18:30:00Z"))'),'2027-01-02');assert.equal(run('today("2027-01-03").id'),'delegation');assert.equal(run('today("2027-01-30").id'),'memo');assert.equal(run('released("2027-01-03").length'),3);
for(let i=0;i<7;i++){run('selected=editions['+i+'].id;view="issue";render()');assert.ok(dom.get('main').innerHTML.includes('INDEPENDENT CHECKPOINT'));assert.ok(run('record(editions['+i+'],editions['+i+'].answer,false,"2027-01-01")'));assert.equal(run('record(editions['+i+'],editions['+i+'].answer)'),false);run('render()');assert.ok(dom.get('main').innerHTML.includes('First attempt saved'))}
assert.equal(run('metrics(editions[0],120)[1][1]'),'₹10,800');assert.equal(run('metrics(editions[0],100)[2][1]'),'Not measured');assert.equal(run('metrics(editions[1],5)[2][1]'),'₹10,000');assert.equal(run('metrics(editions[3],1000)[2][1]'),'₹2,000');assert.equal(run('metrics(editions[4],60)[2][1]'),120);
run('record(editions[0],.5,true,"2027-01-02")');assert.equal(run('state.records.popcorn.reviewDue'),'2027-01-05');run('record(editions[0],1,true,"2027-01-05")');assert.equal(run('state.records.popcorn.reviewDue'),'2027-01-06');assert.equal(run('Object.keys(normalize(JSON.parse(localStorage.getItem(KEY))).records).length'),7);
run('view="archive";state.filters.board="GSEB";state.filters.grade="12";render()');assert.equal((dom.get('main').innerHTML.match(/data-issue=/g)||[]).length,2);run('view="recall";render()');assert.ok(dom.get('main').innerHTML.includes('RECALL DESK'));assert.ok(fs.readFileSync('public/universe-casefiles.html','utf8').includes('href="/commerce-chronicle"'));assert.ok(fs.readFileSync('src/components/home/MobileLearningHome.jsx','utf8').includes('href="/commerce-chronicle"'));console.log('PASS Commerce Chronicle: seven subject editions, IST spotlight dates, original exam checks, arithmetic, archive filters, persisted recall, live navigation contracts.');
