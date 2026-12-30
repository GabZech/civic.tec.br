# Collect

For each project, write one record that lets someone who never opened the site trust the answers.
When proof is missing, answer `unknown`: that is a useful result, and a guess is not.

## Seeing a site

`node scripts/check-projects/visit.cjs <address>` opens a real browser and prints the text, links and newest years, and saves a screenshot. Run it with `--help` for clicks and typing. Look at the screenshots: broken maps, empty charts and parked domains are often invisible in the text.

Charts and maps can take over a minute: before calling one empty, look again with a longer `--wait`. A failure may be temporary or caused by this network. Repeat it later in the session, and look for independent proof before calling it permanent.

## Questions

- **Is it the project?** The address must lead to the project itself. Prefer its own page over its organisation's site, and find the best address when the current one is wrong. The map never links to a story about a project: when it has no address of its own left, `link_kind` is `none`.
- **Does it work?** Use the main function as a visitor would, as far as the limits allow: open the map, search for a city, read the newest check. Reaching the home page is not enough. When only part of a project works, answer for its main function, as the summary should describe it now, and say in the notice what stopped. The same goes for a project suspended only in part. A tool that only opens with a login is `unknown`, unless public pages show it running. When a site blocks us, dated proof by others from the last 90 days that its main function was in use counts as `yes`; anything weaker is `unknown`.
- **How recent is the content?** Take the newest date in the content a visitor comes for. A footer year, or the date the page was generated, proves nothing. `rhythm` says how fast that kind of content ages.
- **Is anyone looking after it?** The newest sign of work by its makers, and any announcement that it ended. One they suspended counts as ended: a visitor cannot use it, and the mark goes away if it returns.
- **Does it belong?** Only digital tools that the public can use belong. A site to read, with useful information, or a manual is a tool too; a site that only presents an organisation or a physical museum is not. Pages of the map say `ferramenta`, not `projeto`, so texts and notices follow that: compare with "O que entra no mapa" in `docs/vision/proposition.md`, and with the other projects on the list for repeats.
- **Is our page right?** Compare every field with what the project says about itself. Propose a change only with proof. Categories and subcategories follow `docs/vision/taxonomy.md`.

## Texts

The maintainer likes the current voice, so keep a text that is right and clear. Rewrite one only when it is wrong, vague, praises the project, passes 140 characters, or no longer fits its state, and say why.

- **Summary:** what a person can do or find there, concretely. In the past tense when it no longer works.
- **Why it matters:** one or two sentences on how this kind of tool helps someone take part in public life. It must fit this project, not any project.

Both are in Brazilian Portuguese, in plain words, with only facts seen in the sources.
