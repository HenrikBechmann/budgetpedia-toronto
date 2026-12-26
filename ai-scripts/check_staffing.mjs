// Checks the dashboard's staffing for groups of programs, its list under the staffing figures, and its notes on services
// that moved between programs (cbrief-058). It runs the dashboard's own arithmetic (web/dashboard/src) on the dashboard's
// own data files, outside the browser, and compares the results with output/staffing.csv, the mapping files and
// output/2019-2026.normalized-budget.zip, read here without that code.
//
//   node ai-scripts/check_staffing.mjs            every check, with its numbers
//   node ai-scripts/check_staffing.mjs --list     also lists each difference found, and the City groups that gain figures
//
// Needs Node 24 or later (it runs the TypeScript files as they are). Exits 1 if a check fails.
//   1  Budgetpedia groupings: every group with staff has figures in every year, equal to its programs' in the mapping file
//      and output/staffing.csv, added up and then divided; the average total is pay and support together; the groups add up to the City's total
//   2  City groupings: which groups have figures, by the rule (whole programs only, at least half of the positions), worked
//      out here from the all-years table; the programs left out. A program is whole in a group with all of its direct
//      service costs (cbrief-063). It also lists the programs that this makes whole and the rule for amounts, every row,
//      doesn't, and checks that a group whose programs are all whole by both rules has the figures of its programs
//   3  the list: for every selection with staffing, by every lens offered, and inside each of its rows, the rows add up to
//      the total, and each program's row matches output/staffing.csv
//   4  the moves: names, years and amounts against mappings/program-scope-changes.csv and the all-years table

import { register } from 'node:module'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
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
const src = f => import(at('web/dashboard/src', f))
const { decode, label } = await src('data.ts')
const model = await src('model.ts')
const staffing = await src('staffing.ts')
const moves = await src('moves.ts')
const LIST = process.argv.includes('--list')

const json = f => JSON.parse(readFileSync(at('web/dashboard/public/data', f), 'utf8'))
const c = { ...json('common.json'), lensFile: json('lenses.json') }
model.registerLenses(c.lensFile)
const years = c.years
const data = Object.fromEntries(years.map(y => [y, decode(json(`year-${y}.json`), c)]))

/** A CSV text as a list of records. Quoted fields may hold commas, quotes and line breaks. */
function csv(text) {
  text = text.replace(/^\uFEFF/, '')
  const rows = []
  let row = [], field = '', quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"') { if (text[i + 1] === '"') { field += '"'; i++ } else quoted = false } else field += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') { row.push(field); field = '' }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++
      row.push(field); field = ''
      if (row.length > 1 || row[0] !== '') rows.push(row)
      row = []
    } else field += ch
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row) }
  const head = rows.shift()
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])))
}
const file = (...p) => csv(readFileSync(at(...p), 'utf8'))
const inYears = (spans, y) => spans.split(/[|;, ]+/).some(x => { const [a, b] = x.split('-').map(Number); return a <= y && y <= (b || a) })

let failed = 0
function report(n, title, bad, lines) {
  console.log(`\nCheck ${n}: ${title}`)
  for (const l of lines) console.log('  ' + l)
  if (bad.length) {
    failed++
    console.log(`  FAILED: ${bad.length} difference${bad.length > 1 ? 's' : ''}`)
    for (const b of LIST ? bad : bad.slice(0, 10)) console.log('    ' + b)
    if (!LIST && bad.length > 10) console.log(`    ... and ${bad.length - 10} more (--list shows all)`)
  } else console.log('  passed')
}
const near = (a, b, by = 0.006) => (a === null || b === null ? a === b : Math.abs(a - b) <= by)

// The staffing file, by year and program
const staff = Object.fromEntries(years.map(y => [y, new Map()]))
for (const r of file('output', 'staffing.csv')) staff[r.year]?.set(r.code, r)
const counts = r => !!r && r.measure === 'yes' && r.in_group_totals === 'yes' && r.operating_positions !== ''
/** The figures that some programs should have together: added up first, then divided. One program keeps its own. */
function expected(y, codes) {
  const rows = [...codes].map(k => staff[y].get(k)).filter(counts)
  if (!rows.length) return { n: null, ppp: null, spp: null }
  const add = f => rows.reduce((t, r) => t + Number(r[f]), 0)
  const n = add('operating_positions')
  return rows.length === 1
    ? { n, ppp: Number(rows[0].pay_per_position), spp: Number(rows[0].support_per_position) }
    : { n, ppp: add('pay') / n, spp: add('support') / n }
}
const same = (f, e) => near(f?.n ?? null, e.n) && near(f?.ppp ?? null, e.ppp, 0.02) && near(f?.spp ?? null, e.spp, 0.02)
const words = x => (x?.n == null ? 'none' : `${x.n.toFixed(1)}, $${x.ppp.toFixed(2)}, $${x.spp.toFixed(2)}`)
const cityTotal = Object.fromEntries(years.map(y => [y, expected(y, staff[y].keys()).n]))

/** Every selection of a lens at or above the program, with a program's own as the last. */
function selections(d, lens) {
  const out = [[]], walk = p => {
    for (const n of model.children(d, lens, p, 'all')) {
      if (!staffing.staffPathOk(lens, n.path)) continue
      out.push(n.path)
      walk(n.path)
    }
  }
  walk([])
  return out
}

// 1. Budgetpedia groupings
{
  const bad = [], lines = [], map = file('mappings', 'program-functions.budgetpedia.csv')
  let shown = 0
  for (const y of years) {
    const d = data[y], present = new Set()
    for (let r = 0; r < d.n; r++) present.add(label(d, 'program_code', r))
    const groups = new Map()
    for (const r of map) if (present.has(r.program_code) && inYears(r.years, y)) groups.set(`${r.domain} › ${r.group}`, [...(groups.get(`${r.domain} › ${r.group}`) ?? []), r.program_code])
    let sum = 0
    for (const [name, codes] of groups) {
      const s = staffing.staffOf(c, d, 'functions', name.split(' › ')), e = expected(y, codes)
      if (!s.f || !same(s.f, e)) bad.push(`${y} ${name}: ${words(s.f)}${s.why && ` (${s.why})`}; expected ${words(e)}`)
      if (e.n === null) continue
      // The average total: average pay and average support added together
      const { total } = staffing.perPosition(c, s.f, { real: false, per100k: false })
      if (!near(total, e.ppp + e.spp, 0.04)) bad.push(`${y} ${name}: average total ${total}, expected ${e.ppp + e.spp}`)
      shown++
      sum += s.f?.n ?? 0
    }
    if (!near(sum, cityTotal[y])) bad.push(`${y}: the groups add up to ${sum}, the City ${cityTotal[y]}`)
    lines.push(`${y}: ${groups.size} groups, ${sum.toLocaleString('en-CA', { maximumFractionDigits: 1 })} positions`)
  }
  lines.push(`${shown} groups with staff, over ${years.length} years`)
  report(1, 'staffing by Budgetpedia group', bad, lines)
}

// The all-years table: rows and expenses by year, program and service
const unzip = spawnSync('unzip', ['-p', at('output/2019-2026.normalized-budget.zip'), '2019-2026.normalized-budget.csv'], { encoding: 'utf8', maxBuffer: 1 << 30 })
const parts = Object.fromEntries(years.map(y => [y, new Map()]))   // "program service" → { rows, direct, expenses }
for (const r of csv(unzip.stdout)) {
  const k = `${r.program_code} ${r.service_code}`, g = parts[r.year].get(k) ?? { rows: 0, direct: 0, expenses: 0 }
  if (Number(r.amount) !== 0) { g.rows++; if (r.statement_line === 'Direct service costs') g.direct++ }
  if (r.adj_type === 'expense') g.expenses += Number(r.amount)
  parts[r.year].set(k, g)
}

// 2. City groupings
{
  const bad = [], lines = [], gains = [], map = file('mappings', 'service-functions.city.csv'), direct = new Set()
  for (const [levelName, keyOf] of [['sections', r => r.city_section], ['categories', r => `${r.city_section} › ${r.city_category}`]]) {
    const n = { whole: 0, half: 0, under: 0, none: 0 }
    for (const y of years) {
      const d = data[y], place = new Map(map.filter(r => inYears(r.years, y)).map(r => [r.service_code, keyOf(r)]))
      const all = new Map(), groups = new Map()
      for (const [k, { rows, direct: costs }] of parts[y]) {
        if (!rows) continue
        const [p, s] = k.split(' '), g = place.get(s)
        const add = (m, key) => { const t = m.get(key) ?? { rows: 0, direct: 0 }; m.set(key, { rows: t.rows + rows, direct: t.direct + costs }) }
        add(all, p)
        if (!g) { bad.push(`${y} ${k}: no place in the City groupings`); continue }
        const m = groups.get(g) ?? groups.set(g, new Map()).get(g)
        add(m, p)
      }
      for (const [g, m] of groups) {
        const every = [...m].filter(([p, k]) => all.get(p).rows === k.rows).map(([p]) => p)
        const whole = [...m].filter(([p, k]) => (all.get(p).direct ? all.get(p).direct === k.direct : all.get(p).rows === k.rows)).map(([p]) => p), part = [...m.keys()].filter(p => !whole.includes(p))
        const e = expected(y, whole), left = expected(y, part), path = g.split(' › ')
        const s = staffing.staffOf(c, d, 'functions.city', path), before = staffing.staffCodes(d, 'functions.city', path)
        const should = part.length === 0 || (e.n !== null && e.n >= (left.n ?? 0))
        const at = `${y} ${g}`
        if (!!s.f !== should) bad.push(`${at}: ${s.f ? 'has figures' : 'has none'}, and shouldn't. Whole ${e.n}, left out ${left.n}`)
        if (s.f && !same(s.f, e)) bad.push(`${at}: ${words(s.f)}; expected ${words(e)}`)
        if (s.f) {
          const named = new Map(s.f.parts.map(x => [x.code, x.n]))
          for (const p of part) {
            const r = staff[y].get(p), ok = counts(r) || (p === staffing.TAGS && Number(r?.operating_positions) > 0)
            if (ok ? !near(named.get(p) ?? null, Number(r.operating_positions)) : named.has(p)) bad.push(`${at}: ${p} left out, named with ${named.get(p)}, has ${r?.operating_positions}`)
            named.delete(p)
          }
          for (const p of named.keys()) bad.push(`${at}: names ${p}, which it holds whole`)
          for (const x of s.f.parts) if (!staffing.partWords(s.f).includes(`${x.name} (${staffing.positions(x.n)} positions`)) bad.push(`${at}: the words don't name ${x.name}`)
        }
        for (const p of every) if (!whole.includes(p)) bad.push(`${at}: ${p} has every row here, and isn't whole`)
        for (const p of whole) if (!every.includes(p)) direct.add(`${y} ${p}`)
        if ((before !== null) !== (every.length === m.size)) bad.push(`${at}: the rule for amounts disagrees about whole programs`)
        if (before && !same(s.f, expected(y, before))) bad.push(`${at}: every program has every row here, and the figures aren't theirs`)
        if (e.n === null && left.n === null) n.none++
        else if (!part.length) n.whole++
        else if (s.f) { n.half++; gains.push(`${at}: ${s.f.n.toFixed(1)}. ${staffing.partWords(s.f)}`) }
        else n.under++
      }
    }
    lines.push(`${n.whole + n.half + n.under} ${levelName}: ${n.whole} with every program whole, ${n.half} with at least half (new figures), ${n.under} under half; ${n.none} more with no staff`)
  }
  lines.push(`whole by their direct service costs, with other rows elsewhere: ${[...direct].join(', ') || 'none'}`)
  if (LIST) lines.push(...gains)
  report(2, 'staffing in the City groupings', bad, lines)
}

// 3. The list
{
  const bad = [], lines = [], LENSES = Object.keys(model.LENS_INFO), offered = LENSES.filter(l => !model.isTypeLens(l))
  let lists = 0, rows = 0, programs = 0, noList = 0
  const reasons = new Map()
  for (const y of years) {
    const d = data[y]
    for (const lens of LENSES) for (const p of selections(d, lens)) {
      const look = (drill, by, deep) => {
        const at = `${y} ${lens} ${[...p, ...drill.map(s => s.value)].join(' › ') || 'City'} by ${by}`
        const s = staffing.staffOf(c, d, lens, p, drill)
        if (!s.f) { if (drill.length) bad.push(`${at}: the row opens, and has no figures`); return }
        const l = staffing.staffList(c, d, lens, p, drill, by)
        if (!l.level) { noList++; reasons.set(l.why, (reasons.get(l.why) ?? 0) + 1); return }
        lists++
        const sum = l.rows.reduce((t, r) => t + (r.f?.n ?? 0), 0) + (l.shared?.n ?? 0) + (l.others?.n ?? 0)
        if (!near(sum, s.f.n ?? 0)) bad.push(`${at}: the rows add up to ${sum}, the total is ${s.f.n}`)
        if (!lens.includes('city') && !by.includes('city') && (l.shared || l.others)) bad.push(`${at}: a program is in two rows`)
        for (const r of l.rows) {
          rows++
          if ((r.f?.n ?? null) === null && !r.why && !r.f?.tags) bad.push(`${at}: ${r.name} has a dash and no reason`)
          if (model.isProgram(l.level) && r.f) {
            const own = [...new Set(model.select(d, lens, p, 'all', [...drill, { col: l.level, value: r.value }]).idx.map(i => label(d, 'program_code', i)))]
            programs++
            if (own.length !== 1 || !same(r.f, expected(y, own))) bad.push(`${at}: ${r.name} (${own}) ${words(r.f)}`)
          }
          if (r.f && deep > 0) look([...drill, { col: l.level, value: r.value }], by, deep - 1)
        }
      }
      for (const by of offered) look([], by, p.length ? 1 : 2)
    }
    const root = new Set(LENSES.map(l => staffing.staffOf(c, d, l, []).f?.n?.toFixed(1)))
    if (root.size !== 1 || !near(Number([...root][0]), cityTotal[y], 0.06)) bad.push(`${y}: the City's total is ${[...root]} by lens; output/staffing.csv has ${cityTotal[y]}`)
    lines.push(`${y}: the City's total is ${[...root].join(' or ')} in every lens`)
  }
  lines.push(`${lists.toLocaleString('en-CA')} lists, ${rows.toLocaleString('en-CA')} rows, ${programs.toLocaleString('en-CA')} of them programs; ${noList.toLocaleString('en-CA')} selections with figures and no list:`)
  for (const [w, n] of reasons) lines.push(`  ${n}: ${w}`)
  report(3, 'the list under the staffing figures', bad, lines)
}

// 4. The moves
{
  const bad = [], lines = [], table = csv(spawnSync('unzip', ['-p', at('output/2019-2026.normalized-budget.zip'), '2019-2026.services-that-moved.csv'], { encoding: 'utf8' }).stdout)
  if (table.length !== c.moves.length) bad.push(`${c.moves.length} moves in the dashboard, ${table.length} in the all-years file`)
  const names = Object.fromEntries(years.map(y => [y, new Map()]))
  for (const r of file('mappings', 'codes.programs.csv')) for (const y of years) if (inYears(r.years, y)) names[y].set(r.code, [r.published_name, r.display_name])
  for (const m of c.moves) {
    const spent = (y, p) => parts[y].get(`${p} ${m.service}`)?.expenses ?? 0
    const was = spent(m.year - 1, m.from), is = spent(m.year, m.to), stayed = spent(m.year, m.from)
    if (!near(m.before, was, 1) || !near(m.after, is, 1) || !near(m.stayed, stayed, 1)) bad.push(`${m.service} ${m.year}: ${m.before}, ${m.after}, ${m.stayed}; the table has ${was}, ${is}, ${stayed}`)
    if (!table.some(r => Number(r.year) === m.year && r.from_code === m.from && r.to_code === m.to)) bad.push(`${m.service} ${m.year}: not in the all-years file`)
    for (const [y, code, name] of [[m.year - 1, m.from, m.from_name], [m.year, m.to, m.to_name]])
      if (!names[y].get(code)?.includes(name)) bad.push(`${m.service} ${m.year}: ${code} is called ${name}; in ${y} it was ${names[y].get(code)}`)
    const text = moves.moveText(c, m, 'both')
    if (/undefined|NaN/.test(text)) bad.push(`${m.service} ${m.year}: the note has a gap in it: ${text}`)
    lines.push(text)
  }
  report(4, 'services that moved between programs', bad, lines)
}

console.log(failed ? `\n${failed} check${failed > 1 ? 's' : ''} failed` : '\nEvery check passed')
process.exit(failed ? 1 : 0)
