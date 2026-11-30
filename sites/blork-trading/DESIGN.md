# Design

Precedence: the round-3 brief, then this file, then the installed skills. Do not use taste-skill.

The reference is Mecha Capital (mecha-xyz.webflow.io). Borrow its rhythm: a large regular-weight headline, a plain grotesque for text and controls, long quiet sections, a few figures, and one motion. Do not borrow its brand, its robotics copy, its all-caps tags, or its case-study chrome.

This file is the shared system. Three homepage directions are on review at `/directions/`. They use this type, spacing, and motion. They differ in ground and in whether the first screen is a photograph. Palette locks when a direction is picked.

## Palette

Shared ink and type colors. Ground is the open choice.

| Token | Hex | Use |
| --- | --- | --- |
| Ink | `#14181c` | Text on a light ground |
| Paper | `#f4f5f6` | Light ground. Cool gray, not cream |
| Line | `#d5d8db` | Hairline rules |
| Steel | `#1f5c6b` | The one action, on a light ground |
| Steel ink | `#f7fbfb` | Label on the steel button |
| Night | `#122028` | Dark ground for the night direction only |
| Foam | `#e7eef1` | Text on night |
| Water | `#9fd0de` | The one action, on night |

Do not use a purple gradient, a terracotta or clay accent, or a cream field. Do not use pure black (`#000`, `#0b0b0b`) as a stand-in for the night ground. Do not use acid green.

Pending the pick:

- Harbor photograph: night scrim over the tanker, then paper for the books.
- Desk sheet: paper only.
- Night terminal: night for the hero and the steps, paper for the books.

## Type

Two families.

- Display: Newsreader, optical size, weight 400. Headlines only.
- Text: Public Sans, weights 400 and 500. Sentences, books, the button, facts.

Six sizes. One family of sizes, not a new size per component.

| Role | Size | Line height |
| --- | --- | --- |
| Display | 4.5rem, 2.5rem under 700px | 0.96 |
| Title | 2rem | 1.15 |
| Lead | 1.25rem | 1.45 |
| Body | 1rem | 1.5 |
| Small | 0.875rem | 1.45 |
| Meta | 0.75rem | 1.4 |

Display tracking is −0.03em. Nothing else is tracked out. No all-caps labels. No italic or color on a single word inside a headline. Line length under 68 characters for lead and body.

## Spacing

A single scale, in pixels: 4, 8, 16, 24, 40, 64, 96.

Section padding is 64, and 40 on a phone. The hero is at least one screen on the harbor direction and about 96 plus the type block on the others. Gaps inside a section are 24 or 40. Do not invent a one-off margin.

Alignment is left. Do not center the headline.

## Layout

The homepage is three beats:

1. Hero. The sentence, the one action, four facts.
2. Four books. Name, what it is, one figure.
3. Three steps. Credit, nomination, invoice. They are a sequence, so order is shown by position, not by 01 / 02 / 03 markers.

The button says “Request a quote” and does not grow an arrow. Cards, if any, are not the structure. A ruled list is a list. A photograph is a photograph, with a real alt.

## Motion

One gesture when the page loads. Nothing else enters.

| Moment | Duration | Ease |
| --- | --- | --- |
| Button color | 0.18s | power1.out |
| The one load gesture | 0.9s to 1.4s | power2.out |
| Scroll fades | none |  |

Harbor: the tanker eases from scale 1.08 to 1. Desk sheet: one hairline draws under the headline. Night terminal: one waterline draws. Text does not fade or rise. `prefers-reduced-motion: reduce` skips the load gesture. GSAP runs the gesture, with `gsap.matchMedia()`, and does not animate layout properties.

## Writing

Sentence case. Plain verbs. The action keeps its name: Request a quote. Facts stay specific (14.8 million barrels, 92 Bcf, 2,910 units, Wilmington since 2020). Do not add eyebrows, middle-dot meta strings, or emoji.
