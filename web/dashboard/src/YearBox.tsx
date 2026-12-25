// The box below a trend chart on a phone: the amounts of the year tapped, in place of a popup that floats over the
// chart (cbrief-057). It is on the page only: never in the saved picture, and never printed.

export interface YearRows {
  year: number
  /** One for each line, or part, with an amount that year. share: its part of the year's total, where there is one. */
  rows: { name: string; colour?: string; amount: string; share?: string }[]
}

const ASK = "Tap the chart to see a year's amounts."

/** An amount, with any note in brackets after it, such as "(count partly estimated)", on a line of its own below. */
function Amount({ of }: { of: string }) {
  const i = of.indexOf(' (')
  return i < 0 ? <td>{of}</td> : <td>{of.slice(0, i)} <span className="ybnote">{of.slice(i + 1)}</span></td>
}

function Amounts({ of }: { of: YearRows }) {
  return (
    <table>
      <caption>{of.year}</caption>
      <tbody>
        {of.rows.map((r, i) => (
          <tr key={i} className={r.colour ? undefined : 'tot'}>
            <th scope="row">{r.colour && <span className="swatch" style={{ background: r.colour }} />}<span>{r.name}</span></th>
            <Amount of={r.amount} />
            {r.share !== undefined && <td>{r.share}</td>}
          </tr>
        ))}
        {of.rows.length === 0 && <tr><th scope="row">No amounts for this year.</th></tr>}
      </tbody>
    </table>
  )
}

/**
 * The year tapped, or what to do before the first tap. Every year's amounts are laid out in the same place, unseen, so
 * the box is always as tall as its tallest year, at any width, and the page below doesn't move when the year changes.
 */
export function YearBox({ years, year }: { years: YearRows[]; year: number | null }) {
  const now = years.find(y => y.year === year)
  return (
    <div className="yearbox">
      {years.map(y => <div key={y.year} className="unseen" aria-hidden="true"><Amounts of={y} /></div>)}
      <div aria-live="polite">{now ? <Amounts of={now} /> : <p>{ASK}</p>}</div>
    </div>
  )
}
