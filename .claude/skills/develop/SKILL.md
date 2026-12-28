---
name: develop
description: >-
  Runs the change loop for product work: frame, shape, preview, build, try, ship.
  Use for any change to the product: a feature, fix, visual tweak or chore.
  Also use when asked to plan a change properly or think it through before building.
---

# Develop

Take one change at a time from request to live, signed off by the user before it merges.
Epics group work in the roadmap; they do not limit what can be changed.

## Before starting

Read `docs/technical/development.md` and `docs/technical/architecture.md`: they hold the commands, the database rules and how pages reach visitors.
If tests or CI already fail on `main`, report it. Do not fix or work around it silently.

## The loop

### 1. Frame

Restate the change in a sentence or two and name its kinds from the table below. Every kind it carries applies.
It is **big** if it touches more than a few files, adds a page or route, or changes the data model, a dependency or an external system. Plan big changes, and any the user asks to plan, with [deep-plan.md](deep-plan.md).

### 2. Shape

Before any code, say in one message what will change, what could break, how it will be verified and what stays untouched.
For a big change, wait for confirmation.
Then create the branch and commit `PROGRESS.md` as its first commit, so other sessions can see the work.

### 3. Preview

Get the look of any visible change approved before writing product code, following [preview.md](preview.md).
Skip this only when building the change costs less than mocking it up.

### 4. Build

- Write a failing test first for any change in behaviour.
- While building, run only new or changed tests. Run the full suite once before showing the change, and again only if the code changes afterwards.
- Compare the diff with what was agreed in Shape, and close the gaps before showing it.

### 5. Try

Have the user try the change on its preview deployment, or on the local app if the session runs on their computer, never on the live app.
Every time you ask them to test, put in that message a link that opens the version to test directly, so they never have to look for it.
The preview link appears on the PR, so open it as a draft first.
In one message, give a short walkthrough: how to open it, what to try and which failure case to check. Then ask whether it is good or what is missing. Test output does not replace the walkthrough.

If two rounds of fixes do not land, the approach is wrong: go back to Shape.
If the user drops the change, delete the branch once they confirm.

### 6. Ship

After sign-off, on the same branch:

1. Update the docs this change made wrong, tick its line in `docs/roadmap.md`, and add a file to `docs/decisions/` if a choice is expensive to undo. If nothing needs updating, say so.
2. Delete `PROGRESS.md` and the contents of `preview/`.
3. Finish the PR title and description, and mark it ready. Merge only when the user explicitly says to, except to [bring the live app back](#if-the-live-app-breaks).
4. Confirm that the smoke test, which runs by itself after each deploy, passed.

### If the live app breaks

Bring it back yourself, whether the smoke test failed after your merge or the user reported it. The user should never have to do it on Vercel.

- **Broken by a change:** open a PR that only reverts it and merge it once `test` passes, without asking. This is the one merge that needs no approval, because every minute of waiting keeps the site down. Leave applied migrations in place: a revert does not undo them.
- **Any other cause:** a revert will not help. Find the cause, fix it through the loop, and say plainly what only the user can reach, such as the Vercel and Neon dashboards.

Confirm that the smoke test passes, tell the user what happened, and only then work on the real fix.

## PROGRESS.md

Lives at the repo root, only on the change's branch, and never reaches `main`.
Keep it current enough for a new session to continue without this conversation:

- The change, its kinds and what was agreed in Shape, including what stays untouched
- For a big change, each slice as not started, in progress or done
- Feedback so far and the next step

The repository is public: keep out personal data and projects that are not approved yet.
Commit it whenever the state changes, and before pausing. Push it when sessions run on different machines.

## Kinds of change

| Kind | Before code | Proof |
| --- | --- | --- |
| Visual | Approved preview | The user's eye; no test |
| Behaviour | A failing test for the new behaviour | That test passes |
| Bug | A test that fails for the reported reason | That test passes, and stays |
| Data | A backup and a way back | The migration works on a copy of real data |
| External system | A probe of the real system | Tests on a captured response, and one real run |
| Chore or copy | Nothing | Checks pass |

For behaviour, bug, data and external system changes, follow [change-kinds.md](change-kinds.md).

## Limits

- Never skip, disable or weaken a test to make it pass.
- Do not restyle or widen a change beyond what was asked.

## Done when

- The change does what was agreed in Shape, and the proof for each kind has passed.
- The user has tried it and approved it.
- The docs are accurate, and `PROGRESS.md` is gone from the branch.
- It is merged, and the live app passes its smoke test.
