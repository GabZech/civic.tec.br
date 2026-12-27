# preview

Show what a change will look like before product code exists.

- **Where:** `preview/` at the repo root. It is gitignored and throwaway. Never edit product templates or styles to make a preview.
- **Start from the real thing:** save the current page as rendered, with its real stylesheet, and change a copy. For a new screen, start from the closest existing one.
- **Content:** realistic, including the long and empty cases the screen must handle.
- **Capture:** a screenshot at the main device size, plus others only if the change affects them. Check it for overlaps, cut-off text, missing controls and departures from `docs/technical/ui-guidelines.md`, and fix them before sharing. If you cannot capture it, say so.
- **Show:** before and after together, asking whether it looks right or what is missing. Iterate on the preview, not the product.
- **Interaction:** when flow or timing is what needs judging, serve the folder and let the user click through it.
