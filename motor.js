/* Modelos didácticos. Un reto por fecha, común para Ciudad de México. */
(function(root){
"use strict";
const phase = a => ((a%360)+360)%360;
function counts(a,v=.8){const n=Math.round(200*(1+v*Math.cos(a*Math.PI/180)));return [n,400-n]}
function rng(seed){let k=seed>>>0;return n=>{k=(Math.imul(k,1664525)+1013904223)>>>0;return Math.floor(k/4294967296*n)}}
function puzzle(day){
 const r=rng(day*977+31);
 const start=45*r(8),bag=[-135,-90,-45,45,90,135,180];
 let moves=Array.from({length:5},()=>bag.splice(r(bag.length),1)[0]);
 const reachable=new Set();
 for(let i=0;i<4;i++)for(let j=i+1;j<5;j++){
  const end=phase(start+moves[i]+moves[j]);
  if(counts(end)[0]!==counts(start)[0])reachable.add(end)
 }
 const goal=[...reachable][r(reachable.size)];
 const mystery=1+r(3);
 const jobs=[[[3,0,11,2],[6,9,2,5]],[[3,0,6+r(9),2],[4,r(8),2,3]],[[4,0,6+r(8),2],[5,r(8),2,4]]];
 let solutions=Array.from({length:8},(_,v)=>route(jobs,[v&1,(v>>1)&1,v>>2]));
 const best=Math.min(...solutions.map(s=>s.time));
 return {start,moves,goal,mystery,jobs,best}
}
function fringe(m,tests){const mark=(m&1)&&!tests.includes(0),drift=(m&2)&&!tests.includes(1);return mark && drift ? .25 : mark || drift ? .5 : 1}
function route(jobs,picks){
 const end=[0,0],times=[];
 picks.forEach((k,i)=>{end[k]+=jobs[i][k].reduce((a,b)=>a+b,0);times.push(end[k])});
 return {end,times,time:Math.max(...end)}
}
const api={puzzle,phase,counts,fringe,route};
if(typeof module!=='undefined')module.exports=api;else root.Lab=api;
})(globalThis);
