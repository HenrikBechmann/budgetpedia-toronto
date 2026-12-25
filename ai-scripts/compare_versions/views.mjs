// Lists the selections in each lens, to four levels, from a source tree's own code and data. Writes views.json in the current folder.
//   node views.mjs TREE     (TREE is the full path of a folder that holds web/dashboard/. It takes more than two minutes: run it in the background.)
import { register } from 'node:module'
import { readFileSync, writeFileSync } from 'node:fs'
register('data:text/javascript,' + encodeURIComponent(`export async function resolve(s,c,n){ if(/^\\.\\.?\\//.test(s)&&!/\\.[a-z]+$/.test(s)) return n(s+'.ts',c); return n(s,c)}`))
const root=process.argv[2]+'/web/dashboard/'
const {decode}=await import(root+'src/data.ts'), M=await import(root+'src/model.ts')
const j=f=>JSON.parse(readFileSync(root+'public/data/'+f,'utf8'))
const c={...j('common.json'),lensFile:j('lenses.json')}; M.registerLenses(c.lensFile)
const D=Object.fromEntries(c.years.map(y=>[y,decode(j(`year-${y}.json`),c)]))
const out={}
for(const l of M.LENSES) for(const g of (l.groupings??[{id:l.id}])) {
  const lens=g.id, seen=new Map()
  for(const y of c.years){ const rec=(path,depth)=>{ if(depth>4)return; for(const n of M.children(D[y],lens,path,'all')){ const p=n.path, k=p.join('|'); if(!seen.has(k)||y===2026) seen.set(k,{path:p,year:y,depth:p.length}); if(n.hasChildren) rec(p,depth+1)}}; rec([],0)}
  out[lens]=[...seen.values()]
  const by={}; for(const s of out[lens]) by[s.depth]=(by[s.depth]??0)+1
  console.log(lens, M.LENS_INFO[lens]?.base, M.LENS_INFO[lens]?.def?.grouping, !!M.LENS_INFO[lens]?.restated, by)
}
writeFileSync('views.json',JSON.stringify(out))
console.log(c.lensFile.filters.map(f=>f.id+':'+f.values.map(v=>v.value)))
