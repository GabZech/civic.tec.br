---
name: writing-docs
description: >-
  Voice and structure for human-facing living docs under docs/ (vision, roadmap, decisions and similar).
  Use when writing or editing those files.
---

# Writing docs

Style for reports and living docs under `docs/` meant for humans. Code and tests are the behaviour; living docs are the current agreed picture of it, kept true by the change that makes one wrong. Purpose and consequence before mechanics; stay precise. Prefer scannable structure when the reader must compare many similar units.

## Voice

- Short prose for purpose, consequence, and narrative framing; one idea per paragraph or bullet; concrete nouns over jargon stacks
- Presenting order follows the real system or journey flow. Introduce a specialist term once in plain language, then use the precise name
- Assume systems thinking; do not assume specialist vocabulary; do not dumb down. Never invent behaviour or blur real constraints
- Prefer **bold** for list labels and for the short topic sentence that states each paragraph's idea
- Where the doc's job is technical accuracy (journeys, architecture, constraints, operations, interfaces): prefer clarity over narrative warmth, a short framing sentence then numbered steps or labeled lists, no padding entities or rules into story paragraphs

## Lists

- Numbered = order or procedure; labeled bullets = recurring fields across siblings (same labels, same order, every time)
- Nest concrete deliverables (paths, outputs) under the inventory field; keep the goal as one sentence
- One idea per bullet: the label names the field, the text carries the content. Do not turn a single idea into a list just to look structured
- Tables are fine when columns help compare peers

## Visual

- A small fixed emoji vocabulary as field or section labels only, same meaning → same icon every time: 🎯 Goal, 🔭 Vision, 📄 Summary, ❗ Decisions, ⚠️ Open / Caution, 📌 Post-MVP Notes, ✅/❌ progress and non-goals
- Distinct icons on adjacent sibling headings so labels do not look identical; emoji on subheadings, never the document `#` title; never one per bullet or sentence; narrative prose stays emoji-free unless a milestone or caution needs a signal

## Specific docs

Read the matching file before writing or editing:

- Roadmap (`docs/roadmap.md`): [roadmap.md](roadmap.md)
- Decisions (`docs/decisions/`): [decisions.md](decisions.md)

## Avoid

- Marketing fluff, academic filler, suspense that hints then withholds
- One-off or random emoji outside the stable vocabulary; decoration that replaces precise words
- Bullets where a paragraph would teach better; paragraphs where a catalog would scan better
- Claiming something works when it does not
- Em dashes (`—` / `--`); prefer colon `:`
- Naming third-party consumer apps as inspiration or parity targets (legal risk if read as copying); describe the status-quo tool generically. Named products the client integrates with (e.g. Obsidian as an export target) are fine when factual
- Saving client prompts or verbatim chat dumps into living docs
