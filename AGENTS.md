# civic.tec.br

An open map of civic tech projects in Brazil. Start with `docs/roadmap.md`.

## Chat conduct

- A question ("can / could you X?") is not a request: just answer it, don't act on it.
- End with a summary of what was done, then a `---` rule, a short bold label in capitals and what comes next.
- When a task is finished and merged, recommend clearing the context, or compacting it if it has grown but continuity still matters.
- Always ask clarifying questions before doing any work, if necessary.


## Language

Everything people read is in Brazilian Portuguese, including headings: the website, `README.md`, `docs/`, commit messages, and PR titles and descriptions. The project serves a Brazilian audience.

These stay in English:

- Agent instructions: `AGENTS.md`, `CLAUDE.md` and skills
- Code, including identifiers and comments
- File and branch names, because the skills refer to them
- PR title types, such as `feat` and `fix`, because they are a convention

## Session types

After the user's first prompt, classify the session as one of the types below, tell the user which one you picked, and follow its instructions before doing anything else.

### Development

Anything that changes the live app: new features, changes to existing ones, and fixes.

### Maintenance

Changes that don't touch the live app: docs, skills, CI, the harness, the dev container.

### Information

Answering questions about the repo. Don't change any files unless explicitly asked to; in that case, follow the Maintenance instructions.

## Git workflow

For Development and Maintenance sessions.

- Before branching, run `git fetch` and read `PROGRESS.md` on every unmerged branch, local and remote, with `git show <branch>:PROGRESS.md`. Not every branch has one. Tell the user about any overlap, and resume a branch instead of starting a second one for the same change.
- If another session is using this checkout, work in a separate git worktree: switching branches would change the files under it.
- Pull `main`, then branch: `dev/<name>` for Development, `maint/<name>` for Maintenance, where `<name>` is short, lowercase and hyphenated (e.g. `dev/highlight-export`).
- Commit as you go. Load `git` before committing, `writing-docs` before editing `docs/`, and `write-skills` before editing a skill.
- **Development:** `develop` says when to open the PR.
- **Maintenance:** suggest a PR once the user has signed off the change, and open it on a yes, following `git`. 

