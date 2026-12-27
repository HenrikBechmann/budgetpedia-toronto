// Compares what gen.cjs saved, apart from version numbers and dates, and shows the first differences of each kind.
//   node cmp.cjs g-LENS.jsonl [how many to show] [characters of each]
const fs=require('fs');const [,,file,show='2',W='260']=process.argv;const R=fs.readFileSync(file,'utf8').trim().split('\n').map(l=>JSON.parse(l));
const no=s=>s.replace(/version 1 \(beta\)/g,'version VER').replace(/127.0.0.1:529\d/g,'').replace(/\b1\.3\b(\.2)?( \(beta\))?|\b1\.[4-7]\.\d\b( \(beta\))?/g,'VER').replace(/(?:December 2\d, 2026|2026-12-2\d)( \(\d\))?/g,'DATE');
const F={};let ok=0;const f=(k,r,a,b)=>{let i=0;while(a[i]===b[i]&&i<a.length)i++;(F[k]??=[]).push(r.q+'\n   O '+a.slice(Math.max(0,i-50),i+ +W)+'\n   N '+b.slice(Math.max(0,i-50),i+ +W))};
const cnt={views:R.length,csv:0,svg:0,tables:0,moves:0};
for(const r of R){const{o,n}=r;cnt.csv+=n.csv.length;cnt.svg+=n.svg.length;cnt.tables+=n.tables.length;if(n.moves.length)cnt.moves++;
 for(const k of ['url','title','h2','tables','csv','svg','txt','left']){const a=no([o[k]].flat().join('\n§')),b=no([n[k]].flat().join('\n§'));if(a!==b)f(k+(n.moves.length?' (moves)':''),r,a,b);else ok++}
 if(n.over>o.over)f('wider',r,String(o.over),String(n.over))}
console.log(file,cnt,'same',ok);for(const k in F)console.log('== '+k+': '+F[k].length+'\n'+F[k].slice(0,+show).join('\n'));
