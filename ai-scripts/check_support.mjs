// Checks the dashboard's property tax page, "How the budget adds up to the property tax" (cbrief-060). It runs the page's
// own arithmetic (web/dashboard/src/support.ts) on support.json, outside the browser, for every year, every pair of years
// and all three kinds of dollars. It doesn't check support.json against output/: a separate script should, without this code.
//
//   node ai-scripts/check_support.mjs            every check, with its numbers
//   node ai-scripts/check_support.mjs --notes    also lists the notes shown for each year and pair
//
// Needs Node 24 or later (it runs the TypeScript files as they are). Exits 1 if a check fails.
//   1  every table adds up, with every row opened: programs to groups, groups and corporate accounts to the property tax
//      (within a dollar), the parts to the corporate accounts, and every change is the later figure less the earlier one
//   2  what each row says is its figure, rounded, and no figure is shown with a minus sign
//   3  each program's need is the remainder in the dashboard's "Where all the money comes from"
//   4  the notes on particular years are the ones that mappings/support-notes.csv asks for
//   5  an address gives the same view back, and one that can't be used falls back
//   6  the download has the rows shown, and its columns add up to the property tax

import { register } from 'node:module'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// The dashboard's imports have no file extension, and its JSON files no type (Vite sees to both): add them for Node
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(spec, ctx, next) {
  if (/^\\.\\.?\\//.test(spec) && !/\\.[a-z]+$/.test(spec)) return next(spec + '.ts', ctx)
  return next(spec, ctx)
}
export async function load(url, ctx, next) {
  return next(url, url.endsWith('.json') ? { ...ctx, importAttributes: { type: 'json' } } : ctx)
}`))

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const at = (...p) => path.join(root, ...p)
const src = f => import(at('web/dashboard/src', f))
const model = await src('model.ts')
const S = await src('support.ts')
const { decode } = await src('data.ts')
const am = await src('allmoney.ts')
const json = f => JSON.parse(readFileSync(at('web/dashboard/public/data', f), 'utf8'))
const c = { ...json('common.json'), lensFile: json('lenses.json') }, f = json('support.json')
model.registerLenses(c.lensFile)

function csv(text) {
  const rows = []
  let row = [], field = '', quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch !== '"') field += ch
      else if (text[i + 1] === '"') { field += '"'; i++ } else quoted = false
    } else if (ch === '"') quoted = true
    else if (ch === ',') { row.push(field); field = '' }
    else if (ch === '\n') { row.push(field.replace(/\r$/, '')); rows.push(row); row = []; field = '' }
    else field += ch
  }
  return rows
}

let failed = 0
function report(n, title, bad, lines) {
  console.log(`\nCheck ${n}: ${title}`)
  for (const l of lines) console.log('  ' + l)
  if (bad.length) { failed++; console.log(`  FAILED: ${bad.length}`); for (const b of bad.slice(0, 20)) console.log('    ' + b) } else console.log('  passed')
}

const groups = [...new Set(Object.values(f.programs).flatMap(p => Object.values(p.groups ?? {})))]
const open = [S.CORPORATE, S.RATE, S.NEED, ...groups]
const DOLLARS = ['budgeted', 'real', 'per100k']
const views = []
for (const year of f.years) for (const compare of [null, ...f.years.filter(y => y < year)]) for (const dollars of DOLLARS) views.push({ year, compare, dollars, open })
const name = s => `${s.compare === null ? '' : s.compare + '-'}${s.year} ${s.dollars}`
const near = (x, y) => Math.abs(x - y) < 0.01
const sum = a => a.reduce((x, y) => x + y, 0)
const factor = { budgeted: () => 1, real: y => c.price_index[2026] / c.price_index[y], per100k: y => 1e5 / c.population[y] }

// 1. Every table adds up
{
  const bad = []
  let tables = 0, sums = 0
  const same = (s, what, x, y) => { sums++; if (!near(x, y)) bad.push(`${name(s)}: ${what}: ${x} and ${y}`) }
  for (const s of views) {
    tables++
    const rows = S.supportRows(f, c, s).filter(r => r.kind === 'row')
    const cols = s.compare === null ? [r => r.last.value] : [r => r.mids[0].value ?? 0, r => r.mids[1].value ?? 0, r => r.last.value]
    const one = key => rows.find(r => r.key === key)
    const groupRows = rows.filter(r => groups.includes(r.key))
    cols.forEach((v, i) => {
      const need = v(one(S.NEED)), accounts = v(one(S.CORPORATE)), tax = v(one('tax'))
      same(s, `groups and the sum row, column ${i}`, sum(groupRows.map(v)), need)
      // Each year's budget is within a dollar of balancing, in the City's own rows, and so is water, waste and parking, which
      // two years leave out
      const rate = s.compare === null ? v(one(S.RATE)) : 0
      sums++
      if (Math.abs(need + accounts + rate - tax) > 1.1) bad.push(`${name(s)}: the property tax, column ${i}: ${need + accounts + rate} and ${tax}`)
      same(s, `the parts, column ${i}`, sum(rows.filter(r => r.within.startsWith('Corporate accounts: ')).map(v)), accounts)
      for (const g of groupRows) {
        same(s, `programs of ${g.name}, column ${i}`, sum(rows.filter(r => r.within === (s.compare === null ? g.name : `${g.name}: its programs`)).map(v)), v(g))
        if (s.compare !== null) {
          const [x, y, z] = rows.filter(r => r.within === `${g.name}: where the change comes from`).map(v)
          same(s, `the causes in ${g.name}, column ${i}`, x + y - z, v(g))
        }
      }
    })
    if (s.compare === null) {
      for (const r of rows) if (r.mids.every(m => m.value !== null)) same(s, r.name, r.mids[0].value + r.mids[1].value - r.mids[2].value, r.last.value)
      same(s, 'property tax in the file', one('tax').last.value, f.property_tax[s.year] * factor[s.dollars](s.year))
    } else {
      for (const r of rows) same(s, `change in ${r.name}`, r.mids[1].value - r.mids[0].value, r.last.value)
      ;[s.compare, s.year].forEach((y, i) => same(s, `property tax of ${y} in the file`, one('tax').mids[i].value, f.property_tax[y] * factor[s.dollars](y)))
    }
  }
  report(1, 'every table adds up', bad, [`${tables} tables: ${f.years.length} years and ${views.filter(s => s.compare !== null).length / 3} pairs, in 3 kinds of dollars; ${sums.toLocaleString('en-CA')} sums`])
}

// 2. The words are the figures
{
  const bad = [], used = {}
  let cells = 0
  for (const s of views) {
    const digits = s.dollars === 'per100k' ? 2 : 1
    for (const r of S.supportRows(f, c, s)) {
      if (r.kind === 'row') for (const m of [...r.mids, r.last]) {
        if (m.value === null) { if (m.text && m.text !== 'not separate') bad.push(`${name(s)}: ${r.name}: "${m.text}" has no figure`); continue }
        cells++
        const words = m.text.replace(/[\d.,]+/, '#')
        used[words] = (used[words] ?? 0) + 1
        const shown = words === 'no change' ? 0 : Number(m.text.match(/[\d.,]+/)[0].replace(/,/g, ''))
        if (Math.abs(shown - Math.abs(m.value) / 1e6) > 0.5 / 10 ** digits + 1e-9) bad.push(`${name(s)}: ${r.name}: "${m.text}" for ${m.value}`)
        if (/[-−–]/.test(m.text)) bad.push(`${name(s)}: ${r.name}: "${m.text}"`)
        // The right word: "#" alone is for figures of zero or more, except where the row's heading says which way it goes
        const provides = r.section === S.PROVIDES || r.section === S.OWN_WAY
        const rounded = Math.round(Math.abs(m.value) / 1e6 * 10 ** digits) / 10 ** digits
        if (!provides && rounded > 0 && ((m.value < 0) !== /provides|surplus|less/.test(m.text))) bad.push(`${name(s)}: ${r.name}: "${m.text}" for ${m.value}`)
      }
    }
  }
  report(2, 'what each row says is its figure', bad, [`${cells.toLocaleString('en-CA')} figures`, `their words: ${Object.entries(used).map(([w, n]) => `"${w}" ${n}`).join(', ')}`])
}

// 3. The dashboard's own remainder
{
  const bad = []
  let programs = 0, most = 0
  for (const y of f.years) {
    const sums = am.programSums(c, decode(json(`year-${y}.json`), c))
    const here = Object.entries(f.programs).filter(([, p]) => p.figures[y])
    if (here.length !== sums.size) bad.push(`${y}: ${here.length} programs here, ${sums.size} in the dashboard`)
    for (const [code, p] of here) {
      programs++
      const theirs = sums.has(code) ? am.allMoney([sums.get(code)], 'program').remainder : NaN
      // The corporate accounts' remainder is after the property tax they collect
      const [costs, aside, drawn] = p.figures[y], ours = costs + aside - drawn
      if (p.section === 'corporate') continue
      most = Math.max(most, Math.abs(ours - theirs))
      if (!near(ours, theirs)) bad.push(`${y} ${code}: ${ours} here, ${theirs} there`)
    }
    const corporate = here.filter(([, p]) => p.section === 'corporate').map(([code]) => code)
    const ours = sum(corporate.map(code => S.need(f.programs[code].figures[y]))) - f.property_tax[y]
    const theirs = sum(corporate.map(code => am.allMoney([sums.get(code)], 'program').remainder))
    if (!near(ours, theirs)) bad.push(`${y} corporate accounts, less the property tax: ${ours} here, ${theirs} there`)
  }
  report(3, "each program's need is the dashboard's remainder", bad, [`${programs} programs in ${f.years.length} years, the corporate accounts together and after the property tax; largest difference $${most.toFixed(4)}`])
}

// 4. The notes, against the mapping file, by a rule written again here
{
  const bad = [], shown = {}
  const [head, ...rows] = csv(readFileSync(at('mappings/support-notes.csv'), 'utf8').replace(/^\uFEFF/, ''))
  const file = rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])))
  const [shead, ...srows] = csv(readFileSync(at('mappings/support-successors.csv'), 'utf8').replace(/^\uFEFF/, ''))
  const successors = srows.map(r => Object.fromEntries(shead.map((h, i) => [h, r[i]])))
  for (const s of views) {
    const years = s.compare === null ? [s.year] : [s.compare, s.year]
    const want = file.filter(n => {
      const [a, b = a] = n.years.split('-').map(Number)   // a period can be one year
      if (n.kind === 'alone') return years.length === 1 && years[0] === a
      if (n.kind === 'period') return years.some(y => y >= a && y <= b)
      return years.length === 2 && years[0] <= (Number(n.earlier_up_to) || b - 1) && years[1] >= (Number(n.later_from) || b)
    })
    const notes = S.supportNotes(f, s)
    const got = file.filter(n => notes.includes(n.text))
    const moved = successors.filter(n => notes.includes(n.note)), wantMoved = successors.filter(n => years.length === 2 && f.programs[n.program_code].figures[years[0]] && !f.programs[n.program_code].figures[years[1]])
    if (got.map(n => n.note_id).join() !== want.map(n => n.note_id).join() || moved.length !== wantMoved.length) bad.push(`${name(s)}: ${got.map(n => n.note_id)}, not ${want.map(n => n.note_id)}`)
    const fixed = notes.length - got.length - moved.length, wantFixed = 6 + (s.dollars === 'real' || (s.dollars === 'per100k' && s.year === 2026) ? 1 : 0) + (s.dollars === 'budgeted' ? 0 : 1)
    if (fixed !== wantFixed || new Set(notes).size !== notes.length) bad.push(`${name(s)}: ${fixed} other notes, not ${wantFixed}`)
    // Amounts in the notes are never adjusted: the last note says so when the table's are
    if (notes.findIndex(n => n.startsWith('Amounts in these notes')) !== (s.dollars === 'budgeted' ? -1 : notes.length - 1)) bad.push(`${name(s)}: the note about amounts isn't where it should be`)
    if (s.dollars === 'budgeted') shown[years.join('-')] = [...got.map(n => n.note_id), ...moved.map(n => `successor of ${n.program_code}`)].join(', ') || 'none'
  }
  report(4, 'the notes on particular years', bad, [`${views.length} views`, ...(process.argv.includes('--notes') ? Object.entries(shown).map(([k, v]) => `${k}: ${v}`) : [])])
}

// 5. The address
{
  const bad = []
  for (const s of views) if (JSON.stringify(S.supportFromQuery(f, S.supportToQuery(s))) !== JSON.stringify(s)) bad.push(name(s))
  const plain = '?v=1&view=property-tax&year=2026'
  const cases = {
    '?view=property-tax': plain,
    '?view=property-tax&year=2018': plain, '?view=property-tax&year=abc': plain, '?view=property-tax&year=': plain, '?view=property-tax&year=2026.0': plain,
    '?view=property-tax&year=2020&compare=2020': '?v=1&view=property-tax&year=2020',
    '?view=property-tax&year=2020&compare=2024': '?v=1&view=property-tax&year=2020',
    '?view=property-tax&compare=2018': plain, '?view=property-tax&dollars=2019': plain, '?view=property-tax&per=1000': plain,
    '?view=property-tax&open=Nobody|corporate|corporate|__proto__|constructor': plain + '&open=corporate',
    '?view=property-tax&year=2024&compare=2019&open=need|Agencies': '?v=1&view=property-tax&year=2024&compare=2019&open=need%7CAgencies',
  }
  for (const [q, want] of Object.entries(cases)) { const got = S.supportToQuery(S.supportFromQuery(f, q)); if (got !== want) bad.push(`${q}: ${got}`) }
  report(5, 'the address', bad, [`${views.length} views there and back, ${Object.keys(cases).length} short, wrong or doubtful addresses`])
}

// 6. The download
{
  const bad = []
  let figures = 0
  for (const s of views) for (const shut of [false, true]) {
    const state = shut ? { ...s, open: [] } : s
    const all = csv(S.supportCsv(f, c, state, 'x'))
    const table = all.filter(r => !r[0].startsWith('#')), body = table.slice(1)
    const rows = S.supportRows(f, c, state).filter(r => r.kind === 'row')
    if (body.length !== rows.length) bad.push(`${name(s)}: ${body.length} rows, not ${rows.length}`)
    if (table.some(r => r.length !== table[0].length)) bad.push(`${name(s)}: rows of different lengths`)
    if (all.length - table.length !== 2 + S.supportNotes(f, state).length) bad.push(`${name(s)}: ${all.length - table.length} lines of notes`)
    rows.forEach((r, i) => [...r.mids, r.last].forEach((m, j) => {
      figures++
      const cell = body[i][3 + j]
      if (m.value === null ? cell !== '' : !/^-?\d+\.\d\d$/.test(cell) || Math.abs(Number(cell) - m.value) > 0.006) bad.push(`${name(s)}: ${r.name}: "${cell}" for ${m.value}`)
    }))
    for (let j = 3; j < table[0].length; j++) {
      const top = body.filter(r => r[2] === '' && r[0] !== '' && r[1] !== 'All of these groups'), tax = body.find(r => r[0] === '')
      if (tax[j] !== '' && Math.abs(sum(top.map(r => Number(r[j]))) - Number(tax[j])) > 1.1) bad.push(`${name(s)}: column ${table[0][j]} doesn't add up to the property tax`)
    }
  }
  report(6, 'the download', bad, [`${views.length * 2} files, ${figures.toLocaleString('en-CA')} figures`])
}

console.log(failed ? `\n${failed} of 6 checks failed` : '\nAll 6 checks passed')
process.exit(failed ? 1 : 0)
