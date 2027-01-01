import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('public/universe-casefiles.html','utf8');
const script=html.match(/<script type="module">([\s\S]+?)<\/script>/)?.[1];assert.ok(script);
const main={innerHTML:'',addEventListener(){},focus(){}};
const warning={innerHTML:''},storage=new Map();
const ctx=vm.createContext({console,Date,location:{pathname:'/universe'},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{getElementById:k=>k==='main'?main:warning,querySelectorAll:()=>[],addEventListener(){}}});
vm.runInContext(script,ctx);
assert.equal(vm.runInContext('sectors.length',ctx),7);assert.equal(vm.runInContext('cases.length',ctx),14);
assert.ok(main.innerHTML.includes('Seven ways to think'));
assert.equal(vm.runInContext('new Set(cases.map(c=>c.id)).size',ctx),14);
vm.runInContext('for(const s of sectors){if(sectorCases(s).length!==2)throw Error(s.id);sectorId=s.id;view="sector";render()}',ctx);
for(let i=0;i<14;i++){
 vm.runInContext('choose('+i+')',ctx);
 assert.ok(main.innerHTML.includes('EVIDENCE DESK'));assert.ok(main.innerHTML.includes('Submit investigation'));
 vm.runInContext('const curr'+i+'=cases['+i+']; const rec'+i+'=get(curr'+i+');rec'+i+'.attempt=curr'+i+'.fields?Object.fromEntries(curr'+i+'.fields.map(f=>[f.id,f.answer])):{choice:curr'+i+'.answer};store(curr'+i+',rec'+i+');render()',ctx);
 assert.ok(main.innerHTML.includes('Independent transfer'));assert.ok(main.innerHTML.includes('Case reconstruction correct'));
}
assert.equal(vm.runInContext('cases.filter(c=>c.lab).length',ctx),11);
assert.equal(vm.runInContext('experiment(cases.find(c=>c.id==="breakeven"),200)[2][1]',ctx),'₹0');
assert.equal(vm.runInContext('experiment(cases.find(c=>c.id==="average"),150)[0][1]',ctx),'₹50');
assert.equal(vm.runInContext('experiment(cases.find(c=>c.id==="choice-cost"),60)[1][1]',ctx),20);
vm.runInContext('view="book";render()',ctx);assert.ok(main.innerHTML.includes('The living casebook'));
console.log('PASS Commerce Universe sectors: 7 subject hubs, 14 unique cases, 11 new labs, render and correct-answer paths, casebook and range arithmetic.');
