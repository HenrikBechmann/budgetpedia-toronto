// Checks the dashboard's trends of amounts when they are broken down by any lens (cbrief-065). It runs the dashboard's own
// arithmetic (web/dashboard/src) on the dashboard's own data files, outside the browser.
//
//   node ai-scripts/check_trend.mjs               quick: each program or group with its services and activities in one of
//                                                 its years, every measure for programs and up, and one in 40 of the rows below
//   node ai-scripts/check_trend.mjs --years       the same selections in every year that has them (long)
//   node ai-scripts/check_trend.mjs --part 1/5    a fifth of the selections: 7 to 16 minutes each on 2026-12-29, slowest when the machine is shared. Run them side by side, or one
//                                                 after another when the machine is shared. Checks 4, 5, 10, 11, 13 and 14 run
//                                                 in part 1
//   node ai-scripts/check_trend.mjs --only 12,13  only these of the checks 4, 5 and 10 to 17, without the walk through the selections
//   node ai-scripts/check_trend.mjs --match '2022 functions Common services > Public commons'   one selection of the walk, as the
//                                                 differences name it, without the separate checks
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
//   7  the lenses greyed out split nothing in any year, by any grouping, and never include the one that is on. Inside a step
//      too, for one in ten of those opened in check 9
//   8  at a program under the Budgetpedia groupings, By program and the City service groupings are suggested where they show
//      the selection's services, or names that open into them, and only there, in Trend and in One panel (cbrief-068, 069).
//      With --old, "(NEW)" marks a sentence that the old code didn't give there
//   9  names that open (cbrief-069): the trend inside a line has the line's total in every year, one and two steps in. Up to
//      three lines of each trend sampled are opened, and each line whose code has had more than one name. One of them is then
//      broken down by its lens and another, and compared with One panel after the same steps, as in checks 2 and 3.
//      Inside, the selection has the line's name, and asks for the notes on the line's code. Under another lens or inside a
//      step, a line opens wherever a name of the year shown leads to its code alone, and to that line (cbrief-071)
//   10 Toronto Police Service, By program, then its Outsourcing: 2019 and 2026 against output/, read here without that code,
//      in total and by the City's sub-categories (it has one category, so Trend goes on to the level below)
//   11 staffing and the two money measures: a program reached as a step inside a group has the same figures as the program itself
//   12 what a trend says of its unit (cbrief-071): the names it was published under, and the years left out because it was in
//      another area, with where it was. For each program in each place it has had, reached in the outliner and as steps, in amounts,
//      staffing and the money measures, against mappings/ and output/, read here without that code
//   13 a selection's part of a file name is different for each path of names in each lens and year, and for each
//      program's statement lines and the City categories inside them (cbrief-071)
//   14 a list of names that must open, with the level inside each (cbrief-071)
//   15 the choice of structure keeps the unit selected (cbrief-071): for each unit By org units in each year, one in five of
//      its services, and units reached as steps, the other structure's selection has the same rows, and so has the way back. Where the page
//      says that the 2026 structure shows all the years, it does: none is left out, and the total is the program's own
//   16 each name that a selection "was published" under is a label of that level in working/, in each year given (cbrief-071)
//   17 each line's name (cbrief-071): the service's own, by the line's amounts, and where services share a name, with the program that
//      has it in its latest year, never a code. No two lines of a trend share a name. The names under a line, as in 16
// The lens By org units is tried as published and in the structure of its latest year, but never one inside the other: one
// setting, Years, changes both sides.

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
const ONLY = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',').map(Number) : null
/** Whether a check of its own (not the walk through the selections) runs here. */
const runs = n => (ONLY ? ONLY.includes(n) : PART === 1 && !MATCH)
// One selection of the walk, as a difference names it: "2022 functions Common services > Public commons"
const MATCH = args.includes('--match') ? args[args.indexOf('--match') + 1] : null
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
// By org units, in one year's structure: with the setting Years, on either side
lenses.push(...lenses.flatMap(l => model.LENS_INFO[l].restated ?? []))
/** The lenses that can break down a selection: By org units is in one structure on both sides. */
const other = l => model.LENS_INFO[l].restated ?? model.LENS_INFO[l].restatedOf
const bysFor = lens => lenses.filter(l => l !== other(lens))
/** With By org units in one structure or the other, the lenses there are to choose from. */
const inStructure = restate => l => !(restate ? model.LENS_INFO[l].restated : model.LENS_INFO[l].restatedOf)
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
const kept = new Map(), offSteps = new Map()
let offsTried = 0, mustOpen = 0
function amounts(d, m) {
  const k = `${d.year} ${m}`
  if (!kept.has(k)) { const r = model.select(d, 'structure', [], m); kept.set(k, new Map(Array.from(r.idx, (x, j) => [x, r.val[j]]))) }
  return kept.get(k)
}

const bad = { 1: [], 2: [], 3: [], 6: [], 7: [], 8: [], 9: [] }, says = new Map(), levels = new Map(), totals = new Map(), none = new Map(), offs = new Map(), merged = new Map(), gaps = new Map()
let trends = 0, picks = 0, same = 0, opened = 0, inside = 0, sameInside = 0
const renamedLines = new Set(), oursGone = new Set()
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
  // Under another lens or inside a step: a line opens where a name of the year shown leads to its code alone
  const eff0 = model.effectiveMeasure(lens, p, m), cc = model.codeCol(t.level)
  if (t.level && t.charted && (by !== lens || drill.length)) {
    // A grouping's own levels never show the City's $0 placeholders, which it doesn't place ("Not placed")
    const { lookups, key } = model.LENS_INFO[by], empty = r => key && model.LEVELS[by].indexOf(t.level) < lookups && c.codes[key.replace('_code', '')]?.[label(d, key, r)]?.hidden
    const mine = model.select(d, lens, p, eff0, drill), leads = new Map(), has = new Set(mine.idx.filter(r => !empty(r)).map(r => label(d, t.level, r)))
    mine.idx.forEach((r, j) => { if (empty(r) && Math.abs(mine.val[j]) > 0.006) bad[9].push(`${name}: $${mine.val[j]} in a row that isn't placed`) })
    for (const r of model.select(d, lens, p, 'all', drill).idx) { const v = label(d, t.level, r); leads.set(v, (leads.get(v) ?? new Set()).add(cc ? label(d, cc, r) : v)) }
    const due = new Set([...leads].filter(([v, ks]) => has.has(v) && ks.size === 1 && [...ks][0]).map(([, ks]) => [...ks][0]))
    // Rows that are never lines have a code, but nothing to open
    const lines = [...due].filter(k => { const e = cc && c.codes[cc.replace('_code', '')]?.[k]; return !e?.none && !e?.hidden })
    mustOpen += lines.length
    if (can.length !== lines.length) bad[9].push(`${name}: ${can.length} names open at ${t.level}, and ${lines.length} should`)
    for (const s of can) {
      const shown = model.display(s.open.col, s.open.value)
      if (/ \([A-Z]+\d+\)$/.test(s.name)) bad[9].push(`${name}: ${s.name} has a code in its name`)
      if (s.open.col !== t.level || ![s.name, ...(s.aliases ?? [])].includes(shown)) bad[9].push(`${name}: ${s.name} opens ${s.open.col} ${shown}`)
    }
  }
  if (!can.length) return
  // A line whose code has had more than one name is opened once for each lens that selects and lens that splits
  const renamed = s => {
    const k = `${lens} ${by} ${t.level} ${s.name}`
    return new Set((s.published ?? []).map(x => x.name)).size > 1 && !tried.has(k) && !!tried.add(k)
  }
  const some = can.filter((s, i) => [0, 1, 2].some(k => (h + k * 7) % can.length === i) || renamed(s))
  for (const s of some) {
    const step = !Array.isArray(s.open), next = step ? [...drill, s.open] : []
    // A click selects the outliner's row (rowPath, as in App.tsx), which can stop above the line's own level. A link can have either
    const ways = step ? [p] : [s.open, model.rowPath(d, lens, s.open, m)]
    if (!step && String(ways[0]) === String(ways[1])) ways.pop()
    opened++
    for (const at of ways) {
      const was = model.effectiveMeasure(lens, p, m), now = model.effectiveMeasure(lens, at, m)
      const { sel, followed, named, steps, codes } = model.trendSelection(c, ds, d.year, lens, at, now, next)
      // Inside, the line's own name (two lines with one name have the program's name after it, and are also found by their codes), and the notes on its code
      const title = [...named, ...steps].pop(), plain = s.aliases?.map(a => a.match(/^(.*) \([A-Z]+\d+\)$/)?.[1]).find(a => a && s.name.startsWith(`${a} (`)) ?? s.name
      if (model.display(t.level, title) !== s.name && title !== plain) bad[9].push(`${name} > ${s.name}: called ${title} inside`)
      if (cc) for (const k of new Set(sel[yi].idx.map(r => label(d, cc, r)))) if (!codes.has(k)) bad[9].push(`${name} > ${s.name}: no notes asked for on ${k}`)
      // Selecting Expenses on the left changes the measure from net, where expenses are negative, to expenses
      const sign = was === 'net' && now === 'expenses' ? -1 : 1
      sel.forEach((x, i) => {
        const v = x.idx.length ? sign * x.val.reduce((a, b) => a + b, 0) : null
        if (near2(v, s.values[i])) return
        // Selecting a service on the left follows it to every program, as before: a step only narrows
        if (!step && followed) count(odd, 'a service selected on the left, followed to every program that has it', `${name} > ${s.name}`)
        else bad[9].push(`${name} > ${s.name}${at === s.open || step ? '' : ', as clicked'}, ${years[i]}: ${s.values[i]} as a line, ${v} inside`)
      })
    }
  }
  const s = can[h % can.length]
  if (Array.isArray(s.open) || drill.length > 1) return
  const next = [...drill, s.open], eff = model.effectiveMeasure(lens, p, m), rest = bysFor(lens).filter(l => l !== by)
  // A step into By org units keeps its structure on every side
  const from = model.placedBy(s.open), can2 = rest.filter(l => !from || l !== other(from))
  if (h % 10 === 0) {
    const restate = [lens, by, from].some(l => l && model.LENS_INFO[l].restatedOf)
    const off = model.trendOff(c, ds, d.year, lens, p, m, by, restate, next)
    offsTried++
    for (const l of model.LENSES) {
      const ids = lenses.filter(x => model.baseOf(x) === l.base && inStructure(restate)(x)), own = l.base === model.baseOf(by)
      const empty = ids.every(x => !model.trendBy(c, ds, d.year, lens, p, m, x, next).level)
      if (own ? off[l.id] !== undefined : (off[l.id] !== undefined) !== empty) bad[7].push(`${name} > ${s.name}: ${l.id}`)
      if (off[l.id] !== undefined) count(offSteps, `inside a step, ${l.id}: ${off[l.id]}`, `${name} > ${s.name}`)
    }
  }
  for (const l of [by, can2[h % can2.length]]) {
    const say = `${name} > ${s.name} by ${l}`, u = model.trendBy(c, ds, d.year, lens, p, m, l, next)
    inside++
    u.total.values.forEach((v, i) => { if (!near2(v, s.values[i])) bad[9].push(`${say}, ${years[i]}: total ${v}, not ${s.values[i]}`) })
    sameInside += panel(u, d, yi, lens, p, eff, l, next, say, INSIDE)
    sums(u, eff, say, INSIDE)
    if (l === by || !drill.length) open(u, d, yi, lens, p, m, l, next, say)
  }
}
const KINDS = { program_code: 'program_code', service_code: 'service_code', activity_code: 'activity_code' }
if (!ONLY) ds.forEach((d, yi) => {
  for (const lens of lenses) for (const p of MATCH ? [MATCH.slice(`${d.year} ${lens} `.length).split(' > ')] : selections(d, lens)) {
    if (MATCH && MATCH !== `${d.year} ${lens} ${p.join(' > ')}`) continue
    picks++
    const typed = model.isTypeLens(lens) && p.length > 0
    const deep = depthOf(lens, p), h = hash(p.join('|') + d.year)
    for (const m of typed ? ['expenses'] : deep < 2 ? MEASURES : [MEASURES[h % 4]]) {
      const where = `${d.year} ${lens} ${p.join(' > ') || 'City'} (${m})`, eff = model.effectiveMeasure(lens, p, m), got = new Map()
      for (const by of bysFor(lens)) {
        const t = model.trendBy(c, ds, d.year, lens, p, m, by), name = `${where} by ${by}`
        trends++
        got.set(by, t)
        // 1
        if (old && (by === lens || (model.isTypeLens(by) && !model.isTypeLens(lens)))) {
          const o = by === lens ? old.codeTrend(c, ds, d.year, lens, p, m) : old.inputsTrend(c, ds, d.year, lens, p, m)
          // The names under a line, and the way that lines with the same name are told apart, were changed in cbrief-071: they
          // are compared below. Everything else is the same
          const code = /^(.*) \([A-Z]+\d+\)$/, bare = n => n.match(code)?.[1] ?? n
          const plain = x => x.parts.map(({ open, aliases, published, name, ...rest }) => rest)
          const say = x => JSON.stringify([x.level, x.charted, x.total, plain(x), x.named, x.followed, x.holders, x.codes, x.programs])
          if (say(o) !== say(t)) bad[1].push(name)
          o.parts.forEach((q, i) => {
            const n = t.parts[i]
            if (!n || (n.name !== q.name && !(code.test(q.name) && n.name.startsWith(`${bare(q.name)} (`)))) { bad[1].push(`${name}: ${q.name} is now ${n?.name}`); return }
            if (n.name !== q.name) renamedLines.add(`${q.name} is now ${n.name}`)
            const found = new Set([n.name, ...(n.aliases ?? [])]), lost = [q.name, ...(q.aliases ?? [])].filter(x => !found.has(x))
            if (lost.length) bad[1].push(`${name}: ${n.name} isn't found by ${lost.join(', ')}`)
            // A published name is still there, for the same years or more, unless it was ours (check 16 has the City's)
            for (const x of q.published ?? []) {
              const y = (n.published ?? []).find(z => z.name === x.name), ours = /^\(added\)|^Not assigned| \(.*\)( \/|$)|^(Revenues|Expenses|Internal transfers)$/.test(x.name)
              if (!ours && !(y && x.years.every(v => y.years.includes(v)))) bad[1].push(`${name}: ${n.name} lost the published name ${x.name}, ${x.years}`)
              if (ours) oursGone.add(x.name)
            }
          })
          const was = o.parts.filter(q => q.open).length, now = t.parts.filter(q => q.open).length
          if (JSON.stringify(o.parts.map(q => q.open)) !== JSON.stringify(t.parts.map(q => q.open))) {
            if (by === lens) bad[1].push(`${name}: the names that open differ, with its own lens (${was} before, ${now} now)`)
            else count(opens, `by inputs: ${was ? 'some' : 'no'} names opened before, and ${now ? 'some do' : 'none do'} now`, name)
          }
        }
        same += panel(t, d, yi, lens, p, eff, by, [], name, { bad: bad[2], levels, totals, merged })
        sums(t, eff, name, { bad: bad[3], gaps, none })
        // 9: the City as a whole, one in six of the programs and the groups above them, and one in forty of the rest
        if (!p.length || hash(name) % (EVERY || MATCH ? 1 : deep < 2 ? 6 : 40) === 0) open(t, d, yi, lens, p, m, by, [], name)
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
      // In one structure where the lens is, and by turns where it isn't By org units
      const restate = !!model.LENS_INFO[lens].restatedOf || (!model.LENS_INFO[lens].restated && h % 2 === 0)
      const off = model.trendOff(c, ds, d.year, lens, p, m, lens, restate)
      for (const l of model.LENSES) {
        const ids = lenses.filter(x => model.baseOf(x) === l.base && inStructure(restate)(x)), empty = ids.every(x => !got.get(x).level), own = l.base === model.baseOf(lens)
        if (own ? off[l.id] !== undefined : (off[l.id] !== undefined) !== empty) bad[7].push(`${where}: ${l.id}`)
        if (off[l.id] !== undefined) count(offs, `${l.id}: ${off[l.id]}`, where)
      }
    }
  }
})
if (!ONLY) console.log(`${picks} selections, ${trends} trends`)
if (old && !ONLY) report(1, 'the same as the old code gives, by the own lens and by inputs', bad[1], ['Names that open:', ...counted(opens), 'Lines told apart by a name, not a code:', ...[...renamedLines].sort().map(x => `  ${x}`), `${oursGone.size} names of ours no longer under “Published as”`])
if (!ONLY) report(2, 'Trend and One panel agree', bad[2], [`${same} split at the same level, with the same amounts`, 'Two names with one code, one line in Trend:', ...counted(merged), 'Totals that differ:', ...counted(totals), 'Levels that differ:', ...counted(levels)])
if (!ONLY) report(3, 'the lines add up to the total, and no lines means a reason', bad[3], ['Money in the total only:', ...counted(gaps), 'No lines:', ...counted(none)])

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
if (runs(4)) {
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
if (runs(5)) {
  const bad = [], known = [433.6, 420.7, 416.2, 443.1, 448.2, 480.5, 526.0, 476.5], d = ds[ds.length - 1]
  const find = p => { for (const n of model.children(d, 'functions', p, 'all')) { if (n.label === 'Parks and Recreation' && !model.children(d, 'functions', n.path, 'all').some(k => k.label === n.label)) return n.path; const f = find(n.path); if (f) return f } return null }
  const p = find([]), t = model.trendBy(c, ds, d.year, 'functions', p, 'expenses', 'functions'), s = model.trendBy(c, ds, d.year, 'functions', p, 'expenses', 'structure')
  const v = t.total.values.map(x => (x / 1e6).toFixed(1))
  if (t.level || v.some((x, i) => x !== known[i].toFixed(1))) bad.push(`level ${t.level}, ${v.join(', ')}`)
  if (s.level !== 'service') bad.push(`by program it is at ${s.level}`)
  report(5, 'Parks and Recreation', bad, [`${p.join(' > ')}: ${v.join(', ')} (millions); by program, ${s.parts.length} services`])
}
if (!ONLY) report(6, 'the notes asked for', bad[6])
if (!ONLY) report(7, 'the lenses greyed out', bad[7], [...counted(offs), `Inside a step, ${offsTried} tried:`, ...counted(offSteps)])
if (!ONLY) report(8, 'the groupings suggested', bad[8], counted(says))
if (!ONLY) report(9, 'names that open', bad[9], [`${mustOpen} lines that should open do, under another lens or inside a step`, `${opened} lines opened, ${inside} of them broken down again; ${sameInside} split as One panel does, with the same amounts`,
  'Lines whose total differs once opened:', ...counted(odd), 'Two names with one code, one line in Trend:', ...counted(mergedIn), 'Totals that differ from One panel:', ...counted(totalsIn),
  'Levels that differ from One panel:', ...counted(levelsIn), 'Money in the total only:', ...counted(gapsIn), 'No lines:', ...counted(noneIn)])
if (runs(10)) {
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
if (runs(11)) {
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
// 12: from the mappings and output/, without the dashboard's code. Each part takes its share of the programs
if (ONLY ? runs(12) : !MATCH) {
  const { staffTrend } = await src('staffing.ts'), { flowTrend } = await src('allmoney.ts')
  const bad = [], csv = f => read(readFileSync(at(f), 'utf8')), ORG = lenses.find(l => model.LENS_INFO[l].restated), IN = model.LENS_INFO[ORG].restated
  const span = w => { const [a, b = a] = w.split('-').map(Number); return years.filter(y => y >= a && y <= b) }
  const names = new Map(), places = new Map(), money = new Map(), codeOf = new Map(), latest = new Map()
  const put = (m, k, y, v) => { if (!m.has(k)) m.set(k, new Map()); m.get(k).set(y, v) }
  const codes = csv('mappings/codes.programs.csv')
  for (const r of codes) for (const y of span(r.years)) {
    // A program can have two spellings in one year, so that each is looked up by itself
    codeOf.set(`${y} ${r.published_name.trim()}`, r.code)
    put(names, r.code, y, new Set([...(names.get(r.code)?.get(y) ?? []), r.published_name.trim()]))
    if (y >= (latest.get(r.code)?.y ?? 0)) latest.set(r.code, { y, name: r.display_name })
  }
  for (const r of csv('mappings/program-organization.csv')) for (const y of span(r.years)) put(places, r.program_code, y, [r.group, r.area, r.agency].filter(Boolean))
  for (const y of years) for (const r of csv(`output/${y}.normalized-budget.csv`)) {
    const k = codeOf.get(`${y} ${r.program.trim()}`)
    if (!k) { if (Math.abs(Number(r.amount)) > 0.006) bad.push(`${y}: no code for ${r.program}`); continue }
    put(money, k, y, (money.get(k)?.get(y) ?? 0) + Math.abs(Number(r.amount)))
  }
  // The names of each area code, for the areas that were only renamed
  const areaNames = new Map()
  for (const r of csv('mappings/codes.org-areas.csv')) if (r.status.startsWith('approved')) for (const y of span(r.years)) put(areaNames, r.code, y, r.name)
  const areaCode = (name, y) => [...areaNames].find(([, m]) => m.get(y) === name)?.[0]
  const words = ps => ps.map(p => `${p.name} ${p.years.join(' ')}`).sort().join('; ')
  const elsewhere = mv => (mv ? mv.places.map(p => `${p.place} ${p.years.join(' ')}`).sort().join('; ') : '')
  let tried = 0, moves = 0, renamed = 0, reasons = 0, areaRenamed = new Set()
  for (const [k, byYear] of places) for (const [y, place] of byYear) {
    if (Number(k.slice(1)) % PARTS !== PART - 1 || !((money.get(k)?.get(y) ?? 0) >= 2)) continue
    const last = latest.get(k).name, own = [...names.get(k).get(y)], where = p => p.filter(n => !own.includes(n) && n !== last).join(' › ')
    const has = years.filter(x => (money.get(k).get(x) ?? 0) >= 2), group = (list, key) => {
      const m = new Map(); for (const x of list) m.set(key(x), [...(m.get(key(x)) ?? []), x]); return m
    }
    const say = m => [...m].map(([n, ys]) => `${n} ${ys.join(' ')}`).sort().join('; ')
    const sameUnit = x => byYear.has(x) && where(byYear.get(x)) === where(place), nameIn = x => [...names.get(k).get(x)].sort().join(' / ')
    const gone = say(group(has.filter(x => !sameUnit(x)), x => where(byYear.get(x))))
    // The whole sentence about the years left out: "was" or "is", and an area that was only renamed
    const away = group(has.filter(x => !sameUnit(x)), x => where(byYear.get(x))), only = [], went = [], end = years[years.length - 1]
    for (const [at, ys] of away) {
      const there = byYear.get(ys[0]), code = areaCode(place[1], y)
      code && there[0] === place[0] && areaCode(there[1], ys[0]) === code ? only.push(ys) : went.push([at, ys])
    }
    const some = verb => { const l = went.filter(([, ys]) => ys.includes(end) === (verb === 'is')).map(([at, ys]) => at + (went.length > 1 ? ` (${model.yearsWords(ys)})` : '')); return l.length ? [`${verb} under ${l.join(' and ')}`] : [] }
    const expected = (went.length ? ` This trend leaves out ${model.yearsWords(went.flatMap(([, ys]) => ys).sort())}, when ${last} ${[...some('was'), ...some('is')].join(' and ')}.` : '') +
      only.map(ys => {
        const [a, b] = [[y, place[1]], [ys[0], byYear.get(ys[0])[1]]].sort((p, q) => p[0] - q[0]), from = Math.min(...[...areaNames.get(areaCode(...b.slice().reverse()))].filter(([, n]) => n === b[1]).map(([x]) => x))
        areaRenamed.add(k)
        return ` This trend leaves out ${model.yearsWords(ys)}, because the area ${a[1]} was renamed ${b[1]} in the ${from} budget.`
      }).join('')
    // The reason in staffing, for the years left out only because the area was renamed: no years, as the page gives them
    const reason = only.length && !went.length ? expected.trim().replace(/^.*?, because the area/, 'The area') : null
    const called = list => say(group(list.filter(x => nameIn(x) !== last), nameIn)), here = called(has.filter(sameUnit)), always = called(has)
    const d = ds[years.indexOf(y)], name = `${k} ${last}, ${y}`, program = own.find(n => d.labels.program.includes(n)) ?? own[0]
    const area = place.length > 2 ? place : [...place, program], unit = model.LEVELS[ORG].slice(0, 4), now = model.LEVELS[IN].slice(0, 4)
    // The row of the program in one year's structure, from the data's own labels
    const row = d.labels.program.indexOf(program) < 0 ? -1 : [...d.cols.program].findIndex((_v, r) => label(d, 'program', r) === program)
    if (row < 0) { bad.push(`${name}: no rows named ${program}`); continue }
    const steps = [...place.map((value, i) => ({ col: unit[i], value })), { col: 'program', value: program }]
    // The program first, then its area as a step inside it: the last name selected is the area's
    const into = steps.slice(0, -1).slice(0, 2)
    const ways = [['the outliner', ORG, [...area, program], [], gone, here], ['steps', 'inputs', [], steps, gone, here],
      ['by program, then its area', 'structure', [program], into, gone, ''], ['a program step, then its area', 'inputs', [], [steps[steps.length - 1], ...into], gone, ''],
      ['by program', 'structure', [program], [], '', always], ['one structure', IN, now.map(col => label(d, col, row)), [], '', always]]
    if (gone) moves++
    if (here) renamed++
    for (const [way, lens, p, drill, moved, published] of ways) {
      const found = { amounts: model.trendBy(c, ds, y, lens, p, 'net', 'inputs', drill) }
      // The same words for every measure, whatever rows it has (cbrief-071's review, finding 3)
      for (const m of ['revenues', 'transfers']) found[m] = model.trendSelection(c, ds, y, lens, p, m, drill)
      // The others take their words from the same selection: once for each place that the program has had
      if (!sameUnit(y + 1)) Object.assign(found, { staffing: staffTrend(c, ds, y, lens, p, 'expenses', drill), from: flowTrend(c, ds, y, lens, p, false, drill), to: flowTrend(c, ds, y, lens, p, true, drill) })
      for (const [view, t] of Object.entries(found)) {
        tried++
        if (elsewhere(t.moved) !== moved) bad.push(`${name}, ${way}, ${view}: left out "${elsewhere(t.moved)}", not "${moved}"`)
        if (words(t.published) !== published) bad.push(`${name}, ${way}, ${view}: published as "${words(t.published)}", not "${published}"`)
        const said = model.selectionWords(t)
        if (/leaves out/.test(said) !== !!moved || /Published as/.test(said) !== !!published) bad.push(`${name}, ${way}, ${view}: says "${said}"`)
        if (view === 'staffing' && reason && moved) for (const x of only[0]) {
          const got = t.total.figs[years.indexOf(x)].none
          if (only.length > 1 || got !== reason) bad.push(`${name}, ${way}, staffing ${x}: the reason is "${got}", not "${reason}"`)
          reasons++
        }
        if (moved && !said.endsWith(expected)) bad.push(`${name}, ${way}, ${view}: says "${said}", not "${expected}"`)
      }
    }
  }
  report(12, 'the years left out and the names published, against the files', bad, [`${tried} trends; ${moves} programs and years with years elsewhere, ${renamed} with other names, ${areaRenamed.size} programs in an area that was renamed, and ${reasons} reasons in staffing`])
}
// 13
if (runs(13)) {
  const bad = []
  let n = 0, cut = 0
  for (const d of ds) for (const lens of lenses) {
    // Every path of labels that the rows have, and the program's lines and categories as steps. Paths that the page names alike
    // are one selection there: a level that repeats the next one's name isn't a row of its own
    const seen = new Map(), done = new Set(), levels = model.LEVELS[lens]
    const add = (path, drill) => {
      const id = JSON.stringify([path, drill])
      if (path.includes('') || drill.includes('') || done.has(id)) return
      done.add(id)
      const names = JSON.stringify([...model.pathNames(lens, path), ...drill]), f = model.fileSlug(path.length ? model.pathName(lens, path) : '', drill)
      if (seen.get(f) === names) return
      n++
      if (f.length > 80 && /-[0-9a-z]{4}-/.test(f)) cut++
      if (f.length > 100 || !/^[a-z0-9-]+$/.test(f)) bad.push(`${d.year} ${lens}: ${f}`)
      if (seen.has(f)) bad.push(`${d.year} ${lens}: ${f} is ${seen.get(f)} and ${names}`)
      seen.set(f, names)
    }
    for (let r = 0; r < d.cols.program.length; r++) {
      const all = levels.map(col => label(d, col, r))
      all.forEach((_v, i) => add(all.slice(0, i + 1), []))
      if (lens === 'structure') { const x = [label(d, 'line', r), label(d, 'category', r)]; add(all.slice(0, 1), x.slice(0, 1)); add(all.slice(0, 1), x) }
    }
  }
  report(13, 'each selection has its own file name', bad, [`${n} selections, ${cut} of them with names too long to use in full`])
}
// 14
if (runs(14)) {
  const bad = [], lines = [], one = model.LENS_INFO.organization.restated
  const P = 'Parks and Recreation', PFR = 'Parks, Forestry & Recreation', OUT = { col: 'line', value: 'Outsourcing' }
  // The year, the lens and the path selected, the lens that breaks it down, the steps so far, the line, and the level inside it
  const MUST = [
    [2026, 'structure', [], 'structure', [], 'Toronto Police Service', 'service'],
    [2026, 'structure', [], 'inputs', [], 'Outsourcing', 'category'],
    [2026, 'inputs', ['expense', 'Outsourcing'], 'structure', [], 'Toronto Police Service', 'service'],
    [2019, 'inputs', ['expense', 'Outsourcing'], 'structure', [], P, 'service'],
    [2019, 'inputs', ['expense'], 'organization', [], 'City operations', 'org_area'],
    [2019, 'inputs', ['expense'], 'organization', [{ col: 'org_group', value: 'City operations' }], 'Community and Social Services', 'program'],
    [2019, 'inputs', ['expense'], one, [], 'City operations', 'org_area@2026'],
    [2026, 'organization', ['City operations'], 'structure', [], 'Toronto Fire Services', 'service'],
    [2019, 'organization', ['City operations', 'Community and Social Services'], 'organization', [], P, 'service'],
    [2026, one, ['City operations', 'Community and Emergency Services'], one, [], P, 'service'],
    [2019, one, ['City operations'], 'structure', [], P, 'service'],
    [2019, one, ['City operations'], 'inputs', [], 'Outsourcing', 'sub_category'],   // it has one City category there
    [2026, 'structure', [P], 'structure', [], 'Community Recreation', 'activity'],
    [2019, 'structure', [PFR], 'structure', [], 'Community Recreation', 'activity'],
    [2019, 'structure', [PFR], 'structure', [OUT], 'Community Recreation', 'activity'],
    [2026, 'functions', [], 'functions', [], 'Support services', 'fn_group'],
    [2026, 'inputs', ['expense', 'Outsourcing'], 'functions', [], 'Support services', 'fn_group'],
    [2026, 'structure', [], 'functions.city', [], 'Community & People', 'city_category'],
  ]
  for (const [y, lens, p, by, drill, name, inside] of MUST) {
    const t = model.trendBy(c, ds, y, lens, p, 'expenses', by, drill), s = t.parts.find(x => x.name === name), say = `${y} ${lens} ${[...p, ...drill.map(x => x.value)].join(' > ') || 'City'} by ${by} > ${name}`
    if (!s?.open) { bad.push(`${say}: ${s ? "doesn't open" : 'no such line'}`); continue }
    const u = Array.isArray(s.open) ? model.trendBy(c, ds, y, lens, s.open, 'expenses', by) : model.trendBy(c, ds, y, lens, p, 'expenses', by, [...drill, s.open])
    if (u.level !== inside) bad.push(`${say}: ${u.level} inside, not ${inside}`)
    lines.push(`${say}: ${u.level}, ${u.parts.length} lines`)
  }
  report(14, 'names that must open', bad, lines)
}

// 15. Each part takes its share of the selections
if (ONLY ? runs(15) : !MATCH) {
  const bad = [], one = model.LENS_INFO.organization.restated, seen = { kept: 0, steps: 0, pointed: 0, moved: 0 }
  const rows = (d, l, p, drill) => model.select(d, l, p, 'all', drill).idx.join()
  const total = t => t.sel.map(s => (s.idx.length ? s.val.reduce((a, b) => a + b, 0) : null))
  const tried = new Set()
  const look = (d, from, p, drill = []) => {
    if (hash([d.year, from, ...p, ...drill.map(s => s.value)].join('|')) % PARTS !== PART - 1) return
    const to = from === one ? 'organization' : from === 'organization' ? one : from, up = from !== one && !drill.some(s => s.col.includes('@'))
    const say = `${d.year} ${from} ${[...p, ...drill.map(s => s.value)].join(' > ')}`, was = rows(d, from, p, drill)
    const t = up ? model.trendSelection(c, ds, d.year, from, p, 'expenses', drill) : null, points = t && model.movedPointer([from, 'organization'], t.moved)
    if (t?.moved && !points) bad.push(`${say}: leaves out ${t.moved.years} without saying how to see them`)
    const k = model.carried(d, from, to, p, drill, up)
    if (!k) { bad.push(`${say}: not kept${points ? ', and the page says to switch' : ''}`); return }
    if (rows(d, to, k.path, k.drill) !== was) { bad.push(`${say}: other rows, as ${[...k.path, ...k.drill.map(s => s.value)].join(' > ')}`); return }
    // A row that stops above the unit isn't carried, and the page keeps its path as it is
    const back = model.carried(d, to, from, k.path, k.drill, !up) ?? { path: k.path, drill: model.stepsIn(k.drill, !up) }
    if ( rows(d, from, back.path, back.drill) !== was) bad.push(`${say}: the way back differs, ${back.path.join(' > ')}`)
    drill.length ? seen.steps++ : seen.kept++
    if (k.path.join() !== p.join()) seen.moved++
    if (!points) return
    seen.pointed++
    const u = model.trendSelection(c, ds, d.year, to, k.path, 'expenses', k.drill)
    if (u.moved) bad.push(`${say}: still leaves out ${u.moved.years}`)
    // The unit's own total, By program: for a selection that is a whole program
    const ps = new Set(model.select(d, from, p, 'all', drill).idx.map(r => label(d, 'program', r))), P = [...ps][0]
    if (ps.size === 1 && rows(d, 'structure', [P], []) === was) {
      const own = total(model.trendSelection(c, ds, d.year, 'structure', [P], 'expenses')), v = total(u)
      if (own.some((x, i) => !near2(x, v[i]))) bad.push(`${say}: ${v}, and By program ${own}`)
    }
  }
  for (const d of ds) for (const lens of ['organization']) {
    const L = model.LEVELS[lens], walk = p => {
      for (const n of model.children(d, lens, p, 'all')) {
        if (n.path.length === 3 || (n.path.length > 3 && hash(n.path.join()) % 5 === d.year % 5)) look(d, lens, n.path)
        if (n.path.length < 4 && n.hasChildren) walk(n.path)
      }
    }
    walk([])
    // The full path of each program, and its steps: from its group and area, and with nothing selected
    for (let r = 0; r < d.n; r++) {
      const full = [0, 1, 2, 3].map(i => label(d, L[i], r)), id = `${d.year} ${lens} ${full.join()}`
      if (tried.has(id)) continue
      tried.add(id)
      const st = i => ({ col: L[i], value: full[i] })
      look(d, lens, full)
      look(d, lens, full.slice(0, 2), [st(3)])
      look(d, lens, full.slice(0, 1), [st(1), st(2)])
      look(d, 'structure', [], [st(0), st(1), st(3)])
      look(d, 'structure', [full[3]], [st(0), st(1)])
    }
  }
  report(15, 'the unit selected is kept when the structure changes', bad, [`${seen.kept} selections and ${seen.steps} with steps, both ways; ${seen.moved} have another name or place there`,
    `${seen.pointed} where the page says to switch: all the years are there`])
}
/** For 16 and 17: whether a name is a label of that level in working/, in that year. Two names in one year are joined by " / ", which a name can have in it too. */
const COLS = { program: 'program', service: 'service', activity: 'activity', category: 'category', sub_category: 'sub_category' }
const clean = s => s.replace(/\s+/g, ' ').trim()
let citys = null
function isCitys(y, col, name) {
  citys ??= cityLabels()
  const has = v => citys.has(`${y} ${col} ${clean(v)}`), parts = name.split(' / ')
  const ok = i => i === parts.length || parts.some((_v, j) => j >= i && has(parts.slice(i, j + 1).join(' / ')) && ok(j + 1))
  return ok(0) && name !== 'Not assigned'
}
function cityLabels() {
  const fixed = new Map(), labels = new Map()
  for (const r of read(readFileSync(at('mappings/display-labels.csv'), 'utf8'))) fixed.set(clean(r.published_label), clean(r.display_label))
  for (const y of years) for (const r of read(readFileSync(at(`working/${y}.operating-budget.csv`), 'utf8'))) for (const [k, col] of Object.entries(COLS)) {
    if (r[col] === undefined) throw new Error(`working/${y}.operating-budget.csv has no column ${col}`)
    const v = clean(r[col])
    labels.set(`${y} ${k} ${v}`, 1).set(`${y} ${k} ${fixed.get(v) ?? v}`, 1)
  }
  return labels
}
// 16. Each part takes its share of the selections
if (ONLY ? runs(16) : !MATCH) {
  const bad = []
  let n = 0, named = 0
  for (const d of ds) for (const lens of lenses) {
    const levels = model.LEVELS[lens], walk = p => {
      for (const k of model.children(d, lens, p, 'all')) {
        // A part has whole branches, from the second level down. Commitment items have no other names
        const mine = hash([d.year, lens, ...k.path.slice(0, 2)].join('|')) % PARTS === PART - 1
        if (k.hasChildren && k.path.length < levels.length - 1 && (mine || k.path.length < 2)) walk(k.path)
        if (!mine || levels[k.path.length - 1] === 'commitment_item') continue
        n++
        const s = model.trendSelection(c, ds, d.year, lens, k.path, 'expenses')
        const col = levels.slice(0, k.path.length).map(l => l.replace(/@.*/, '')).filter(l => COLS[l]).pop() ?? 'program'   // an agency's row can stand for its one program
        if (s.published.length) named++
        for (const x of s.published) for (const y of x.years) {
          if (!isCitys(y, col, x.name)) bad.push(`${d.year} ${lens} ${k.path.join(' > ')}: "${x.name}" isn't a ${col} in ${y}`)
        }
      }
    }
    walk([])
  }
  report(16, "each name under “Published as” is the City's own, in each of its years", bad, [`${n} selections, ${named} with other names`])
}
// 17. Each part takes its share of the selections
if (ONLY ? runs(17) : !MATCH) {
  // Each service's names, and the names of the program that had it last, from mappings/, read here without the dashboard's code
  const bad = [], shared = new Set(), codes = new Map(), last = new Map(), programs = new Map()
  const table = f => read(readFileSync(at('mappings', f), 'utf8')), end = r => Math.max(...r.years.match(/\d{4}/g).map(Number))
  const put = (m, k, ...v) => { const x = m.get(k) ?? new Set(); v.forEach(n => x.add(clean(n))); m.set(k, x) }
  for (const r of table('codes.programs.csv')) put(programs, r.code, r.published_name, r.display_name)
  for (const r of table('codes.services.csv')) {
    put(codes, r.code, r.published_name, r.display_name)
    if (!(last.get(r.code)?.year > end(r))) last.set(r.code, { year: end(r), program: r.program_code })
  }
  let n = 0, lines = 0, names = 0
  for (const d of ds) for (const lens of lenses) {
    const walk = p => {
      const mine = hash([d.year, lens, ...p.slice(0, 2)].join('|')) % PARTS === PART - 1
      if (mine) for (const by of bysFor(lens)) for (const m of model.isTypeLens(lens) && p.length ? ['expenses'] : ['expenses', 'revenues']) {
        const t = model.trendBy(c, ds, d.year, lens, p, m, by), col = t.level?.replace(/@.*/, ''), where = `${d.year} ${lens} ${p.join(' > ') || 'City'} (${m}) by ${by}`
        n++; lines += t.parts.length
        const all = t.parts.map(q => q.name), dup = all.filter((x, i) => all.indexOf(x) !== i)
        if (dup.length) bad.push(`${where}: two lines are called ${dup.join(', ')}`)
        if (COLS[col]) for (const q of t.parts) for (const x of q.published ?? []) for (const y of x.years) {
          names++
          if (!isCitys(y, col, x.name)) bad.push(`${where}: ${q.name}, "${x.name}" isn't a ${col} in ${y}`)
        }
        if (col !== 'service') continue
        // Each line's own service: the one whose rows give its amounts
        const sums = new Map()
        const eff = model.effectiveMeasure(lens, p, m)
        t.sel.forEach(({ d: e, idx }, i) => idx.forEach(r => {
          const k = label(e, 'service_code', r)
          if (!sums.has(k)) sums.set(k, ds.map(() => null))
          sums.get(k)[i] = (sums.get(k)[i] ?? 0) + (amounts(e, eff).get(r) ?? 0)
        }))
        for (const q of t.parts) {
          const ks = [...sums].filter(([, v]) => v.every((x, i) => near(x, q.values[i]))).map(([k]) => k)
          const right = ks.some(k => {
            if (codes.get(k)?.has(clean(q.name))) return true
            return [...(codes.get(k) ?? [])].some(s => [...(programs.get(last.get(k).program) ?? [])].some(g => clean(q.name) === `${s} (${g})`))
          })
          if (!right) bad.push(`${where}: ${q.name} isn't the name of ${ks.join(' or ') || 'any service'}, with its program`)
          else if (!ks.some(k => codes.get(k)?.has(clean(q.name)))) shared.add(q.name)
        }
      }
      if (p.length < model.LEVELS[lens].length - 1) for (const k of model.children(d, lens, p, 'all')) {
        if (k.hasChildren && depthOf(lens, k.path) < 2 && (mine || k.path.length < 2 || p.length < 2)) walk(k.path)
      }
    }
    walk([])
  }
  report(17, "each line has its own service's name, with its program where services share one, and the City's names under it", bad, [`${n} trends, ${lines} lines, ${names} published names`, ...[...shared].sort().map(x => `  ${x}`)])
}
console.log(failed ? `\n${failed} check${failed > 1 ? 's' : ''} failed` : '\nAll the checks passed')
process.exit(failed ? 1 : 0)
