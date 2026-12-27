---
name: write-skills
description: >-
  Author or edit project Agent Skills under .claude/skills/ with minimal, non-redundant copy.
  Use when creating, updating, or refactoring SKILL.md files or their reference files.
---

# Write skills

- **Minimal:** assume a competent agent. Write only what changes its behaviour.
- **Say it once:** one rule, one place, across all skills.
- **Direct:** state the desired behaviour, without examples or sample dialogues.
- **Split:** keep in `SKILL.md` what applies every time; move the rest to sibling files, linked one level deep with when to read each.
- **Frontmatter:** `name` is lowercase-hyphenated and matches the folder; `description` says what and when, in third person, with trigger terms, under 1024 characters.
- **Wrapping:** break lines only at sentence ends or after `;`.
