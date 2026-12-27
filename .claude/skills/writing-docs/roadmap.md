# roadmap

Orient the reader; do not duplicate vision or a full feature inventory. Exactly two `##` sections, subheadings under each as needed.

- **Where we are:** the accepted, already-built picture, concise enough to be its own summary; opens with one sentence on how feature work runs now.
	- `### 🔭 Vision`: a short paragraph on what is settled, then a bulleted list of the living docs, each with a one-line explanation of what it holds.
	- `### ✅ Live features`: one bullet per shipped epic, named and explained in plain language a reader outside the project would follow, not the epic's internal task names.
- **What's next:** remaining work.
	- `### 🎯 Upcoming features`: grouped by epic from `docs/vision/epics.md`, epics-need-epics order, one `####` per group, then `[x]`/`[ ]` lines, one per turn of the change loop, named the way the reader would. Tick a line as part of shipping the change that earned it; once every line in a group is ticked, move that group into "Where we are" as a `Live features` bullet, rewritten in plain language, and delete it here. An unticked line may carry `(in flight)` or `(blocked: <reason>)`; both clear at Ship, and at most one line is `(in flight)` at a time.
	- `### 📌 Deferred to later`: deferred capabilities and choices explicitly put off, each with a real trigger to revisit; not a parking lot, remove once acted on.
