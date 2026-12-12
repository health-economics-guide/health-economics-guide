// Locale labels, direction, and language-tag helpers, one entry per code
// this site actually publishes (matching $lib/book.ts's LOCALES) — per
// spec/locales-for-global-sharing-with-svelte/index.md ("Labels live in
// locales.js's LOCALE_LABELS, one entry per code, in that language ...
// Falls back to the raw code via localeLabel() if a code has no label
// yet"). Every locale gets its own endonym.
//
// Format: "<language>" alone for a `-001` "worldwide" code (never a
// "World"/"International" qualifier — genuinely no region to name), or
// "<language> - <region>[ - <variant>]" for one with a real region —
// always the region's full name, in the label's own language, never an
// abbreviation ("Great Britain", not "UK"; "United States", not "US").
// "gb" is "Great Britain" specifically, not "United Kingdom" — this is a
// deliberate house choice, not a claim about the two names being
// synonyms. Every label follows this same " - "-joined shape so that
// `languageName()` below can recover the bare language name generically,
// by taking everything before the first " - ", without a second parallel
// data structure.
export const LOCALE_LABELS: Record<string, string> = {
  'en-us': 'English - United States',
  'en-gb': 'English - Great Britain',
  'en-gb-oxendict': 'English - Great Britain - Oxford',
  'ar-001': 'العربية',
  'bn-001': 'বাংলা',
  'bn-bd': 'বাংলা - বাংলাদেশ',
  'bn-in': 'বাংলা - ভারত',
  'ru-by': 'Русский - Беларусь',
  'ru-ru': 'Русский - Россия',
  'ar-dz': 'العربية - الجزائر',
  'ar-eg': 'العربية - مصر',
  'cy-001': 'Cymraeg',
  'cy-gb': 'Cymraeg - Prydain Fawr',
  'da-001': 'Dansk',
  'de-001': 'Deutsch',
  'de-de': 'Deutsch - Deutschland',
  'en-001': 'English',
  'es-001': 'Español',
  'es-es': 'Español - España',
  'es-mx': 'Español - México',
  'fr-001': 'Français',
  'fr-ca': 'Français - Canada',
  'fr-fr': 'Français - France',
  'hi-001': 'हिन्दी',
  'hi-in': 'हिन्दी - भारत',
  'id-001': 'Bahasa Indonesia',
  'id-id': 'Bahasa Indonesia - Indonesia',
  'id-my': 'Bahasa Indonesia - Malaysia',
  'is-001': 'Íslenska',
  'is-is': 'Íslenska - Ísland',
  'it-001': 'Italiano',
  'it-it': 'Italiano - Italia',
  'ja-001': '日本語',
  'ja-jp': '日本語 - 日本',
  'ko-001': '한국어',
  'ko-kr': '한국어 - 대한민국',
  'nl-001': 'Nederlands',
  'nl-nl': 'Nederlands - Nederland',
  'pt-001': 'Português',
  'pt-br': 'Português - Brasil',
  'pt-pt': 'Português - Portugal',
  'ru-001': 'Русский',
  'sv-001': 'Svenska',
  'sv-se': 'Svenska - Sverige',
  'sw-001': 'Kiswahili',
  'sw-tz': 'Kiswahili - Tanzania',
  'th-001': 'ไทย',
  'th-th': 'ไทย - ไทย',
  'tr-001': 'Türkçe',
  'tr-tr': 'Türkçe - Türkiye',
  'ur-001': 'اردو',
  'vi-001': 'Tiếng Việt',
  'vi-vn': 'Tiếng Việt - Việt Nam',
  'zh-001': '中文',
  'zh-cn': '中文 - 中国',
  'zh-th': '中文 - 泰国',
  'hi-np': 'हिन्दी - नेपाल',
  'cy-ar': 'Cymraeg - Ariannin',
  'de-at': 'Deutsch - Österreich',
  'da-dk': 'Dansk - Danmark',
  'fr-be': 'Français - Belgique',
  'ur-pk': 'اردو - پاکستان',
  'bg-001': 'Български',
  'bg-bg': 'Български - България',
  'bho-in': 'भोजपुरी - भारत',
  'bho-001': 'भोजपुरी',
  'cs-001': 'Čeština',
  'cs-cz': 'Čeština - Česko',
  'el-001': 'Ελληνικά',
  'el-gr': 'Ελληνικά - Ελλάδα',
  'el-cy': 'Ελληνικά - Κύπρος',
  'et-ee': 'Eesti - Eesti',
  'et-001': 'Eesti',
  'fa-001': 'فارسی',
  'fa-ir': 'فارسی - ایران',
  'fi-001': 'Suomi',
  'fi-fi': 'Suomi - Suomi',
  'ga-001': 'Gaeilge',
  'ga-ie': 'Gaeilge - Éire',
  'gu-001': 'ગુજરાતી',
  'gu-in': 'ગુજરાતી - ભારત',
  'ha-001': 'Hausa',
  'ha-ng': 'Hausa - Najeriya',
  'hr-001': 'Hrvatski',
  'hr-hr': 'Hrvatski - Hrvatska',
  'hu-001': 'Magyar',
  'hu-hu': 'Magyar - Magyarország',
  'jv-001': 'Basa Jawa',
  'kn-001': 'ಕನ್ನಡ',
  'kn-in': 'ಕನ್ನಡ - ಭಾರತ'
};

/**
 * Two-letter route aliases for the worldwide (`-001`) locales: `en` serves
 * the same content as `en-001`, `fr` as `fr-001`, and so on. Derived from the
 * label table so a new `-001` locale gets its alias automatically.
 */
export const LOCALE_ALIASES: Record<string, string> = Object.fromEntries(
  Object.keys(LOCALE_LABELS)
    .filter((code) => code.endsWith('-001'))
    .map((code) => [code.slice(0, -'-001'.length), code])
);

/** The real locale code behind a route alias (`en` -> `en-001`); any other code is returned as is. */
export function canonicalLocale(code: string): string {
  return LOCALE_ALIASES[code] ?? code;
}

/**
 * The published locale a URL's first segment most plausibly means.
 *
 * A link can name a locale the site does not publish — `/de-001/…` for the
 * German edition that lives at `/de-de/…`, or a bare `/de/…`. A segment that
 * is already a locale or alias comes back unchanged; otherwise it falls back
 * to a published locale in the same language, preferring the worldwide
 * `-001` edition and then the first in table order (`zh-001` → `zh-cn`,
 * `en-xx` → `en-001`). Returns `undefined` for a language the book is not
 * written in, so the caller can leave the reader's own choice alone.
 */
export function resolveLocale(segment: string): string | undefined {
  const code = segment.toLowerCase().replace(/_/g, '-');
  if (code in LOCALE_LABELS || code in LOCALE_ALIASES) return code;
  const language = code.split('-')[0];
  const sameLanguage = Object.keys(LOCALE_LABELS).filter((c) => c.split('-')[0] === language);
  return sameLanguage.find((c) => c.endsWith('-001')) ?? sameLanguage[0];
}

export function localeLabel(code: string): string {
  return LOCALE_LABELS[code] ?? code;
}

/**
 * The bare language name for a locale code — its label with any
 * " - <region>[ - <variant>]" suffix dropped. For contexts that want to
 * name the book's languages, not its routable locale variants (currently
 * just the home page's "available in" list — see $lib/book.ts's
 * LANGUAGES).
 */
export function languageName(code: string): string {
  return localeLabel(code).split(' - ')[0];
}

/** Right-to-left locale codes among the ones this site publishes. */
export const RTL_LOCALES: ReadonlySet<string> = new Set(['ar-001', 'ar-dz', 'ar-eg', 'ur-001', 'ur-pk', 'fa-001', 'fa-ir']);

export function localeDir(code: string): 'ltr' | 'rtl' {
  return RTL_LOCALES.has(canonicalLocale(code)) ? 'rtl' : 'ltr';
}

/**
 * The `lang` attribute value for a locale code.
 *
 * This is deliberately the *identity function*, not a normalizer: the
 * header's `LocalePicker` (`@lilydesignsystem/svelte-locale-picker`) also
 * writes `document.documentElement.lang` — on mount as well as on a real
 * switch — via its own `bcp47LocaleTag()`, which is `_` → `-` only. Once
 * that component hydrates, its value always wins, so returning anything
 * that would print differently here just produces a pointless flash where
 * the client immediately overwrites what the server rendered. `-001` is a
 * real, valid BCP 47 region subtag (CLDR's UN M49 "World" macro-region —
 * `en-001` is genuinely "English, World"), which is exactly why the
 * component's own author chose not to strip it either.
 */
export function langAttr(code: string): string {
  return canonicalLocale(code);
}
