<script lang="ts">
  import SearchGate from '#lib/SearchGate.svelte';
  import { page } from '$app/state';
  import { goto } from '$app/navigation';
  import {
    SkipLink,
    GrailLayout,
    GrailLayoutTopHeader,
    GrailLayoutCenterMain,
    GrailLayoutBottomFooter
  } from '@lilydesignsystem/svelte-headless';
  import PickerBar, { DEFAULT_THEMES } from '@lilydesignsystem/svelte-picker-bar';
  // The picker menus' option lists are left empty while prerendering: written
  // into every page they bloat the build past GitHub Pages' 1 GB limit.
  import { browser } from '$app/env';
  import { SOURCE_REPO, LOCALES, LOCALE_SLUGS, DEFAULT_LOCALE } from '#lib/book.js';
  import { ui } from '#lib/i18n.js';
  import { canonicalLocale, resolveLocale } from '#lib/locales.js';

  let { children } = $props();

  const LOCALE_LABELS: Record<string, string> = Object.fromEntries(
    LOCALES.map((locale) => [locale.slug, locale.label])
  );

  // The locale of the page currently showing, when there is one — set on
  // every `/<slug>/...` route, absent on locale-neutral pages
  // (home, glossary, index). UI chrome (nav, picker labels, footer) follows
  // it, falling back to the house-style default on locale-neutral pages —
  // see spec/locales-for-global-sharing-with-svelte/index.md's bug-fix note
  // on UI chrome staying hardcoded English.
  // A URL naming a locale the site does not publish (`/de-001/…`) resolves to
  // the nearest published one, so the picker and chrome follow the URL rather
  // than falling back to the reader's saved choice.
  const currentLocale = $derived(
    page.params.locale ? resolveLocale(page.params.locale) : undefined
  );
  const t = $derived(ui(currentLocale ?? DEFAULT_LOCALE));

  // A two-letter alias (`/en/...`) serves the same page as its `-001` locale
  // (`/en-001/...`); point search engines at the real one.
  const canonicalHref = $derived(
    currentLocale && canonicalLocale(currentLocale) !== currentLocale
      ? `https://health-economics-guide.github.io${page.url.pathname.replace(
          `/${currentLocale}/`,
          `/${canonicalLocale(currentLocale)}/`
        )}`
      : null
  );

  /**
   * The cross-locale topic slug map is large (hundreds of KB), so it is not
   * embedded in every page. It is one static file, fetched the first time a
   * reader switches language on a topic page.
   */
  let slugMapPromise: Promise<Record<string, Record<string, string>>> | undefined;
  function loadSlugMap(): Promise<Record<string, Record<string, string>>> {
    slugMapPromise ??= fetch('/locale-slugs.json')
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => {
        slugMapPromise = undefined;
        return {};
      });
    return slugMapPromise;
  }

  /**
   * Where switching to `newLocale` should go from the page showing now.
   *
   * A chapter page jumps to the *same chapter* in the new locale via the
   * cross-locale slug map (most chapters share a slug across locales, but a
   * few — "Modelling"/"Modeling" — do not). Anywhere else lands on the new
   * locale's contents page, since locale-neutral pages (home, glossary,
   * index) have no per-locale equivalent to jump to.
   */
  async function targetPathForLocale(newLocale: string): Promise<string> {
    const chapterMatch = page.url.pathname.match(/^\/[^/]+\/topics\/([^/]+)\/?$/);
    if (chapterMatch && page.data?.ref) {
      const key: string = page.data.ref.part === 0 ? 'front-matter' : page.data.ref.number;
      const mapped = (await loadSlugMap())[key]?.[newLocale];
      if (mapped) return `/${newLocale}/topics/${mapped}/`;
    }
    return `/${newLocale}/contents/`;
  }

  /**
   * The locale picker fires `onChange` once on mount (to apply the initial
   * `lang`/`dir`) as well as on a genuine user selection — the two are
   * indistinguishable from here, see the Lily locale-picker source. Treat the
   * very first call as that mount-time initialisation, never navigation; only
   * calls after that come from the reader actually choosing a language.
   */
  let readyToNavigate = false;

  async function handleLocaleChange(newLocale: string): Promise<void> {
    if (!readyToNavigate) {
      readyToNavigate = true;
      return;
    }
    // Already reading this locale (e.g. the home page `/` just forwarded here on
    // the browser's language): stay on the page rather than jump to its contents.
    if (currentLocale && canonicalLocale(currentLocale) === canonicalLocale(newLocale)) return;
    const target = await targetPathForLocale(newLocale);
    if (target === page.url.pathname) return;
    // `target` can be a cross-locale chapter slug from `localeSlugMap`; if that
    // ever drifts and the route doesn't resolve, land on the locale's contents
    // page instead of leaving the picker's selection dangling.
    goto(target).catch(() => goto(`/${newLocale}/contents/`));
  }

  // PickerBar labels its default themes itself. These are the site's own
  // shorter names for the UK/US government and NHS themes; they win over the
  // PickerBar's, and the list below is sorted by them.
  const THEME_LABELS: Record<string, string> = {
    'united-kingdom-government-digital-service': 'UK Government',
    'united-kingdom-national-health-service-england-for-patients': 'NHS England',
    'united-kingdom-national-health-service-england-for-practitioners':
      'NHS England (Practitioners)',
    'united-kingdom-national-health-service-scotland-for-patients': 'NHS Scotland',
    'united-kingdom-national-health-service-scotland-for-practitioners':
      'NHS Scotland (Practitioners)',
    'united-kingdom-national-health-service-wales-for-patients': 'NHS Wales',
    'united-kingdom-national-health-service-wales-for-practitioners':
      'NHS Wales (Practitioners)',
    'united-kingdom-national-health-service-wales-dhcw-design-system': 'NHS Wales DHCW Light',
    'united-kingdom-national-health-service-wales-dhcw-design-system-dark': 'NHS Wales DHCW Dark',
    'united-states-web-design-system': 'US Web Design System',
    'united-arab-emirates-aegov-design-system': 'United Arab Emirates AEGOV Design System'
  };

  // Themes that @lilydesignsystem/themes ships but the PickerBar's own default
  // list does not have yet. Duplicates are dropped below, so an entry does no
  // harm once the PickerBar catches up.
  const NEWER_THEMES = [
    'argentina-poncho',
    'australia-health-design-system',
    'australia-new-south-wales-design-system',
    'australia-queensland-government-design-system',
    'italy-designers-italia',
    'united-arab-emirates-aegov-design-system',
    'united-nations'
  ];

  // Alphabetical by the name shown, with the UK and US themes after all the others, as
  // spec/lily-design-system-svelte-with-picker-bar/index.md asks. The picker
  // would otherwise sort every theme into one list by label, so `sortThemes`
  // is turned off below.
  const isUkOrUsTheme = (slug: string) => /^united-(kingdom|states)-/.test(slug);
  const themeName = (slug: string) => THEME_LABELS[slug] ?? slug;
  const THEMES = [...new Set([...DEFAULT_THEMES, ...NEWER_THEMES])].sort(
    (a, b) => Number(isUkOrUsTheme(a)) - Number(isUkOrUsTheme(b)) ||
      themeName(a).localeCompare(themeName(b), 'en')
  );

  // "Contents" follows whichever locale is currently showing, falling back
  // to the house-style default on locale-neutral pages.
  const siteLinks = $derived([
    { href: `/${currentLocale ?? DEFAULT_LOCALE}/contents/`, label: t.contents },
    { href: `/${currentLocale ?? DEFAULT_LOCALE}/glossary/`, label: t.glossary },
    { href: `/${currentLocale ?? DEFAULT_LOCALE}/index/`, label: t.index }
  ]);

  // Project links for the header's link picker (a home icon, leftmost). Labels
  // are proper names or file names, so they need no translation; only the
  // picker's own name (`t.pickerLink`) does. All open in a new tab.
  const projectLinks = [
    { id: 'github', label: 'GitHub', href: SOURCE_REPO, newTab: true },
    {
      id: 'codeberg',
      label: 'Codeberg',
      href: 'https://codeberg.org/health-economics-guide/health-economics-guide',
      newTab: true
    },
    {
      id: 'gitlab',
      label: 'GitLab',
      href: 'https://gitlab.com/health-economics-guide/health-economics-guide',
      newTab: true
    },
    { id: 'llms', label: 'llms.txt', href: '/llms.txt', newTab: true },
    {
      id: 'metrics',
      label: 'Health Economics Metrics',
      href: 'https://health-economics-metrics.github.io/',
      newTab: true
    },
    {
      id: 'green-book',
      label: 'The Green Book',
      href: 'https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government',
      newTab: true
    },
    {
      id: 'lily',
      label: 'Lily Design System',
      href: 'https://github.com/LilyDesignSystem',
      newTab: true
    }
  ];

  // Read at share time (inside each href, not as a static prop), so it
  // reflects whatever page is showing even after a client-side
  // navigation the layout itself doesn't re-run for.
  function pageTitle(): string {
    return typeof document !== 'undefined' ? document.title : '';
  }

  const shareTargets = [
    {
      id: 'email',
      label: 'Email Link',
      href: (url: string) =>
        `mailto:?subject=${encodeURIComponent(pageTitle())}&body=${encodeURIComponent(url)}`,
      newTab: false
    },
    {
      id: 'linkedin',
      label: 'Share on LinkedIn',
      href: (url: string) =>
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    },
    {
      id: 'reddit',
      label: 'Share on Reddit',
      href: (url: string) =>
        `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(pageTitle())}`
    },
    {
      id: 'bluesky',
      label: 'Share on Bluesky',
      href: (url: string) =>
        `https://bsky.app/intent/compose?text=${encodeURIComponent(`${pageTitle()} ${url}`)}`
    },
    {
      id: 'mastodon',
      label: 'Share on Mastodon',
      href: (url: string) =>
        `https://mastodonshare.com/?text=${encodeURIComponent(pageTitle())}&url=${encodeURIComponent(url)}`
    }
  ];
</script>

<svelte:head>
  {#if canonicalHref}<link rel="canonical" href={canonicalHref} />{/if}
</svelte:head>

<SkipLink href="#main" label={t.skipToContent} />

<GrailLayout class="site">
  <GrailLayoutTopHeader class="site-header">
    <a class="site-brand" href="/">
      <span class="site-brand-icon" aria-hidden="true">⚕</span>
      <span class="site-brand-title">{t.siteName}</span>
    </a>

    <nav class="site-nav" aria-label="Site">
      {#each siteLinks as link (link.href)}
        <a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>
          {link.label}
        </a>
      {/each}
      <a href={SOURCE_REPO} rel="noopener">{t.source}</a>
    </nav>

    <PickerBar
      class="site-controls"
      labels={{
        link: t.pickerLink,
        search: t.pickerSearch,
        searchInput: t.pickerSearchInput,
        searchSubmit: t.pickerSearchSubmit,
        theme: t.pickerTheme,
        locale: t.pickerLocale,
        textSize: t.pickerTextSize,
        share: t.pickerShare
      }}
      links={projectLinks}
      themesUrl="/assets/themes/"
      themes={browser ? THEMES : []}
      themeProps={{
        themeLabels: THEME_LABELS,
        sortThemes: false,
        defaultValue: 'light',
        detectFromSystem: true,
        storageKey: 'health-economics-guide-theme'
      }}
      locales={browser ? LOCALE_SLUGS : []}
      localeProps={{
        value: currentLocale ? canonicalLocale(currentLocale) : currentLocale,
        defaultValue: DEFAULT_LOCALE,
        storageKey: 'health-economics-guide-locale',
        localeLabels: LOCALE_LABELS,
        onChange: handleLocaleChange
      }}
      textSizeProps={{ storageKey: 'health-economics-guide-text-size' }}
      shareTargets={shareTargets}
      shareProps={{
        copyLabel: t.copyLabel,
        copiedLabel: t.copiedLabel,
        copyFailedLabel: t.copyFailedLabel
      }}
    />
  </GrailLayoutTopHeader>

  <GrailLayoutCenterMain class="site-main" id="main">
    <SearchGate {children} />
  </GrailLayoutCenterMain>

  <GrailLayoutBottomFooter class="site-footer">
    <p>
      <strong>{t.siteName}</strong> — a practical handbook of best practices for health economics,
      worldwide in scope.
    </p>
    <p>
      {t.source}: <a href={SOURCE_REPO} rel="noopener">github.com/health-economics-guide</a>. Built
      with the <a href="https://github.com/LilyDesignSystem" rel="noopener">Lily Design System™</a>.
    </p>
    <p>
      {t.ledBy}
      <a href="https://linkedin.com/in/joelparkerhenderson" rel="noopener"
        >Joel Parker Henderson</a
      >.
    </p>
  </GrailLayoutBottomFooter>
</GrailLayout>
