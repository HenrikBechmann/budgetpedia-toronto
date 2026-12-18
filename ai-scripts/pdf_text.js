// Read or search the text of a PDF, using macOS's own PDF reader (no poppler needed).
//
//   osascript -l JavaScript ai-scripts/pdf_text.js info   FILE
//   osascript -l JavaScript ai-scripts/pdf_text.js page   FILE 263 267 [...]
//   osascript -l JavaScript ai-scripts/pdf_text.js search FILE "regular expression" [characters of context, default 200]
//
// Page numbers are PDF page numbers. Searches ignore case and show every match.
// Tables come out as a run of text: names first, then numbers. Match them up with care.

ObjC.import('PDFKit')

function run([command, file, ...rest]) {
    const usage = 'Usage: pdf_text.js info|page|search FILE [pages, or a pattern and context]'
    if (!file) return usage
    const pdf = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(file))
    if (pdf.isNil()) return `Can't read ${file}`
    const count = pdf.pageCount
    const text = n => (ObjC.unwrap(pdf.pageAtIndex(n - 1).string) || '').replace(/\s+/g, ' ').trim()
    const pages = Array.from({ length: count }, (_, i) => i + 1)

    if (command === 'info') {
        const empty = pages.filter(n => text(n).length < 20)
        return `${count} pages; ${empty.length} with little or no text${empty.length ? ': ' + empty.join(', ') : ''}`
    }
    if (command === 'page' && rest.length) {
        return rest.map(Number).map(n =>
            n >= 1 && n <= count ? `--- p. ${n}\n${text(n)}` : `--- p. ${n}: no such page (1 to ${count})`).join('\n\n')
    }
    if (command === 'search' && rest.length) {
        const pattern = new RegExp(rest[0], 'gi')
        const context = Number(rest[1] || 200)
        const found = pages.flatMap(n => {
            const t = text(n)
            return [...t.matchAll(pattern)].map(m =>
                `p. ${n}: ${t.slice(Math.max(0, m.index - context), m.index + m[0].length + context)}`)
        })
        return found.length ? `${found.length} matches\n\n${found.join('\n\n')}` : 'No matches'
    }
    return usage
}
