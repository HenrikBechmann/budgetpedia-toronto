/** A link that opens in a new tab: every link to another site does, so that none takes the reader away from the dashboard (cbrief-057). */
export const Away = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener">{children}</a>
)
