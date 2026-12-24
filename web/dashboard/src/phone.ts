/**
 * Whether this is a phone: a screen whose shorter side is under 600 pixels, held either way (cbrief-053). index.html
 * decides it, before the page is drawn, and marks the page with the class that the style sheet uses.
 */
export const PHONE = document.documentElement.classList.contains('phone')
