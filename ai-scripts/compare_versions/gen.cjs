// Opens the same views in both builds, and saves the text, tables, downloads and charts of each to g-LENS.jsonl.
//   node gen.cjs LENS N     (LENS as in views.json; N selections, in rotating measures, years and settings; needs views.json here)
// Then: node cmp.cjs g-LENS.jsonl
const L=require('./lib.cjs'),fs=require('fs');const V=JSON.parse(fs.readFileSync('views.json'));
const [,,lens,N,off='0']=process.argv;const samp=(a,n)=>a.length<=n?a:a.filter((_,i)=>Math.floor(i*n/a.length)!==Math.floor((i-1)*n/a.length));
const enc=o=>'?v=1&'+Object.entries(o).filter(([,v])=>v!==undefined&&v!=='').map(([k,v])=>k+'='+encodeURIComponent(v)).join('&');
const lq={structure:{},inputs:{left:'inputs'},organization:{left:'organization'},functions:{left:'functions'},'functions.city':{left:'functions',grouping:'city'}}[lens];
const ms=['','revenues','net','transfers','from','to'],ex=[{},{show:'chart'},{dollars:2026},{per:100000},{filter:'funding:rate-supported'},{filter:'funding:tax-supported',show:'chart'},{bars:'percent'},{figures:'staffing'}],ys=[2019,2020,2021,2022,2023,2024,2025,''];
const Q=[];let i=+off;const S=[null,...samp(V[lens].filter(s=>s.depth<=4),+N)];
S.forEach((s,k)=>{const m=ms[i%6],e=ex[(i*5+(i>>3))%8],y=ys[(i*3)%8];const n=S[(k+1)%S.length];const base={...lq,measure:m,...e,year:y,select:s?s.path.join('|'):''};
 Q.push(enc(base));if(i%2===0)Q.push(enc({...base,mode:'compare',year2:ys[(i+3)%7]||2025,select2:n?n.path.join('|'):''}));if(i%2===1)Q.push(enc({...base,mode:'trend'}));if(i%4===1)Q.push(enc({...base,right:['inputs','organization','structure'].find((r,k)=>r!==(lq.left||'structure')&&k>=i%3)||'inputs'}));i++});
const init=()=>{window.__blobs=[];const o=URL.createObjectURL;URL.createObjectURL=b=>{window.__blobs.push(b);return o.call(URL,b)};const k=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download){window.__dl=this.download;return}k.call(this)}};
const grab=async()=>{const T=e=>(e.innerText||'').replace(/[\u00ad\u200b]/g,'').replace(/\s+/g,' ').trim();const r={url:location.search,title:document.title,csv:[],svg:[]};
 const cl=[...document.querySelectorAll('button')];
 for(const b of cl.filter(b=>/^Download the table/.test(b.textContent))){window.__blobs=[];b.click();await new Promise(r=>setTimeout(r,0));r.csv.push(window.__dl+'\n'+(window.__blobs[0]?await window.__blobs[0].text():''))}
 for(const b of cl.filter(b=>/SVG/.test(b.textContent)&&!b.disabled)){window.__blobs=[];b.click();for(let i=0;i<40&&!window.__blobs.length;i++)await new Promise(r=>setTimeout(r,10));r.svg.push(window.__blobs[0]?await window.__blobs[0].text():'')}
 const R=document.querySelector('.right');
 r.moves=[...document.querySelectorAll('.moves')].map(T);
 r.h2=[...R.querySelectorAll('h2')].map(T);r.tables=[...R.querySelectorAll('table')].map(t=>[...t.rows].map(x=>[...x.cells].map(T).join('\t')).join('\n'));
 const hide=[...document.querySelectorAll('.phead,.ptitle .year,.moves,select')];hide.forEach(e=>e.style.display='none');r.txt=T(R);r.left=T(document.querySelector('.left')||document.createElement('i'));r.over=document.documentElement.scrollWidth-innerWidth;hide.forEach(e=>e.style.display='');return r};
(async()=>{const b=await L.launch();const c=await L.ctx(b);await c.addInitScript(init);const out=fs.createWriteStream(`g-${lens}.jsonl`);
try{const po=await L.open(c,'old'),pn=await L.open(c,'new');console.log(lens,Q.length);for(const q of Q){const r={q};for(const [n,p] of [['o',po],['n',pn]]){await p.bringToFront();await L.go(p,q);r[n]=await p.evaluate(grab)}out.write(JSON.stringify(r)+'\n')}
console.log('errs',po.errs.slice(0,3),pn.errs.length,pn.errs.slice(0,3))}finally{await b.close();out.end()}})()
