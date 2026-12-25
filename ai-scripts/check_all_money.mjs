// Checks the dashboard's two measures of all the money (cbrief-055): "Where all the money comes from" and
// "Where all the money goes". It runs the dashboard's own arithmetic (web/dashboard/src/allmoney.ts and model.ts)
// on the dashboard's own data files, outside the browser, and compares the results with files that were made
// without that code.
//
//   node ai-scripts/check_all_money.mjs            every check, with its numbers
//   node ai-scripts/check_all_money.mjs --list     also lists each difference found (check 4 lists them anyway)
//
// Needs Node 24 or later (it runs the TypeScript files as they are). Exits 1 if a check fails.
// The checks are numbered as in the brief:
//   1  every row is used once: rows and dollars by year and program, against output/{year}.normalized-budget.csv
//   2  the two bars are equal for every program, group and the whole City, within a dollar, and no part is negative
//   3  the remainders add up to zero in each year, and each equals notes/2026-12-24-taxes-and-general-revenue-by-program.csv
//   4  each remainder against the net budget beside the program's name in the year's own budget book, and
//      mappings/program-book-net.csv against what that shows. It needs the budget books' PDFs, which aren't in git,
//      and the Python environment (it runs ai-scripts/book_net_budgets.py)
//   5  the parts equal the mock-up's figures (notes/2026-12-24-where-the-money-comes-from-mockup.html)
//   6  the comparison table starts from the Revenues or Expenses measure's figure and adds up to the bar's total,
//      for every selection that the outliner offers at or above the program, and the list under each group has
//      bars of equal length with no negative part
//   extra  what the dashboard leaves out because it is under a dollar (PART_FROM in allmoney.ts): each such part, and
//      whether the parts left out of any one bar reach a dollar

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
const { decode, filtered, label } = await src('data.ts')
const model = await src('model.ts')
const am = await src('allmoney.ts')
const LIST = process.argv.includes('--list')

const json = f => JSON.parse(readFileSync(at('web/dashboard/public/data', f), 'utf8'))
const c = { ...json('common.json'), lensFile: json('lenses.json') }
model.registerLenses(c.lensFile)
const years = c.years
const data = Object.fromEntries(years.map(y => [y, decode(json(`year-${y}.json`), c)]))

/** A CSV file as a list of records. Quoted fields may hold commas, quotes and line breaks. */
function csv(file) {
  const text = readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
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

let failed = 0
const M = v => (v / 1e6).toLocaleString('en-CA', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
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

// The programs of each year, by code, and each code's published name in that year
const sums = Object.fromEntries(years.map(y => [y, am.programSums(c, data[y])]))
const nameOf = {}
for (const y of years) {
  const d = data[y], m = new Map()
  for (let r = 0; r < d.n; r++) m.set(d.published.program[d.cols.program[r]], label(d, 'program_code', r))
  nameOf[y] = m
}

// 1. Every row is used once
{
  const bad = [], lines = []
  let allRows = 0
  for (const y of years) {
    const want = new Map()
    for (const r of csv(at('output', `${y}.normalized-budget.csv`))) {
      const g = want.get(r.program) ?? { rows: 0, amount: 0 }
      g.rows++; g.amount += Number(r.amount)
      want.set(r.program, g)
    }
    const codes = new Set()
    let rows = 0, dollars = 0, wantRows = 0, wantDollars = 0
    for (const [name, w] of want) {
      const code = nameOf[y].get(name), p = code && sums[y].get(code)
      wantRows += w.rows; wantDollars += w.amount
      if (!p) { bad.push(`${y} ${name}: in the output file, not in the dashboard's data`); continue }
      if (codes.has(code)) bad.push(`${y} ${name}: its code ${code} has two names`)
      codes.add(code)
      // Each row went into one sum: money out less money in gives back the rows' total
      const back = am.SUM_KEYS.reduce((t, k) => t + (k.match(/^(own|gov|t_|res$|charged|div_in)/) ? -p.v[k] : p.v[k]), 0)
      if (p.rows !== w.rows || Math.abs(p.amount - w.amount) > 0.005 || Math.abs(back - w.amount) > 0.005)
        bad.push(`${y} ${name} (${code}): ${p.rows} rows, $${p.amount.toFixed(2)} in rows and $${back.toFixed(2)} in the sums; the output file has ${w.rows} rows, $${w.amount.toFixed(2)}`)
      rows += p.rows; dollars += p.amount
    }
    for (const code of sums[y].keys()) if (!codes.has(code)) bad.push(`${y} ${code}: in the dashboard's data, not in the output file`)
    allRows += rows
    lines.push(`${y}: ${rows.toLocaleString('en-CA')} rows in ${codes.size} programs, adding up to $${dollars.toFixed(2)}; the output file has ${wantRows.toLocaleString('en-CA')} rows, $${wantDollars.toFixed(2)}`)
  }
  lines.push(`All years: ${allRows.toLocaleString('en-CA')} rows, each in exactly one sum`)
  report(1, 'every row is used once', bad, lines)
}

/** The selections to check: each program, each group under each lens that places programs, and the whole City, with and without a filter. */
function selections(y, filter = '') {
  const d = filtered(data[y], filter), s = am.programSums(c, d), out = []
  for (const code of s.keys()) out.push({ name: code, codes: [code], city: false })
  for (const [lens, levels] of Object.entries(model.LEVELS)) {
    const info = model.LENS_INFO[lens]
    if (!info.lookups || info.key !== 'program_code') continue
    for (const col of levels.slice(0, info.lookups)) {
      const groups = new Map()
      for (let r = 0; r < d.n; r++) {
        const g = label(d, col, r)
        if (!groups.has(g)) groups.set(g, new Set())
        groups.get(g).add(label(d, 'program_code', r))
      }
      for (const [g, codes] of groups) out.push({ name: `${lens} ${col} ${g}`, codes: [...codes], city: false })
    }
  }
  out.push({ name: filter || 'City of Toronto', codes: [...s.keys()], city: !filter })
  return { d, out }
}

// 2. The two bars are equal, and no part is negative
{
  const bad = [], lines = []
  let n = 0, worst = 0
  const filters = ['', ...c.lensFile.filters.flatMap(f => f.values.map(v => `${f.id}:${v.value}`))]
  for (const filter of filters) {
    let k = 0
    for (const y of years) {
      const { d, out } = selections(y, filter)
      for (const s of out) {
        const a = am.allMoneyFor(c, d, s.codes, s.city)
        const from = a.from.reduce((x, v) => x + v, 0), to = a.to.reduce((x, v) => x + v, 0)
        worst = Math.max(worst, Math.abs(from - to))
        if (Math.abs(from - to) > 1) bad.push(`${y} ${s.name}: comes from $${from.toFixed(2)}, goes $${to.toFixed(2)}`)
        const neg = [...a.from, ...a.to].filter(v => v < 0)
        if (neg.length) bad.push(`${y} ${s.name}: a part is negative (${neg.map(v => v.toFixed(2)).join(', ')})`)
        k++
      }
    }
    n += k
    lines.push(`${filter || 'No filter'}: ${k} selections in ${years.length} years (programs, groups under each lens that places programs, and the total)`)
  }
  lines.push(`${n} selections; the largest difference between the two bars is $${worst.toFixed(6)}`)
  report(2, 'the two bars are equal, and no part is negative', bad, lines)
}

// 3. The remainders add up to zero, and equal the planner's file
{
  const bad = [], lines = []
  const file = 'notes/2026-12-24-taxes-and-general-revenue-by-program.csv'
  const want = new Map(csv(at(file)).map(r => [r.program_code, r]))
  let n = 0, worst = 0
  const seen = new Set()
  for (const y of years) {
    let total = 0
    for (const [code, p] of sums[y]) {
      const a = am.allMoney([p], 'program')
      total += a.remainder
      const w = want.get(code)?.[y]
      seen.add(`${code} ${y}`)
      if (w === undefined || w === '') { bad.push(`${y} ${code}: no figure in ${file}`); continue }
      n++
      worst = Math.max(worst, Math.abs(a.remainder - Number(w)))
      if (Math.abs(a.remainder - Number(w)) > 0.006) bad.push(`${y} ${code}: remainder $${a.remainder.toFixed(2)}, the file has $${w}`)
    }
    if (Math.abs(total) > 1) bad.push(`${y}: the remainders add up to $${total.toFixed(2)}, not zero`)
    lines.push(`${y}: ${sums[y].size} programs, remainders add up to $${total.toFixed(2)}`)
  }
  for (const [code, r] of want) for (const y of years) if (r[y] !== '' && !seen.has(`${code} ${y}`)) bad.push(`${y} ${code}: in ${file}, not in the dashboard's data`)
  lines.push(`${n} program-years equal ${file}; the largest difference is $${worst.toFixed(4)}`)
  report(3, 'the remainders add up to zero, and equal the file of remainders', bad, lines)
}

// 4. The budget books
{
  const bad = [], lines = []
  const LIMIT = 50000
  const file = 'mappings/program-book-net.csv'
  const run = spawnSync(at('.venv/bin/python'), [at('ai-scripts/book_net_budgets.py'), '--json'], { encoding: 'utf8', maxBuffer: 1 << 26 })
  if (run.status !== 0) {
    report(4, 'the budget books', [`not run: ${(run.stderr || run.error?.message || 'the helper failed').trim().split('\n').pop()}`], [])
  } else {
    const books = JSON.parse(run.stdout)
    const norm = s => s.toLowerCase().replaceAll('&', 'and').replace(/[^a-z0-9]/g, '')   // some labels lose a space in the PDF's text
    const SUBSIDY = 'torontocommunityhousingcorporationsubs'                               // the 2019 book's label is cut off there
    const span = t => t.split(';').flatMap(part => { const [a, b] = part.trim().split('-').map(Number); return Array.from({ length: (b || a) - a + 1 }, (_, i) => a + i) })
    const rowFor = new Map()
    for (const r of csv(at(file))) {
      if (!r.status.startsWith('approved')) bad.push(`${file}: ${r.program_code} ${r.years} is ${r.status}`)
      for (const y of span(r.years)) {
        if (rowFor.has(`${r.program_code} ${y}`)) bad.push(`${file}: ${r.program_code} has two rows for ${y}`)
        rowFor.set(`${r.program_code} ${y}`, r)
      }
    }
    const count = { own: 0, other: 0, subsidy: 0, together: 0, differs: 0, none: 0 }
    const differ = [], none = [], renamed = []
    let worst = 0, n = 0
    for (const y of years) {
      const book = books[y].rows
      const line = name => book.filter(b => norm(b.label) === norm(name) && b.net !== null).at(-1)
      const subsidy = book.filter(b => norm(b.label).startsWith(SUBSIDY) && b.net !== null).at(-1)
      const published = new Map([...nameOf[y]].map(([name, code]) => [code, name]))
      const remainder = code => am.allMoney([sums[y].get(code)], 'program').remainder
      const found = code => {
        const row = rowFor.get(`${code} ${y}`), b = line(row?.book_label || published.get(code))
        if (!b) return { is: 'none' }
        const d = remainder(code) - b.net * 1000
        return { is: Math.abs(d) <= LIMIT ? 'matches' : subsidy && Math.abs(d - subsidy.net * 1000) <= LIMIT ? 'subsidy' : 'differs', d, b }
      }
      for (const code of sums[y].keys()) {
        n++
        const row = rowFor.get(`${code} ${y}`), f = found(code), name = published.get(code), who = `${y} ${code} ${name}`
        const said = row?.result ?? ''
        if (f.is === 'none') {
          count.none++
          none.push(`${who}: ${book.some(b => norm(b.label) === norm(name)) ? 'listed without a figure' : 'not listed by that name'}; remainder $${M(remainder(code))}M`)
          if (said) bad.push(`${who}: ${file} says "${said}", but the book has no figure beside ${row.book_label || 'that name'}`)
          continue
        }
        const where = `net budget $${M(f.b.net * 1000)}M (PDF p. ${f.b.pdf_page}), remainder $${M(remainder(code))}M, difference $${M(f.d)}M`
        if (f.is === 'matches') {
          worst = Math.max(worst, Math.abs(f.d))
          if (row?.book_label) { count.other++; renamed.push(`${who}: beside "${row.book_label}" in the book`) } else count.own++
        } else if (f.is === 'subsidy') { count.subsidy++; differ.push(`${who}: ${where}, which is the book's line for the Toronto Community Housing subsidy`) }
        else if (said === 'subsidy together') {
          // Neither matches alone: the two together must, once the subsidy is added
          const other = row.together_with, g = sums[y].has(other) ? found(other) : { is: 'none' }
          const back = rowFor.get(`${other} ${y}`)
          const pair = g.is === 'none' || !subsidy ? NaN : f.d + g.d - subsidy.net * 1000
          if (back?.result !== 'subsidy together' || back.together_with !== code) bad.push(`${who}: together with ${other}, but ${other} doesn't say the reverse`)
          if (!(Math.abs(pair) <= LIMIT)) bad.push(`${who}: with ${other} and the subsidy, the difference is $${pair.toFixed(0)}`)
          count.together++
          differ.push(`${who}: ${where}; with ${other}, the two differences come to the subsidy ($${M(subsidy.net * 1000)}M) within $${Math.abs(pair).toFixed(0)}`)
          continue
        } else { count.differs++; differ.push(`${who}: ${where}`) }
        if (said !== (f.is === 'differs' ? '' : f.is)) bad.push(`${who}: the book shows "${f.is}", and ${file} says "${said || 'nothing'}"`)
      }
      for (const [key, r] of rowFor) if (key.endsWith(` ${y}`) && !sums[y].has(r.program_code)) bad.push(`${file}: ${key} has no rows in the dashboard's data`)
      // The export copies the file into common.json
      const want = Object.fromEntries([...rowFor].filter(([k]) => k.endsWith(` ${y}`)).map(([k, r]) => [k.split(' ')[0], r.result]).sort())
      if (JSON.stringify(want) !== JSON.stringify(c.book_net?.[y] ?? {})) bad.push(`${y}: common.json's book_net isn't ${file}'s rows for the year. Run scripts/export_dashboard.py`)
    }
    lines.push(`${n} program-years, each against the table of net expenditures in its own year's budget book (pages as in mappings/organization-sources.csv)`)
    lines.push(`${count.own} are within $${LIMIT.toLocaleString('en-CA')} beside the program's own name, and ${count.other} beside another name that ${file} gives; the largest difference is $${worst.toFixed(0)}`)
    for (const l of renamed) lines.push('  ' + l)
    lines.push(`${count.subsidy + count.together + count.differs} differ by more than $${LIMIT.toLocaleString('en-CA')}: ${count.subsidy} by the housing subsidy, ${count.together} only match two together, ${count.differs} others`)
    for (const l of differ) lines.push('  ' + l)
    lines.push(`${count.none} can't be compared`)
    for (const l of none) lines.push('  ' + l)
    lines.push(`${file}: ${rowFor.size} program-years, each as the book shows; every program-year that matches has a row`)
    report(4, 'the budget books', bad, lines)
  }
}

// 5. The parts equal the mock-up's figures
{
  const bad = [], lines = []
  const file = 'notes/2026-12-24-where-the-money-comes-from-mockup.html'
  const line = readFileSync(at(file), 'utf8').split('\n').find(l => l.startsWith('const D='))
  const D = JSON.parse(line.slice('const D='.length).replace(/;?\s*$/, ''))
  const near = (a, b) => Math.abs(a / 1e6 - b) <= 0.00051     // the mock-up's figures are in millions, to three decimals
  // CreateTO's costs add up to zero in 2025, to within a billionth of a dollar. The mock-up's arithmetic took that
  // error for costs below zero, and drew a bar. The dashboard judges it to the cent, and has nothing to draw.
  // Transit Expansion's costs add up to 37 cents below zero in 2020. The mock-up drew each kind of cost on its own side.
  // The dashboard takes the kinds off each other first (cbrief-057), and has only the 37 cents left.
  const EXCEPT = {
    'P15 2025': "Its costs add up to zero, so the dashboard's bar is empty: the mock-up's bar comes from a rounding error.",
    'P60 2020': "Its costs add up to 37 cents below zero, so the dashboard's bar is empty: the mock-up drew the kinds of cost on both sides.",
  }
  const excepted = []
  let n = 0, figures = 0
  for (const [id, node] of Object.entries(D)) {
    for (const y of Object.keys(node.y)) {
      const w = node.y[y], all = [...sums[y].keys()]
      const codes = id === 'city' ? all : node.kids.length ? node.kids.flatMap(k => (D[k].kids.length ? D[k].kids : [k])).filter(k => sums[y].has(k)) : [id]
      const a = am.allMoneyFor(c, data[y], codes, id === 'city')
      const got = { s: a.from, u: a.to }
      n++
      // Two program-years are known to differ, and are counted apart
      const known = EXCEPT[`${codes.join('+')} ${y}`]
      if (known) {
        const differs = ['s', 'u'].flatMap(k => got[k].map((v, i) => !near(v, w[k][i]))).filter(Boolean).length
        if (a.total >= 0.5 || !differs) bad.push(`${y} ${node.name}: expected an empty bar that differs from the mock-up, and found a bar of $${a.total.toFixed(2)} with ${differs} parts that differ`)
        excepted.push(`${y} ${node.name}: ${differs} parts differ. ${known} The mock-up has $${M(w.s.reduce((x, v) => x + v, 0) * 1e6)}M`)
        continue
      }
      for (const k of ['s', 'u']) got[k].forEach((v, i) => { figures++; if (!near(v, w[k][i])) bad.push(`${y} ${node.name}: part ${k}[${i}] is ${(v / 1e6).toFixed(3)}, the mock-up has ${w[k][i]}`) })
      for (const [k, v] of [['E', a.expenses], ['V', a.revenues], ['rem', a.remainder]]) { figures++; if (!near(v, w[k])) bad.push(`${y} ${node.name}: ${k} is ${(v / 1e6).toFixed(3)}, the mock-up has ${w[k]}`) }
      // For the whole City the mock-up's direct costs already hold what is left over of the charges between programs
      const sub = { ...a.sub }
      if (id === 'city') sub.c_dir += sub.charges + sub.div_out - sub.charged - sub.div_in
      for (const k of am.SUM_KEYS) { figures++; if (!near(sub[k], w.sub[k] ?? 0)) bad.push(`${y} ${node.name}: ${k} is ${(sub[k] / 1e6).toFixed(3)}, the mock-up has ${w.sub[k] ?? 0}`) }
      for (const k of Object.keys(w.sub)) if (!am.SUM_KEYS.includes(k)) bad.push(`${y} ${node.name}: the mock-up has a sum ${k} that the dashboard doesn't`)
    }
  }
  lines.push(`${n} selection-years (${Object.keys(D).length} programs, groups and the whole City), ${figures.toLocaleString('en-CA')} figures in ${n - excepted.length} of them equal ${file}`)
  lines.push(`${excepted.length} selection-year${excepted.length === 1 ? ' differs' : 's differ'} as expected`)
  for (const l of excepted) lines.push('  ' + l)
  if (excepted.length !== Object.keys(EXCEPT).length) bad.push(`${excepted.length} of the ${Object.keys(EXCEPT).length} known differences were found`)
  report(5, "the parts equal the mock-up's figures", bad, lines)
}

// 6. The comparison table, and the list under each group
{
  const bad = [], lines = []
  const sum = a => a.reduce((x, v) => x + v, 0)
  const filters = ['', ...c.lensFile.filters.flatMap(f => f.values.map(v => `${f.id}:${v.value}`))]
  const lenses = Object.keys(model.LEVELS).filter(am.flowLens)
  let n = 0, lists = 0, listRows = 0, worst = 0, less = 0, costsIn = 0, refunds = 0
  for (const filter of filters) {
    let k = 0
    for (const y of years) {
      const d = filtered(data[y], filter)
      for (const lens of lenses) {
        const walk = path => {
          const sel = am.flowSelection(d, lens, path)
          if (!sel.codes) return
          const who = `${y} ${filter || 'no filter'} ${lens} ${path.join(' > ') || 'everything'}`
          const a = am.allMoneyFor(c, d, sel.codes, !filter && !path.length)
          const cmp = am.comparison(a)
          const shown = { from: sum(model.select(d, lens, path, 'revenues').val), to: sum(model.select(d, lens, path, 'expenses').val) }
          for (const flow of ['from', 'to']) {
            const first = cmp[flow][0].amount, total = am.comparisonTotal(cmp[flow]), bar = sum(a[flow])
            worst = Math.max(worst, Math.abs(first - shown[flow]), Math.abs(total - bar))
            if (Math.abs(first - shown[flow]) > 0.005) bad.push(`${who}, ${flow}: the table starts from $${first.toFixed(2)}, and the measure shows $${shown[flow].toFixed(2)}`)
            if (Math.abs(total - bar) > 0.01) bad.push(`${who}, ${flow}: the table adds up to $${total.toFixed(2)}, and the bar is $${bar.toFixed(2)}`)
            cmp[flow].slice(1).forEach(l => { if (l.amount < -0.005) bad.push(`${who}, ${flow}: "${l.label}" is below zero ($${l.amount.toFixed(2)})`) })
          }
          if (cmp.to.at(-1).less && cmp.to.at(-1).amount >= 5000) less++
          if (a.costsIn >= 5000) costsIn++
          if (a.refunds >= 5000) refunds++
          n++; k++
          const kids = model.children(d, lens, path, 'all')
          // The list under a group: each of the outliner's rows below it that holds whole programs
          const rows = kids.map(kid => ({ name: kid.label, codes: am.flowSelection(d, lens, kid.path).codes })).filter(r => r.codes)
          if (rows.length === kids.length && rows.length > 1) {
            const list = am.listRows(c, d, rows)
            lists++; listRows += list.rows.length
            const held = new Set(rows.flatMap(r => r.codes))
            if (held.size !== sel.codes.length || sum(rows.map(r => r.codes.length)) !== held.size) bad.push(`${who}: the list's rows don't hold each of its programs once`)
            for (const r of list.rows) {
              if (Math.abs(sum(r.from) - sum(r.to)) > 1) bad.push(`${who}: in the list, ${r.kid.name} comes from $${sum(r.from).toFixed(2)} and goes $${sum(r.to).toFixed(2)}`)
              if ([...r.from, ...r.to].some(v => v < 0)) bad.push(`${who}: in the list, ${r.kid.name} has a negative part`)
            }
          }
          for (const kid of kids) walk(kid.path)
        }
        walk([])
      }
    }
    lines.push(`${filter || 'No filter'}: ${k} selections in ${years.length} years, under ${lenses.join(', ')}`)
  }
  lines.push(`${n} selections: each table starts from the figure that the Revenues or Expenses measure shows, and adds up to its bar; the largest difference is $${worst.toFixed(6)}`)
  lines.push(`${refunds} have refunds of $5,000 or more, ${costsIn} have costs below zero shown as money coming in, and ${less} take money from other City programs off the costs`)
  lines.push(`${lists} lists with ${listRows.toLocaleString('en-CA')} bars: the two bars of each row are equal, and no part is negative`)
  report(6, 'the comparison table adds up, and the lists hold', bad, lines)
}

// Not numbered in the brief: what the dashboard leaves out because it is under a dollar. A part shows from
// PART_FROM up, and the sentence on a remainder shows from the same amount. The totals keep every cent.
{
  const bad = [], lines = [], close = [], empty = []
  // Selections that hold only these are shown as empty although they hold a few cents (see check 5)
  const CENTS = { 'P60 2020': 0.37 }
  let shown = 0, left = 0, worst = 0, most = 0, n = 0
  const filters = ['', ...c.lensFile.filters.flatMap(f => f.values.map(v => `${f.id}:${v.value}`))]
  for (const filter of filters) for (const y of years) {
    const { d, out } = selections(y, filter)
    for (const s of out) {
      const a = am.allMoneyFor(c, d, s.codes, s.city), who = `${y} ${filter || 'no filter'}, ${s.name}`
      n++
      for (const k of ['from', 'to']) {
        let gone = 0
        am.PARTS[k].forEach((p, i) => {
          const v = a[k][i]
          if (v >= am.PART_FROM) { shown++; return }
          if (v < 0.005) return
          left++; gone += v; worst = Math.max(worst, v)
          if (v >= 0.5) close.push(`${who}: "${p.name}" is $${v.toFixed(2)} of $${a.total.toFixed(2)}`)
        })
        most = Math.max(most, gone)
        if (gone >= 1) bad.push(`${who}: the parts left out of "${k}" add up to $${gone.toFixed(2)}, so the table's parts are a dollar or more short of its total`)
      }
      if (!s.city && a.remainder >= 0.5 && a.remainder < am.PART_FROM) close.push(`${who}: the remainder is $${a.remainder.toFixed(2)}, so there is no sentence on "Taxes and general revenue"`)
      if (a.total >= 0.005 && a.total < am.PART_FROM) (Math.abs(a.total - (CENTS[`${s.codes.join('+')} ${y}`] ?? NaN)) < 0.005 ? empty : bad).push(`${who}: the whole bar is $${a.total.toFixed(2)}, and is shown as empty`)
    }
  }
  lines.push(`${n} selections, as in check 2. A part shows from $${am.PART_FROM} up: ${shown.toLocaleString('en-CA')} parts are shown, and ${left} of half a cent or more are left out`)
  lines.push(`The largest part left out is $${worst.toFixed(2)}, and the most left out of one bar is $${most.toFixed(2)}`)
  lines.push(`At 50 cents or more, ${close.length} amounts are left out or go without their sentence:`)
  for (const l of close) lines.push('  ' + l)
  lines.push(`${empty.length} selections are shown as empty, as expected:`)
  for (const l of empty) lines.push('  ' + l)
  report('extra', 'what is left out for being under a dollar', bad, lines)
}

console.log(failed ? `\n${failed} check${failed > 1 ? 's' : ''} failed` : '\nEvery check passed')
process.exit(failed ? 1 : 0)
