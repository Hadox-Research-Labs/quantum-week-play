const test=require('node:assert/strict');
const {puzzle,phase,fringe,route,counts}=require('./motor.js');
const counter=new Set();
for(let day=0;day<365;day++){
 let d=new Date(Date.UTC(2027,0,1+day)),id=Number(d.toISOString().slice(0,10).replaceAll('-',''));
 let p=puzzle(id),a=counts(p.goal);test.deepEqual(p,puzzle(id));
 test.equal(new Set(p.moves).size,5);
 test.notEqual(a[0],counts(p.start)[0]);test.equal(a[0]+a[1],400);
 test.ok(p.moves.some((x,i)=>p.moves.some((y,j)=>i!==j&&counts(phase(p.start+x+y))[0]===a[0])));
 let b=fringe(p.mystery,[]);test.equal(+(fringe(p.mystery,[0])>b)+2*(fringe(p.mystery,[1])>b),p.mystery);
 counter.add(p.mystery);
 const total=(k,i)=>p.jobs[k][i].reduce((x,y)=>x+y);
 const ends=Array.from({length:8},(_,mask)=>Math.max(...[0,1].map(i=>[0,1,2].reduce((s,k)=>s+(((mask>>k)&1)===i?total(k,i):0),0))));
 test.equal(p.best,Math.min(...ends));test.deepEqual(route(p.jobs,[1]).end,[0,22]);
 test.deepEqual(route(p.jobs,[0]).end,[16,0]);
}
test.equal(counter.size,3);test.deepEqual(counts(90),[200,200]);
console.log('365 días comprobados. Los tres juegos tienen solución.');
