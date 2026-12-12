// Shared book types and the part manifest.
//
// This module holds no chapter prose — only the small metadata that both the
// server load functions and the Svelte components need, so it is safe to import
// from either side. The prose lives in `#lib/server/book.ts`, which is
// server-only and therefore never reaches a client bundle.

import { localeLabel, languageName, resolveLocale, LOCALE_ALIASES } from '#lib/locales.js';

/** One entry in the table of contents. */
export type ChapterRef = {
  /** URL slug, e.g. `1-1-introduction-to-health-economics` or `preface`. */
  slug: string;
  /** Chapter number as printed, e.g. `1.1`. Empty for front matter. */
  number: string;
  /** Chapter title without the `Chapter N.N — ` prefix. */
  title: string;
  /** Part number this chapter belongs to; 0 for front matter. */
  part: number;
};

/** One of the book's five parts. */
export type Part = {
  number: number;
  title: string;
  /** The one-line framing shown under the part title. */
  tagline: string;
};

/** One locale the book is written in, per `locales/<slug>/topics/` upstream. */
export type Locale = {
  /** URL slug and directory name, e.g. `en-us`. Matches the source repo's `locales/<slug>/`. */
  slug: string;
  /** Reader-facing label for the locale picker. */
  label: string;
};

/**
 * The book's locales, in the order offered by the picker — sorted by code,
 * per spec/locales-for-global-sharing-with-svelte/index.md's "Locale picker"
 * section (the `-001` "worldwide" suffix, used for a locale with no single
 * national dialect, happens to sort before any letter-starting regional
 * suffix).
 *
 * Kept in sync by hand with the source repo's `locales/` directory — the
 * codes here are exactly spec/locales-for-global-sharing-with-svelte/
 * locales.tsv's list. The book repo's `locales/` also has a few
 * ISO-3166-suffixed duplicates of these (`en-150`) left over from before that spec
 * settled on the `-001` "worldwide" convention; they are not listed here
 * and so never appear on the live site, even though `pnpm sync` still
 * vendors their content (harmless, just unused). `ar-eg`, `ar-dz`, `ru-ru`, `ru-by`, `bn-bd`, `bn-in` and `id-my` are listed too. `cy-gb`, `es-es`, `es-mx`, `da-001`, `hi-in`, `is-001`, `ja-001`,
 * `it-001`, `ko-001`, `nl-001`, `sv-001`, `sw-001`, `th-001`, `tr-001`, `vi-001` and `zh-001` are listed alongside their regional or worldwide
 * counterparts so that every locale the book is translated into is served.
 */
export const LOCALES: Locale[] = [
  { slug: 'ar-001', label: localeLabel('ar-001') },
  { slug: 'ar-eg', label: localeLabel('ar-eg') },
  { slug: 'ar-dz', label: localeLabel('ar-dz') },
  { slug: 'bn-001', label: localeLabel('bn-001') },
  { slug: 'bn-bd', label: localeLabel('bn-bd') },
  { slug: 'bn-in', label: localeLabel('bn-in') },
  { slug: 'cy-001', label: localeLabel('cy-001') },
  { slug: 'cy-gb', label: localeLabel('cy-gb') },
  { slug: 'da-001', label: localeLabel('da-001') },
  { slug: 'de-001', label: localeLabel('de-001') },
  { slug: 'de-de', label: localeLabel('de-de') },
  { slug: 'en-001', label: localeLabel('en-001') },
  { slug: 'en-gb', label: localeLabel('en-gb') },
  { slug: 'en-gb-oxendict', label: localeLabel('en-gb-oxendict') },
  { slug: 'en-us', label: localeLabel('en-us') },
  { slug: 'es-001', label: localeLabel('es-001') },
  { slug: 'es-es', label: localeLabel('es-es') },
  { slug: 'es-mx', label: localeLabel('es-mx') },
  { slug: 'fr-001', label: localeLabel('fr-001') },
  { slug: 'fr-ca', label: localeLabel('fr-ca') },
  { slug: 'fr-fr', label: localeLabel('fr-fr') },
  { slug: 'hi-001', label: localeLabel('hi-001') },
  { slug: 'hi-in', label: localeLabel('hi-in') },
  { slug: 'id-001', label: localeLabel('id-001') },
  { slug: 'id-id', label: localeLabel('id-id') },
  { slug: 'id-my', label: localeLabel('id-my') },
  { slug: 'is-001', label: localeLabel('is-001') },
  { slug: 'is-is', label: localeLabel('is-is') },
  { slug: 'it-001', label: localeLabel('it-001') },
  { slug: 'it-it', label: localeLabel('it-it') },
  { slug: 'ja-001', label: localeLabel('ja-001') },
  { slug: 'ja-jp', label: localeLabel('ja-jp') },
  { slug: 'ko-001', label: localeLabel('ko-001') },
  { slug: 'ko-kr', label: localeLabel('ko-kr') },
  { slug: 'nl-001', label: localeLabel('nl-001') },
  { slug: 'nl-nl', label: localeLabel('nl-nl') },
  { slug: 'pt-001', label: localeLabel('pt-001') },
  { slug: 'pt-br', label: localeLabel('pt-br') },
  { slug: 'pt-pt', label: localeLabel('pt-pt') },
  { slug: 'ru-001', label: localeLabel('ru-001') },
  { slug: 'ru-ru', label: localeLabel('ru-ru') },
  { slug: 'ru-by', label: localeLabel('ru-by') },
  { slug: 'sv-001', label: localeLabel('sv-001') },
  { slug: 'sv-se', label: localeLabel('sv-se') },
  { slug: 'sw-001', label: localeLabel('sw-001') },
  { slug: 'sw-tz', label: localeLabel('sw-tz') },
  { slug: 'th-001', label: localeLabel('th-001') },
  { slug: 'th-th', label: localeLabel('th-th') },
  { slug: 'tr-001', label: localeLabel('tr-001') },
  { slug: 'tr-tr', label: localeLabel('tr-tr') },
  { slug: 'ur-001', label: localeLabel('ur-001') },
  { slug: 'vi-001', label: localeLabel('vi-001') },
  { slug: 'vi-vn', label: localeLabel('vi-vn') },
  { slug: 'zh-001', label: localeLabel('zh-001') },
  { slug: 'zh-cn', label: localeLabel('zh-cn') },
  { slug: 'zh-th', label: localeLabel('zh-th') },
  { slug: 'hi-np', label: localeLabel('hi-np') },
  { slug: 'cy-ar', label: localeLabel('cy-ar') },
  { slug: 'de-at', label: localeLabel('de-at') },
  { slug: 'da-dk', label: localeLabel('da-dk') },
  { slug: 'fr-be', label: localeLabel('fr-be') },
  { slug: 'ur-pk', label: localeLabel('ur-pk') },
  { slug: 'bg-001', label: localeLabel('bg-001') },
  { slug: 'bg-bg', label: localeLabel('bg-bg') },
  { slug: 'bho-in', label: localeLabel('bho-in') },
  { slug: 'bho-001', label: localeLabel('bho-001') },
  { slug: 'cs-001', label: localeLabel('cs-001') },
  { slug: 'cs-cz', label: localeLabel('cs-cz') },
  { slug: 'el-001', label: localeLabel('el-001') },
  { slug: 'el-gr', label: localeLabel('el-gr') },
  { slug: 'el-cy', label: localeLabel('el-cy') },
  { slug: 'et-ee', label: localeLabel('et-ee') },
  { slug: 'et-001', label: localeLabel('et-001') },
  { slug: 'fa-001', label: localeLabel('fa-001') },
  { slug: 'fa-ir', label: localeLabel('fa-ir') },
  { slug: 'fi-001', label: localeLabel('fi-001') },
  { slug: 'fi-fi', label: localeLabel('fi-fi') },
  { slug: 'ga-001', label: localeLabel('ga-001') },
  { slug: 'ga-ie', label: localeLabel('ga-ie') },
  { slug: 'gu-001', label: localeLabel('gu-001') },
  { slug: 'gu-in', label: localeLabel('gu-in') },
  { slug: 'ha-001', label: localeLabel('ha-001') },
  { slug: 'ha-ng', label: localeLabel('ha-ng') },
  { slug: 'hr-001', label: localeLabel('hr-001') },
  { slug: 'hr-hr', label: localeLabel('hr-hr') },
  { slug: 'hu-001', label: localeLabel('hu-001') },
  { slug: 'hu-hu', label: localeLabel('hu-hu') },
  { slug: 'jv-001', label: localeLabel('jv-001') },
  { slug: 'kn-001', label: localeLabel('kn-001') },
  { slug: 'kn-in', label: localeLabel('kn-in') }
];

/** Locale slugs only, for validating a route param against the known set. */
export const LOCALE_SLUGS: string[] = LOCALES.map((locale) => locale.slug);

/**
 * One entry per distinct LANGUAGE the book is written in, not per routable
 * locale variant — collapsing English's three dialects (`en-gb`,
 * `en-gb-oxendict`, `en-us`) down to the single language-only `en-001`
 * entry, and German's regional `de-de` down to the worldwide `de-001`. For contexts that want to name the book's languages rather than
 * list every locale a reader could switch to — currently just the home
 * page's "available in" sentence, which would otherwise say "English"
 * three times over.
 */
export const LANGUAGES: Locale[] = LOCALES.filter(
  (locale) => !['en-gb', 'en-gb-oxendict', 'en-us', 'de-de', 'da-dk', 'fr-be', 'ur-pk', 'bg-bg', 'bho-in', 'cs-cz', 'el-gr', 'el-cy', 'et-ee', 'fa-ir', 'fi-fi', 'ga-ie', 'gu-in', 'ha-ng', 'hr-hr', 'hu-hu', 'kn-in'].includes(locale.slug)
).map((locale) => ({ ...locale, label: languageName(locale.slug) }));

/**
 * The locale served at unprefixed reference pages (glossary, index) and used
 * for "browse the chapters" links from locale-neutral pages. Oxford spelling
 * is the book's own house style (`spec/oxford-spelling.md` upstream), so it is
 * the natural default rather than picking one of the two national dialects.
 */
export const DEFAULT_LOCALE = 'en-gb-oxendict';

/** Two-letter aliases (`en`, `fr`, ...) that render the content of their `-001` locale. */
export const ALIAS_SLUGS: string[] = Object.keys(LOCALE_ALIASES).filter((alias) =>
  LOCALE_SLUGS.includes(LOCALE_ALIASES[alias])
);

/** Every locale route param to prerender: the real slugs plus the aliases. */
export const ROUTABLE_LOCALE_SLUGS: string[] = [...LOCALE_SLUGS, ...ALIAS_SLUGS];

/** Is `value` one of the book's locale slugs, or a two-letter alias of one? */
export function isLocale(value: string): boolean {
  return ROUTABLE_LOCALE_SLUGS.includes(value);
}

/**
 * The locale route that best matches a list of browser language tags (most
 * preferred first, as in `navigator.languages`), or `undefined` when none of
 * them is a language the book is published in.
 *
 * Each tag is tried in order, normalised (`cy_GB` -> `cy-gb`), and resolved
 * in three steps:
 *  1. an exact route wins (`en-GB` -> `en-gb`; a bare `en` counts as the
 *    language, so it goes to step 2);
 *  2. else the language's international `-001` route (`en-AU` -> `en-001`,
 *     `cy-GB` -> `cy-001`);
 *  3. else the nearest published locale in the same language (`zh-TW` ->
 *     `zh-cn`, where there is no `zh-001`).
 * Publishing a more specific locale later (a `cy-gb` route) takes effect
 * without touching this function.
 */
export function localeForLanguages(tags: readonly string[]): string | undefined {
  for (const tag of tags) {
    const code = tag.toLowerCase().replace(/_/g, '-');
    if (LOCALE_SLUGS.includes(code)) return code;
    const international = `${code.split('-')[0]}-001`;
    if (LOCALE_SLUGS.includes(international)) return international;
    const near = resolveLocale(code);
    if (near && isLocale(near)) return near;
  }
  return undefined;
}

/**
 * The five parts, in reading order. Kept in sync by hand with the source repo's
 * README — the chapter files themselves record only their own number, not the
 * part groupings or taglines.
 */
export const PARTS: Part[] = [
  {
    number: 1,
    title: 'Foundations',
    tagline: 'why health is economically different, and the models that explain it'
  },
  {
    number: 2,
    title: 'Evaluation and Evidence',
    tagline: "the analyst's toolkit: valuing outcomes, building models, testing claims"
  },
  {
    number: 3,
    title: 'Systems, Policy and Priorities',
    tagline: 'how societies organize, fund, and share out healthcare'
  },
  {
    number: 4,
    title: 'Global and Societal Issues',
    tagline:
      'health beyond one system: behaviour, global trade and financing, the planet, and the public conversation'
  },
  {
    number: 5,
    title: 'Digital, Software, and Technology',
    tagline:
      'the economics of health technology: innovation, digital care, artificial intelligence, software, robotics, and data'
  }
];

/** Where the book's source lives, for "edit this page" and provenance links. */
export const SOURCE_REPO = 'https://github.com/health-economics-guide/health-economics-guide';

/** Where the Claude Code skills for this guide live, in the source repo. */
export const SKILLS_REPO = `${SOURCE_REPO}/tree/main/skills`;
