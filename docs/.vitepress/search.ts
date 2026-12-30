import type { Plugin } from 'vite'

/**
 * MiniSearch `processTerm`, for the index and for what the reader types: Arabic
 * words are found with and without the article (also «والـ», «بالـ», «للـ»),
 * diacritics and hamza, and with ة/ه and ى/ي confused.
 * VitePress sends this function to the browser as text: nothing from outside it may be used.
 */
export function searchTerm(term: string): string | null {
  const t = term
    .toLowerCase()
    .replace(/[\u0610-\u061a\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
  if (/^[وف]?(?:ال|بال|كال|لل|ل|ب|و)$/.test(t)) return null
  return t.replace(/^[وف]?(?:ال|بال|كال|لل)(?=[\u0621-\u064a]{3})/, '') || null
}

/** A found term as a pattern for the text on the page, the reverse of `searchTerm`. */
const pattern = `((term) => {
  const letter = { ا: '[اأإآٱ]', ي: '[يى]', ه: '[هة]' }
  return Array.from(term, (c) =>
    /[\\u0621-\\u064a]/.test(c)
      ? (letter[c] ?? c) + '[\\u064b-\\u065f\\u0670\\u0640]*'
      : escapeRegExp(c),
  ).join('')
})(term)`

/** Lets the search window of the default theme mark the Arabic words it found. */
export function highlightArabic(): Plugin {
  const from = '(${escapeRegExp(term)})'
  return {
    name: 'highlight-arabic-search',
    enforce: 'pre',
    transform(code, id) {
      if (!/VPLocalSearchBox\.vue$/.test(id)) return
      if (!code.includes(from))
        this.error('VPLocalSearchBox.vue changed: see highlightArabic()')
      return code.replace(from, () => '(${' + pattern + '})')
    },
  }
}
