// A headless browser for serve.py's two builds. Playwright comes from the folder you run in, not from the project:
//   mkdir scratch && cd scratch && npm install playwright@1.63.0 && npx playwright install chromium
// 1.63.0 uses the Chromium 1243 that is in this Mac's cache.
// open() gives a page with its console errors in p.errs. go() changes the address and waits until the page settles.
// Requests to anywhere but this computer are blocked.
const {chromium,devices}=require('module').createRequire(process.cwd()+'/')('playwright');
const B={old:'http://127.0.0.1:5291/dashboard/',new:'http://127.0.0.1:5292/dashboard/'};
exports.B=B;
exports.launch=async()=>chromium.launch({headless:true,channel:'chromium'});
exports.ctx=async(b,o={})=>{const c=await b.newContext({viewport:{width:1280,height:900},locale:'en-CA',acceptDownloads:true,...o});
 await c.route(u=>u.hostname!=='127.0.0.1',r=>r.abort());return c;};
exports.phone=(w=390,h=844)=>({viewport:{width:w,height:h},screen:{width:w,height:h},deviceScaleFactor:2,isMobile:true,hasTouch:true,userAgent:devices['Pixel 7'].userAgent});
exports.open=async(c,v,q='?v=1')=>{const p=await c.newPage();p.errs=[];p.on('console',m=>{if(['error','warning'].includes(m.type())&&!/ERR_FAILED|ERR_BLOCKED/.test(m.text()))p.errs.push(m.text().slice(0,300))});p.on('pageerror',e=>p.errs.push('PAGEERR '+e.message));
 await p.goto(B[v]+q);await exports.ready(p);return p;};
exports.ready=async p=>{await p.waitForSelector('.panel,.error,.right',{timeout:60000});await p.waitForFunction(()=>!/Loading…/.test(document.body.innerText),null,{timeout:60000});await p.evaluate(()=>document.fonts.ready)};
exports.go=async(p,q)=>{await p.evaluate(async q=>{history.pushState(null,'',location.pathname+q);window.dispatchEvent(new PopStateEvent('popstate'));
  const raf=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
  let last='',same=0;for(let i=0;i<300&&same<4;i++){await raf();await new Promise(r=>setTimeout(r,8));const t=document.body.innerHTML.length+'|'+document.title+document.querySelectorAll('svg').length;if(t===last&&!/Loading…/.test(document.body.innerText))same++;else same=0;last=t}},q)};
