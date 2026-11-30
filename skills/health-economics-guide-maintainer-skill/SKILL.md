---
name: health-economics-guide-maintainer-skill
description: Maintain the Health Economics Guide repository itself, a spec-driven Markdown book (33 topics plus preface across about 60 locale directories) with a SvelteKit site folder. Use when writing, reviewing, localizing, renumbering, or restructuring topics, updating GLOSSARY, INDEX, or README, running bin/test, regenerating sitemaps, or syncing the site. Trigger on "write topic", "review topic", "renumber", "spec/index.md", "AGENTS.md". For merely reading or applying the book, see health-economics-guide-skill.
---

# health-economics-guide-maintainer-skill

`spec/index.md` is the source of truth. Read it and `AGENTS.md` before editing;
where any file disagrees with the spec, fix the file or change the spec on purpose
and update everything in the same commit.

## Layout

| Path | Role |
|---|---|
| `spec/index.md` | Manifest (s4), template (s3), citation rules (s6), consistency (s7), definition of done (s8), gates (s10), renumbering (s11), non-goals (s15). |
| `spec/oxford-spelling.md`, `spec/maturity-models-and-maturity-levels.md` | Spelling contract and the shared maturity scale. |
| `spec/{search,licenses,contents-for-global-sharing-with-svelte,locales-for-global-sharing-with-svelte,github-discussions-for-organization-repository}` | Cross-cutting specs for site and sharing. |
| `AGENTS.md`, `AGENTS/` | Operating rules and four role cards (researcher, topic-author, reviewer, reference-editor). There is no CLAUDE.md. |
| `STYLE_GUIDE.md`, `GLOSSARY.md`, `INDEX.md`, `README.md` | Style contract and reference matter; README holds the table of contents. |
| `plan.md`, `tasks.md`, `_sources/research-notes.md` | Build plan, live checklist, research grounding. |
| `locales/<locale>/topics/<NN-NN-slug>/{index.md, README.md -> index.md, .locale-peer-id}` | Content; canonical locale `en-gb-oxendict`. |
| `bin/test` | Structure check. |
| `tools/gen_sitemap.py`, `sitemap.xml`, `sitemaps/` | Sitemap index and per-locale hreflang sitemaps; generated, never hand-edit. |
| `health-economics-guide.github.io/` | SvelteKit site folder (own repo, deployed separately). |

## Commands

```sh
sh bin/test                       # every required locale dir exists; each locale subdir has .locale-peer-id,
                                  # non-empty index.md and a README.md symlink; prints "Error: ..." lines on failure
python3 tools/gen_sitemap.py      # regenerate sitemap.xml and sitemaps/<code>.xml ($SITEMAP_OUT overrides output dir)
cd health-economics-guide.github.io
pnpm install
pnpm run sync                     # copy book content into the site (scripts/sync-content.sh); commit the result
pnpm run check                    # svelte-check
pnpm run build                    # vite build + search index + locale sitemaps
```

`.github/workflows/trigger-site-deploy.yml` fires on pushes to main touching
`health-economics-guide.github.io/**`: it pushes an empty commit to the site
repo (deploy key secret `PAGES_DEPLOY_KEY`), whose own workflow deploys. Book
content only reaches the live site after someone runs `pnpm run sync` and commits.
There is no `bin/check` or `build-llms` here, so the spec section 10 gates
(structural, link, source, consistency) are applied by review, not automation.

## Hard rules

1. Never invent sources, URLs, statistics, or quotations; verify every Wikipedia link (5-12 per topic, each also in `## References`).
2. 13-section template exactly (spec s3): exactly six discussion questions with briefings, four sector lenses in order Startup, Small business, Enterprise, Government, a five-column maturity table, 6-12 checklist items, 8-12 numbered best practices with bold lead-ins.
3. One writer per file; fan out only across distinct topics.
4. Adding or renaming terms or topics updates `README.md`, `GLOSSARY.md`, `INDEX.md` together; cross-references carry number and title.
5. Oxford spelling; acronyms expanded on first use per topic; about 3,000-3,500 words per topic.
6. `.locale-peer-id` is copied verbatim into translations and never edited or shared by two topics.
7. Every contested concept has one home topic (spec s4 scope notes); cross-reference, do not re-teach.

## Workflows

- **New topic:** scope, research notes, draft, self-check against s8, register terms, tick `tasks.md`, review against s10.
- **Renumber or split/merge:** spec s11; commit first, one lookup table, two-phase rename, rebuild README/manifest/GLOSSARY/INDEX, finish before new prose.
- **New locale:** add it to the list in `bin/test`, scaffold topic dirs with copied peer ids and `README.md` symlinks, then sync the site and regenerate sitemaps.

## Known drift to fix when touching these files

- `AGENTS.md` still says "exactly three discussion questions", lens order "Startup, Enterprise, Government" (spec says six questions, four lenses incl. Small business), and "not yet a git repository". Trust `spec/index.md`; the repo is in git.
- Spec s9 step 3 also still says "exactly three" questions and "three sector lenses"; s3 item 6, s8 and s10 say six and four.
- The checkout may sit on a non-main branch from another session; check `git branch` before committing.
