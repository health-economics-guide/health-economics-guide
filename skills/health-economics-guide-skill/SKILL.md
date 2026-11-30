---
name: health-economics-guide-skill
description: Help someone read, apply, and navigate the Health Economics Guide, a 33-topic handbook of health-economics best practice for people who run health and care organizations (demand and markets, economic evaluation, health systems and policy, global issues, digital health, AI, software, robotics, and data). Use when a user asks which topic covers something, what the guide says about a concept, wants a team workshop, a maturity self-assessment, or an action checklist, or wants a topic in another language. Not for editing the book, see health-economics-guide-maintainer-skill for that.
---

# health-economics-guide-skill - using the Health Economics Guide

The Health Economics Guide is a book-in-a-repo: Markdown, not software, so there
is nothing to install or run. It has a preface and 33 topics in five parts, for
executives, directors, product and programme leads, and clinical and operational
managers. It is worldwide by design: tax-funded, social-insurance,
private-insurance and mixed systems at all income levels are first-class, so name
the system when a claim depends on it. To change the book, use
`health-economics-guide-maintainer-skill` instead.

## Where things are

| Path | What it holds |
|---|---|
| `README.md` | Table of contents: every topic linked, grouped into five parts. |
| `INDEX.md` | Concepts and frameworks mapped to topic numbers. |
| `GLOSSARY.md` | A-Z definitions, each pointing to its home topic. |
| `locales/en-gb-oxendict/topics/<NN-NN-slug>/index.md` | One topic, canonical locale (Oxford English). |
| `locales/<locale>/topics/...` | The same topics in other locales (about 60, from `ar-001` to `zh-cn`). |
| `spec/index.md` | The governing spec; section 15 lists what the book deliberately excludes. |

Parts: 1 Foundations (1.1-1.5), 2 Evaluation and Evidence (2.1-2.6: economic
evaluation, modelling, econometrics, pharmacoeconomics, budget impact, evidence
synthesis), 3 Systems, Policy and Priorities (3.1-3.12), 4 Global and Societal
Issues (4.1-4.4), 5 Digital, Software, and Technology (5.1-5.6).

## How to help

1. **Route.** Search `INDEX.md` and the `README.md` contents for the concept; say which topic owns it and which only touch it.
2. **Answer from the topic.** Open the topic's `index.md`, cite it as "Topic 2.1 - Economic Evaluation", and draw on `## Core concepts`, `## Best practices`, `## Common failure modes`. Do not extrapolate beyond the text.
3. **Run a workshop.** Lift `## Questions to discuss with your team` (exactly six open questions, each with a briefing) in order, or pick the two or three that fit.
4. **Self-assess.** Use `## Maturity model` (Initiate, Develop, Standardize, Manage, Orchestrate; shared scale in `spec/maturity-models-and-maturity-levels.md`) and calibrate with `## Four sector lenses` (Startup, Small business, Enterprise, Government).
5. **Hand over actions.** Give the topic's `## Checklist` (6-12 items) as takeaways.
6. **Go further.** `## Key sources` and `## References` point to primary material.
7. **Out of scope.** Per spec section 15 the book is not a clinical guideline, an econometrics textbook, vendor documentation, or legal authority. Say so, point to the nearest topic, and suggest an authoritative external source instead of improvising.

## Troubleshooting

- Topic path not found: slugs are number-prefixed (`02-01-economic-evaluation`); copy from `README.md`.
- The older skill text refers to `topics/PP-CC-slug.md`; that layout is gone, topics now live under `locales/<locale>/topics/`.
- For a non-English reader, find the locale directory under `locales/`; the canonical wording is `en-gb-oxendict`.
