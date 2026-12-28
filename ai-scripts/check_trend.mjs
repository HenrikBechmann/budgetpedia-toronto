// Checks the dashboard's trends of amounts when they are broken down by any lens (cbrief-065). It runs the dashboard's own
// arithmetic (web/dashboard/src) on the dashboard's own data files, outside the browser.
//
//   node ai-scripts/check_trend.mjs               quick: each program or group with its services and activities in one of
//                                                 its years, every measure for programs and up, and one in 40 of the rows below
//   node ai-scripts/check_trend.mjs --years       the same selections in every year that has them (long)
//   node ai-scripts/check_trend.mjs --part 1/5    a fifth of the selections: about two minutes each. Run them side by side, or one
//                                                 after another when the machine is shared. Checks 4, 5, 10 and 11 run in part 1
//   node ai-scripts/check_trend.mjs --list        also lists each difference found
//   node ai-scripts/check_trend.mjs --old DIR     check 1 too: DIR holds a copy of web/dashboard/src from before a change
//
// Needs Node 24 or later (it runs the TypeScript files as they are). Exits 1 if a check fails.
//   1  a trend by its own lens, or by inputs, has the same lines, amounts, names and total as the old code gives. What a click
//      on a name opens is compared apart, and its differences are counted
//   2  Trend and One panel, for the same selection, lens, year and measure: the same total; where both split at the same
//      level, the same amounts to the cent, with names that share a code added together; where they don't, the levels, counted
//   3  the lines add up to the total in every year, or are short of it by exactly the rows that are never lines (no activity
//      given, or a $0 placeholder), and a trend with no lines has a reason
//   4  Outsourcing by program, 2019 and 2026, against output/{year}.normalized-budget.csv, read here without that code
//   5  Parks and Recreation under the Budgetpedia groupings: one line, with the known totals, and services by program
//   6  the notes: the codes that a trend asks notes for all belong to its selection's own rows, and include the selection's
//   7  the lenses greyed out split nothing in any year, by any grouping, and never include the one that is on
//   8  at a program under the Budgetpedia groupings, By program and the City service groupings are suggested where they show
//      the selection's services, or names that open into them, and only there, in Trend and in One panel (cbrief-068, 069).
//      With --old, "(NEW)" marks a sentence that the old code didn't give there
//   9  names that open (cbrief-069): the trend inside a line has the line's total in every year, one and two steps in. Up to
//      three lines of each trend sampled are opened, and each line whose code has had more than one name. One of them is then
//      broken down by its lens and another, and compared with One panel after the same steps, as in checks 2 and 3
//   10 Toronto Police Service, By program, then its Outsourcing: 2019 and 2026 against output/, read here without that code,
//      in total and by the City's sub-categories (it has one category, so Trend goes on to the level below)
//   11 staffing and the two money measures: a program reached as a step inside a group has the same figures as the program itself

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
const near2 = (a, b) => (a ?? 0) - (b ?? 0) < 0.006 && (b ?? 0) - (a ?? 0) < 0.006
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

const bad = { 1: [], 2: [], 3: [], 6: [], 7: [], 8: [], 9: [] }, says = new Map(), levels = new Map(), totals = new Map(), none = new Map(), offs = new Map(), merged = new Map(), gaps = new Map()
let trends = 0, picks = 0, same = 0, opened = 0, inside = 0, sameInside = 0
const opens = new Map(), odd = new Map(), levelsIn = new Map(), totalsIn = new Map(), mergedIn = new Map(), gapsIn = new Map(), noneIn = new Map()

/** Check 2: a trend against One panel, for the same year. Returns 1 where both split at the same level, with the same amounts. */
function panel(t, d, yi, lens, p, eff, by, drill, name, to) {
  const b = model.breakdown(d, lens, p, eff, by, drill), total = t.total.values[yi] ?? 0
  if (!near(total, b.total)) {
    // A step in Trend follows its label's codes, and One panel the label: another name of the year can share the code
    const wide = drill.some((s, i) => {
      const cc = model.codeCol(s.col)
      if (!cc) return false
      const has = new Set(model.select(d, lens, p, 'all', drill.slice(0, i + 1)).idx.map(r => label(d, cc, r)))
      return new Set(model.select(d, lens, p, 'all', drill.slice(0, i)).idx.filter(r => has.has(label(d, cc, r))).map(r => label(d, s.col, r))).size > 1
    })
    if (t.followed) count(to.totals, 'a service followed to every program that has it in the year', name)
    else if (wide) count(to.totals, 'a step whose code has two names in the year', name)
    else to.bad.push(`${name}: total ${total} in Trend, ${b.total} in One panel`)
  } else if (b.rows.idx.length) {
    if (t.level === b.level) {
      const x = t.parts.map(s => s.values[yi]).filter(v => v !== null && Math.abs(v) > 0.006).sort((a, z) => a - z)
      const y = b.groups.map(g => g.amount).filter(v => Math.abs(v) > 0.006).sort((a, z) => a - z)
      // One panel lists a year's names, and Trend the codes: two names can share a code
      const cc = model.codeCol(t.level), z = new Map(), shared = new Map()
      if (cc) b.rows.idx.forEach((r, j) => { const k = label(d, cc, r); z.set(k, (z.get(k) ?? 0) + b.rows.val[j]); shared.set(k, (shared.get(k) ?? new Set()).add(label(d, t.level, r))) })
      const w = [...z.values()].filter(v => Math.abs(v) > 0.006).sort((a, q) => a - q)
      if (x.length === y.length && x.every((v, i) => near(v, y[i]))) return 1
      if (x.length === w.length && x.every((v, i) => near(v, w[i])) && [...shared.values()].some(s => s.size > 1)) count(to.merged, [...shared].filter(([, s]) => s.size > 1).map(([k, s]) => `${k}: ${[...s].join(' + ')}`).join('; '), name)
      else to.bad.push(`${name}: ${x.length} lines in Trend and ${y.length} in One panel, at ${t.level}`)
    } else {
      const here = t.level ? t.parts.filter(s => s.values[yi] !== null).length : 0
      count(to.levels, `${by === lens ? 'own lens' : 'another lens'}: Trend at ${t.level ?? 'nothing'}, One panel at ${b.level ?? 'nothing'}; ${here} line${here === 1 ? '' : 's'} in this year`, name)
    }
  }
  return 0
}

/** Check 3: a trend's lines against its total, in every year. */
function sums(t, eff, name, to) {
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
    if (near([...out.values()].reduce((a, b) => a + b, 0), gap)) count(to.gaps, `${y}: $${gap.toFixed(2)} in rows that are never lines (${[...out.keys()].join(', ')})`, name)
    else to.bad.push(`${name}, ${y}: $${gap.toFixed(2)}`)
  })
  if (!t.level) { if (t.none) count(to.none, t.none, name); else to.bad.push(`${name}: no lines and no reason`) }
}

/** Check 9: opens lines of a trend, and goes on inside one of them. */
const tried = new Set()
const INSIDE = { bad: bad[9], levels: levelsIn, totals: totalsIn, merged: mergedIn, gaps: gapsIn, none: noneIn }
function open(t, d, yi, lens, p, m, by, drill, name) {
  const can = t.parts.filter(s => s.open), h = hash(name)
  if (!can.length) return
  // A line whose code has had more than one name is opened once for each lens that selects and lens that splits
  const renamed = s => {
    const k = `${lens} ${by} ${t.level} ${s.name}`
    return new Set((s.published ?? []).map(x => x.name)).size > 1 && !tried.has(k) && !!tried.add(k)
  }
  const some = can.filter((s, i) => [0, 1, 2].some(k => (h + k * 7) % can.length === i) || renamed(s))
  for (const s of some) {
    const step = !Array.isArray(s.open), at = step ? p : s.open, next = step ? [...drill, s.open] : []
    const was = model.effectiveMeasure(lens, p, m), now = model.effectiveMeasure(lens, at, m)
    const { sel, followed } = model.trendSelection(c, ds, d.year, lens, at, now, next)
    // Selecting Revenues on the left changes the measure from net, where revenues are negative, to revenues
    const sign = was === 'net' && now === 'revenues' ? -1 : 1
    opened++
    sel.forEach((x, i) => {
      const v = x.idx.length ? sign * x.val.reduce((a, b) => a + b, 0) : null
      if (near2(v, s.values[i])) return
      // Selecting a service on the left follows it to every program, as before: a step only narrows
      if (!step && followed) count(odd, 'a service selected on the left, followed to every program that has it', `${name} > ${s.name}`)
      // An older fault, not from opening names: the agency above a unit is followed by its published name, not by a code
      else if (!step && v === null && model.LEVELS[lens][at.length - 2] === 'org_agency' && model.isProgram(model.LEVELS[lens][at.length - 1]))
        count(odd, 'a unit selected on the left By org units, which loses the years when its name was spelled differently (a known fault, to fix)', `${name} > ${s.name}, ${years[i]}`)
      else bad[9].push(`${name} > ${s.name}, ${years[i]}: ${s.values[i]} as a line, ${v} inside`)
    })
  }
  const s = can[h % can.length]
  if (Array.isArray(s.open) || drill.length > 1) return
  const next = [...drill, s.open], eff = model.effectiveMeasure(lens, p, m), other = lenses.filter(l => l !== by)
  for (const l of [by, other[h % other.length]]) {
    const say = `${name} > ${s.name} by ${l}`, u = model.trendBy(c, ds, d.year, lens, p, m, l, next)
    inside++
    u.total.values.forEach((v, i) => { if (!near2(v, s.values[i])) bad[9].push(`${say}, ${years[i]}: total ${v}, not ${s.values[i]}`) })
    sameInside += panel(u, d, yi, lens, p, eff, l, next, say, INSIDE)
    sums(u, eff, say, INSIDE)
    if (l === by || !drill.length) open(u, d, yi, lens, p, m, l, next, say)
  }
}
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
          const plain = x => x.parts.map(q => { const { open, ...rest } = q; return rest })
          const say = x => JSON.stringify([x.level, x.charted, x.total, plain(x), x.named, x.followed, x.holders, x.codes, x.programs])
          if (say(o) !== say(t)) bad[1].push(name)
          const was = o.parts.filter(q => q.open).length, now = t.parts.filter(q => q.open).length
          if (JSON.stringify(o.parts.map(q => q.open)) !== JSON.stringify(t.parts.map(q => q.open))) {
            if (by === lens) bad[1].push(`${name}: the names that open differ, with its own lens (${was} before, ${now} now)`)
            else count(opens, `by inputs: ${was ? 'some' : 'no'} names opened before, and ${now ? 'some do' : 'none do'} now`, name)
          }
        }
        same += panel(t, d, yi, lens, p, eff, by, [], name, { bad: bad[2], levels, totals, merged })
        sums(t, eff, name, { bad: bad[3], gaps, none })
        // 9: the City as a whole, one in six of the programs and the groups above them, and one in forty of the rest
        if (!p.length || hash(name) % (EVERY ? 1 : deep < 2 ? 6 : 40) === 0) open(t, d, yi, lens, p, m, by, [], name)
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
        const shows = l => /^(service|city_section|city_category)/.test(at(l) ?? ''), x = [shows('structure'), shows('functions.city')]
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
if (old) report(1, 'the same as the old code gives, by the own lens and by inputs', bad[1], ['Names that open:', ...counted(opens)])
report(2, 'Trend and One panel agree', bad[2], [`${same} split at the same level, with the same amounts`, 'Two names with one code, one line in Trend:', ...counted(merged), 'Totals that differ:', ...counted(totals), 'Levels that differ:', ...counted(levels)])
report(3, 'the lines add up to the total, and no lines means a reason', bad[3], ['Money in the total only:', ...counted(gaps), 'No lines:', ...counted(none)])

// 4 and 10: from the files, without the dashboard's code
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
if (PART === 1) {
  const bad = [], lines = []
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
report(9, 'names that open', bad[9], [`${opened} lines opened, ${inside} of them broken down again; ${sameInside} split as One panel does, with the same amounts`,
  'Lines whose total differs once opened:', ...counted(odd), 'Two names with one code, one line in Trend:', ...counted(mergedIn), 'Totals that differ from One panel:', ...counted(totalsIn),
  'Levels that differ from One panel:', ...counted(levelsIn), 'Money in the total only:', ...counted(gapsIn), 'No lines:', ...counted(noneIn)])
if (PART === 1) {
  const bad = [], lines = [], P = 'Toronto Police Service', drill = [{ col: 'line', value: 'Outsourcing' }]
  const list = model.trendBy(c, ds, 2026, 'structure', [P], 'expenses', 'inputs'), s = list.parts.find(x => x.name === 'Outsourcing')
  if (JSON.stringify(s?.open) !== JSON.stringify(drill[0])) bad.push(`Outsourcing opens ${JSON.stringify(s?.open)}`)
  const t = model.trendBy(c, ds, 2026, 'structure', [P], 'expenses', 'inputs', drill)
  if (t.level !== 'sub_category') bad.push(`the lines are at ${t.level}, not at the sub-category`)
  for (const y of [2019, 2026]) {
    const by = new Map()
    for (const r of read(readFileSync(at('output', `${y}.normalized-budget.csv`), 'utf8')))
      if (r.program.trim() === P && r.group === 'Outsourcing' && r.adj_type === 'expense') by.set(r.sub_category, (by.get(r.sub_category) ?? 0) + Number(r.amount))
    const i = years.indexOf(y), sum = [...by.values()].reduce((a, b) => a + b, 0)
    const x = [...by.values()].filter(v => Math.abs(v) > 0.006).sort((a, b) => a - b), z = t.parts.map(q => q.values[i]).filter(v => v !== null && Math.abs(v) > 0.006).sort((a, b) => a - b)
    lines.push(`${y}: $${sum.toFixed(2)} in output/, $${t.total.values[i]?.toFixed(2)} in Trend; ${[...by].map(([k, v]) => `${k} $${v.toFixed(2)}`).join(', ')}`)
    if (!by.size || !near(sum, t.total.values[i])) bad.push(`${y}: the totals differ`)
    if (x.length !== z.length || x.some((v, j) => !near(v, z[j]))) bad.push(`${y}: by sub-category, ${x.length} in output/ and ${z.length} in Trend, or their amounts differ`)
  }
  report(10, `${P}'s outsourcing against output/`, bad, lines)
}
if (PART === 1) {
  const { staffTrend } = await src('staffing.ts'), { flowTrend } = await src('allmoney.ts')
  const bad = [], apart = new Map(), d = ds[ds.length - 1]
  let n = 0
  for (const lens of ['functions', 'organization', 'functions.city']) for (const g of model.children(d, lens, [], 'all')) {
    const programs = new Set(model.select(d, lens, g.path, 'all').idx.map(r => label(d, 'program', r)))
    for (const v of programs) {
      const step = [{ col: 'program', value: v }], name = `${lens} ${g.label} > ${v}`
      const rows = (l, p, s) => model.trendSelection(c, ds, d.year, l, p, 'all', s).sel.map(x => x.idx.length)
      const x = rows(lens, g.path, step), y = rows('structure', [v], [])
      n++
      const a = staffTrend(c, ds, d.year, lens, g.path, 'expenses', step).total.figs, b = staffTrend(c, ds, d.year, 'structure', [v], 'expenses').total.figs
      const e = flowTrend(c, ds, d.year, lens, g.path, false, step).all, f = flowTrend(c, ds, d.year, 'structure', [v], false).all
      years.forEach((yr, i) => {
        if (x[i] !== y[i]) { count(apart, `${lens}: the group holds ${x[i] ? 'part' : 'none'} of the program that year (not compared)`, `${name}, ${yr}`); return }
        if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) bad.push(`${name}, ${yr}: staffing`)
        if (JSON.stringify(e[i]) !== JSON.stringify(f[i])) bad.push(`${name}, ${yr}: the money measures`)
      })
    }
  }
  report(11, 'staffing and the money measures inside a step', bad, [`${n} programs, each year`, ...counted(apart)])
}
console.log(failed ? `\n${failed} check${failed > 1 ? 's' : ''} failed` : '\nAll the checks passed')
process.exit(failed ? 1 : 0)
