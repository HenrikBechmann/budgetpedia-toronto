// Checks the dashboard's trends of amounts when they are broken down by any lens (cbrief-065). It runs the dashboard's own
// arithmetic (web/dashboard/src) on the dashboard's own data files, outside the browser.
//
//   node ai-scripts/check_trend.mjs               quick: each program or group with its services and activities in one of
//                                                 its years, every measure for programs and up, and one in 40 of the rows below
//   node ai-scripts/check_trend.mjs --years       the same selections in every year that has them (long)
//   node ai-scripts/check_trend.mjs --part 1/5    a fifth of the selections: about half a minute each. Run them side by side, or one
//                                                 after another when the machine is shared. Checks 4 and 5 run in part 1
//   node ai-scripts/check_trend.mjs --list        also lists each difference found
//   node ai-scripts/check_trend.mjs --old DIR     check 1 too: DIR holds a copy of web/dashboard/src from before a change
//
// Needs Node 24 or later (it runs the TypeScript files as they are). Exits 1 if a check fails.
//   1  a trend by its own lens, or by inputs, has the same lines, amounts, names and total as the old code gives
//   2  Trend and One panel, for the same selection, lens, year and measure: the same total; where both split at the same
//      level, the same amounts to the cent, with names that share a code added together; where they don't, the levels, counted
//   3  the lines add up to the total in every year, or are short of it by exactly the rows that are never lines (no activity
//      given, or a $0 placeholder), and a trend with no lines has a reason
//   4  Outsourcing by program, 2019 and 2026, against output/{year}.normalized-budget.csv, read here without that code
//   5  Parks and Recreation under the Budgetpedia groupings: one line, with the known totals, and services by program
//   6  the notes: the codes that a trend asks notes for all belong to its selection's own rows, and include the selection's
//   7  the lenses greyed out split nothing in any year, by any grouping, and never include the one that is on
//   8  at a program under the Budgetpedia groupings, By program and the City service groupings are suggested where they show
//      the selection's services, and only there, in Trend and in One panel (cbrief-068). In Trend, names open only with
//      the selecting lens, so another lens has to show the services themselves, not the City's sections or categories.
//      With --old, "(NEW)" marks a sentence that the old code didn't give there

import { register } from 'node:module'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// The dashboard's imports have no file extension (Vite adds it): add ".ts" for Node
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(spec, ctx, next) {
  if (/^\\.\\.?\\//.test(spec) && !/\\.[a-z]+$/.test(spec)) return next(spec + '.ts', ctx)
  return next(spec, ctx)
}`))

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const at = (...p) => path.join(root, ...p)
const args = process.argv.slice(2), EVERY = args.includes('--years'), LIST = args.includes('--list')
const [PART, PARTS] = args.includes('--part') ? args[args.indexOf('--part') + 1].split('/').map(Number) : [1, 1]
const OLD = args.includes('--old') ? path.resolve(args[args.indexOf('--old') + 1]) : null
const src = f => import(at('web/dashboard/src', f))
const { decode, label } = await src('data.ts')
const model = await src('model.ts')
const json = f => JSON.parse(readFileSync(at('web/dashboard/public/data', f), 'utf8'))
const c = { ...json('common.json'), lensFile: json('lenses.json') }
model.registerLenses(c.lensFile)
const old = OLD && await import(path.join(OLD, 'model.ts'))
if (old) old.registerLenses(c.lensFile)
const years = c.years, ds = years.map(y => decode(json(`year-${y}.json`), c))

let failed = 0
function report(n, title, bad, lines = []) {
  console.log(`\nCheck ${n}: ${title}`)
  for (const l of lines) console.log('  ' + l)
  if (bad.length) {
    failed++
    console.log(`  FAILED: ${bad.length} difference${bad.length > 1 ? 's' : ''}`)
    for (const b of LIST ? bad : bad.slice(0, 10)) console.log('    ' + b)
  } else console.log('  passed')
}
const near = (a, b) => (a === null || b === null ? a === b : Math.abs(a - b) <= 0.006)
const count = (m, k, eg) => { const e = m.get(k) ?? { n: 0, eg }; e.n++; m.set(k, e) }
const counted = m => [...m].sort((a, b) => b[1].n - a[1].n).map(([k, e]) => `${String(e.n).padStart(7)}  ${k}   e.g. ${e.eg}`)

// Every lens as the reader can choose it on either side: each grouping of a lens that has them
const lenses = model.LENSES.flatMap(l => { const g = model.groupingsOf(l.id).map(x => x.id); return g.length ? g : [l.id] })
const MEASURES = ['expenses', 'revenues', 'transfers', 'net']
const depthOf = (lens, p) => {
  const cols = p.map((_, i) => model.LEVELS[lens][i]), col = cols[cols.length - 1]
  return !p.length ? 0 : /commitment|category/.test(col) ? 3 : /^(service|activity)/.test(col) ? 2 : 1
}
const hash = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 1000003; return h }
/** The level that shares out the work: a program, or the last group or line above services and categories. */
const SHARE = { inputs: 'line', 'functions.city': 'city_category' }
/** A part's selections of the outliner in a year. Unless --years, each unit is taken in one of the years that have it. */
function selections(d, lens) {
  const share = SHARE[lens] ?? 'program', out = PART === 1 && (EVERY || d === ds[ds.length - 1]) ? [[]] : []
  const mine = (n, col) => {
    const v = n.path[n.path.length - 1], h = hash(lens + n.path.join('|')), has = ds.filter(x => x.labels[col].includes(v))
    return h % PARTS === PART - 1 && (EVERY || has[Math.floor(h / PARTS) % has.length] === d)
  }
  const walk = (p, inside) => {
    for (const n of model.children(d, lens, p, 'all')) {
      const cols = model.LEVELS[lens].slice(0, n.path.length), col = cols[cols.length - 1], deep = depthOf(lens, n.path)
      const unit = !inside && cols.includes(share)
      if (!inside && !mine(n, col)) { if (!unit && n.hasChildren) walk(n.path, false); continue }
      if (deep < 3 || hash(n.path.join('|')) % 40 === 0) out.push(n.path)
      // Below an activity, only one in eight is opened to look for the rows sampled
      if (n.hasChildren && (deep < 2 || hash(n.path.join('|')) % 8 === 0)) walk(n.path, inside || unit)
    }
  }
  walk([], false)
  return out
}

/** Each row's amount in a year for a measure, from the whole year, since a unit's name may differ from the one selected. */
const kept = new Map()
function amounts(d, m) {
  const k = `${d.year} ${m}`
  if (!kept.has(k)) { const r = model.select(d, 'structure', [], m); kept.set(k, new Map(Array.from(r.idx, (x, j) => [x, r.val[j]]))) }
  return kept.get(k)
}

const bad = { 1: [], 2: [], 3: [], 6: [], 7: [], 8: [] }, says = new Map(), levels = new Map(), totals = new Map(), none = new Map(), offs = new Map(), merged = new Map(), gaps = new Map()
let trends = 0, picks = 0, same = 0
const KINDS = { program_code: 'program_code', service_code: 'service_code', activity_code: 'activity_code' }
ds.forEach((d, yi) => {
  for (const lens of lenses) for (const p of selections(d, lens)) {
    picks++
    const typed = model.isTypeLens(lens) && p.length > 0
    const deep = depthOf(lens, p), h = hash(p.join('|') + d.year)
    for (const m of typed ? ['expenses'] : deep < 2 ? MEASURES : [MEASURES[h % 4]]) {
      const where = `${d.year} ${lens} ${p.join(' > ') || 'City'} (${m})`, eff = model.effectiveMeasure(lens, p, m), got = new Map()
      for (const by of lenses) {
        const t = model.trendBy(c, ds, d.year, lens, p, m, by), name = `${where} by ${by}`
        trends++
        got.set(by, t)
        // 1
        if (old && (by === lens || (model.isTypeLens(by) && !model.isTypeLens(lens)))) {
          const o = by === lens ? old.codeTrend(c, ds, d.year, lens, p, m) : old.inputsTrend(c, ds, d.year, lens, p, m)
          const say = x => JSON.stringify([x.level, x.charted, x.total, x.parts, x.named, x.followed, x.holders, x.codes, x.programs])
          if (say(o) !== say(t)) bad[1].push(name)
        }
        // 2: One panel, for the same year
        const b = model.breakdown(d, lens, p, eff, by, []), total = t.total.values[yi] ?? 0
        if (!near(total, b.total)) {
          if (t.followed) count(totals, 'a service followed to every program that has it in the year', name)
          else bad[2].push(`${name}: total ${total} in Trend, ${b.total} in One panel`)
        } else if (b.rows.idx.length) {
          if (t.level === b.level) {
            const x = t.parts.map(s => s.values[yi]).filter(v => v !== null && Math.abs(v) > 0.006).sort((a, z) => a - z)
            const y = b.groups.map(g => g.amount).filter(v => Math.abs(v) > 0.006).sort((a, z) => a - z)
            // One panel lists a year's names, and Trend the codes: two names can share a code
            const cc = model.codeCol(t.level), z = new Map(), shared = new Map()
            if (cc) b.rows.idx.forEach((r, j) => { const k = label(d, cc, r); z.set(k, (z.get(k) ?? 0) + b.rows.val[j]); shared.set(k, (shared.get(k) ?? new Set()).add(label(d, t.level, r))) })
            const w = [...z.values()].filter(v => Math.abs(v) > 0.006).sort((a, q) => a - q)
            if (x.length === y.length && x.every((v, i) => near(v, y[i]))) same++
            else if (x.length === w.length && x.every((v, i) => near(v, w[i])) && [...shared.values()].some(s => s.size > 1)) count(merged, [...shared].filter(([, s]) => s.size > 1).map(([k, s]) => `${k}: ${[...s].join(' + ')}`).join('; '), name)
            else bad[2].push(`${name}: ${x.length} lines in Trend and ${y.length} in One panel, at ${t.level}`)
          } else {
            const here = t.level ? t.parts.filter(s => s.values[yi] !== null).length : 0
            count(levels, `${by === lens ? 'own lens' : 'another lens'}: Trend at ${t.level ?? 'nothing'}, One panel at ${b.level ?? 'nothing'}; ${here} line${here === 1 ? '' : 's'} in this year`, name)
          }
        }
        // 3
        years.forEach((y, i) => {
          const gap = (t.total.values[i] ?? 0) - t.parts.reduce((a, s) => a + (s.values[i] ?? 0), 0)
          if (!t.level || Math.abs(gap) <= 0.006) return
          // The rows with no activity, and the City's $0 placeholders, are in the total only
          const cc = model.codeCol(t.level), s = t.sel.find(q => q.d.year === y), out = new Map()
          const row = s && amounts(s.d, eff)
          if (cc && s) s.idx.forEach(r => {
            const k = label(s.d, cc, r), e = c.codes[cc.replace('_code', '')]?.[k]
            if (!k || e?.none || e?.hidden) out.set(k || '(no code)', (out.get(k || '(no code)') ?? 0) + (row.get(r) ?? NaN))
          })
          if (near([...out.values()].reduce((a, b) => a + b, 0), gap)) count(gaps, `${y}: $${gap.toFixed(2)} in rows that are never lines (${[...out.keys()].join(', ')})`, name)
          else bad[3].push(`${name}, ${y}: $${gap.toFixed(2)}`)
        })
        if (!t.level) { if (t.none) count(none, t.none, name); else bad[3].push(`${name}: no lines and no reason`) }
        // 6: by lens lines, the codes are in the selection's rows
        if (by !== lens) {
          const has = new Set()
          t.sel.forEach(({ d: e, idx }) => idx.forEach(r => Object.keys(KINDS).forEach(k => has.add(label(e, k, r)))))
          const sel = model.trendSelection(c, ds, d.year, lens, p, eff).codes
          const out = t.codes.filter(k => !has.has(k) && !sel.has(k)), lost = [...sel].filter(k => !t.codes.includes(k))
          if (out.length || lost.length) bad[6].push(`${name}: ${out.join(', ')} not in the selection; ${lost.join(', ')} missing`)
        }
      }
      // 8
      const PROGRAMS = ['structure', 'organization', 'functions'].includes(lens) && deep === 1
      for (const [view, why, at] of [['Trend', got.get('functions').level ? '' : got.get('functions').none, l => got.get(l).level],
        ['One panel', model.breakdown(d, lens, p, eff, 'functions', []).reason, l => model.breakdown(d, lens, p, eff, l, []).level]]) {
        const asks = /^Services aren't shown/.test(why ?? ''), alone = PROGRAMS && /^Everything here is in one program,/.test(why ?? '')
        if (!asks && !alone) continue
        const shows = l => (view === 'Trend' && l !== lens ? /^service/ : /^(service|city_section|city_category)/).test(at(l) ?? ''), x = [shows('structure'), shows('functions.city')]
        if (/By program/.test(why) !== x[0] || /City service groupings/.test(why) !== x[1]) bad[8].push(`${view}, ${where}: "${why}", by program at ${at('structure')}, City groupings at ${at('functions.city')}`)
        const was = old && (view === 'Trend' ? old.trendBy(c, ds, d.year, lens, p, m, 'functions').none : old.breakdown(d, lens, p, eff, 'functions', []).reason)
        count(says, `${view}: ${why}${old && was !== why ? ' (NEW)' : ''}  [By program: ${at('structure')}; City: ${at('functions.city')}]`, where)
      }
      // 7, for the usual view and for each other lens on
      if (deep < 2 && !typed && m !== MEASURES[h % 4]) continue
      const off = model.trendOff(c, ds, d.year, lens, p, m, lens, false)
      for (const l of model.LENSES) {
        const ids = lenses.filter(x => model.baseOf(x) === l.base), empty = ids.every(x => !got.get(x).level), own = l.base === model.baseOf(lens)
        if (own ? off[l.id] !== undefined : (off[l.id] !== undefined) !== empty) bad[7].push(`${where}: ${l.id}`)
        if (off[l.id] !== undefined) count(offs, `${l.id}: ${off[l.id]}`, where)
      }
    }
  }
})
console.log(`${picks} selections, ${trends} trends`)
if (old) report(1, 'the same as the old code gives, by the own lens and by inputs', bad[1])
report(2, 'Trend and One panel agree', bad[2], [`${same} split at the same level, with the same amounts`, 'Two names with one code, one line in Trend:', ...counted(merged), 'Totals that differ:', ...counted(totals), 'Levels that differ:', ...counted(levels)])
report(3, 'the lines add up to the total, and no lines means a reason', bad[3], ['Money in the total only:', ...counted(gaps), 'No lines:', ...counted(none)])

// 4: from the files, without the dashboard's code
if (PART === 1) {
  const bad = [], lines = []
  const read = text => {
    const rows = []; let row = [], f = '', q = false
    for (let i = 0; i < text.length; i++) {
      const ch = text[i]
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++ } else q = false } else f += ch } else if (ch === '"') q = true
      else if (ch === ',') { row.push(f); f = '' } else if (ch === '\n') { row.push(f.replace(/\r$/, '')); rows.push(row); row = []; f = '' } else f += ch
    }
    if (f || row.length) { row.push(f); rows.push(row) }
    const head = rows.shift().map(h => h.replace(/^\uFEFF/, ''))
    return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])))
  }
  const LINE = args.includes('--line') ? args[args.indexOf('--line') + 1] : 'Outsourcing'
  const t = model.trendBy(c, ds, 2026, 'inputs', ['expense', LINE], 'expenses', 'structure')
  if (t.level !== 'program') bad.push(`the lines are at ${t.level}, not at the program`)
  for (const y of [2019, 2026]) {
    const sums = new Map(), rows = read(readFileSync(at('output', `${y}.normalized-budget.csv`), 'utf8'))
    for (const r of rows) if (r.group === LINE && r.adj_type === 'expense') sums.set(r.program, (sums.get(r.program) ?? 0) + Number(r.amount))
    const x = [...sums.values()].filter(v => Math.abs(v) > 0.006).sort((a, b) => a - b)
    const z = t.parts.map(s => s.values[years.indexOf(y)]).filter(v => v !== null && Math.abs(v) > 0.006).sort((a, b) => a - b)
    lines.push(`${y}: ${x.length} programs, $${x.reduce((a, b) => a + b, 0).toFixed(2)} in output/`)
    if (!x.length || x.length !== z.length || x.some((v, i) => !near(v, z[i]))) bad.push(`${y}: ${x.length} programs in output/, ${z.length} in Trend, or their amounts differ`)
  }
  report(4, `${LINE} by program against output/`, bad, lines)
}
// 5
if (PART === 1) {
  const bad = [], known = [433.6, 420.7, 416.2, 443.1, 448.2, 480.5, 526.0, 476.5], d = ds[ds.length - 1]
  const find = p => { for (const n of model.children(d, 'functions', p, 'all')) { if (n.label === 'Parks and Recreation' && !model.children(d, 'functions', n.path, 'all').some(k => k.label === n.label)) return n.path; const f = find(n.path); if (f) return f } return null }
  const p = find([]), t = model.trendBy(c, ds, d.year, 'functions', p, 'expenses', 'functions'), s = model.trendBy(c, ds, d.year, 'functions', p, 'expenses', 'structure')
  const v = t.total.values.map(x => (x / 1e6).toFixed(1))
  if (t.level || v.some((x, i) => x !== known[i].toFixed(1))) bad.push(`level ${t.level}, ${v.join(', ')}`)
  if (s.level !== 'service') bad.push(`by program it is at ${s.level}`)
  report(5, 'Parks and Recreation', bad, [`${p.join(' > ')}: ${v.join(', ')} (millions); by program, ${s.parts.length} services`])
}
report(6, 'the notes asked for', bad[6])
report(7, 'the lenses greyed out', bad[7], counted(offs))
report(8, 'the groupings suggested', bad[8], counted(says))
console.log(failed ? `\n${failed} check${failed > 1 ? 's' : ''} failed` : '\nAll the checks passed')
process.exit(failed ? 1 : 0)
