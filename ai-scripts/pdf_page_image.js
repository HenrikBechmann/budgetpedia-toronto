// Save PDF pages as PNG images, using macOS's own PDF reader (no poppler needed).
// For pages whose layout matters, such as organization charts, where the text tool loses the columns.
//
//   osascript -l JavaScript ai-scripts/pdf_page_image.js FILE OUT_PREFIX WIDTH PAGE [PAGE ...]
//
// Writes OUT_PREFIX-p{PAGE}.png for each PDF page number, WIDTH pixels wide (for example 2000).

ObjC.import('PDFKit')
ObjC.import('AppKit')

function run([file, prefix, width, ...pages]) {
    if (!file || !prefix || !width || !pages.length) return 'Usage: pdf_page_image.js FILE OUT_PREFIX WIDTH PAGE [PAGE ...]'
    const pdf = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(file))
    if (pdf.isNil()) return `Can't read ${file}`
    const out = []
    for (const n of pages.map(Number)) {
        if (!(n >= 1 && n <= pdf.pageCount)) { out.push(`p. ${n}: no such page (1 to ${pdf.pageCount})`); continue }
        const page = pdf.pageAtIndex(n - 1)
        const box = page.boundsForBox($.kPDFDisplayBoxMediaBox)
        const w = Number(width)
        const h = Math.round(w * box.size.height / box.size.width)
        const image = page.thumbnailOfSizeForBox($.NSMakeSize(w, h), $.kPDFDisplayBoxMediaBox)
        const rep = $.NSBitmapImageRep.imageRepWithData(image.TIFFRepresentation)
        const png = rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $())
        const path = `${prefix}-p${n}.png`
        png.writeToFileAtomically(path, true)
        out.push(path)
    }
    return out.join('\n')
}
