/**
 * On a narrow phone, a long word in a table's heading or name can be wider than its column, and the browser then breaks it
 * after whichever letter still fits (“Administratio”, “n”). A soft hyphen before a common ending lets it break there
 * instead, with a hyphen (“Administra-tion”). It shows only where the word does break. In a heading, words of 12 letters
 * or more: shorter ones fit at 320 pixels.
 */
const ENDING = /^(.{4,}?)((?:tion|sion|ment|ture|ship|hood|bilit)(?:s|y|ies|al|er|ers)?)$/
const divide = (word: string) => word.replace(ENDING, '$1\u00ad$2')
export const breakable = (text: string) => text.replace(/[A-Za-z]{12,}/g, divide)

/** The same for a name in a trend's table, from 11 letters (“Development”), and a place to break after a slash (“Mgmt/”, “Research”). */
export const breakableName = (text: string) => text.replace(/[A-Za-z]{11,}/g, divide).replace(/\/(?=[A-Za-z])/g, '/\u200b')
