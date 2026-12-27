# deep-plan

Think a big change through while changing direction is still cheap.
Also come back here if building contradicts the plan, instead of improvising.

## Plan

Propose the structure; the user should only have to confirm or adjust it.

1. **Slices:** split the change into pieces that each work end to end and can be tried alone, in build order.
2. **Each slice:** what it does, what it depends on, what could go wrong and how it will be verified.
3. **Failures first:** bad, missing or duplicate input, slow or unreachable systems, operations that stop halfway or run twice.
4. **Way back:** a fallback for anything hard to undo.

Keep it to a few sentences per slice. Leave out work nobody asked for, and do not redesign the architecture unless the change cannot work without it.

## Then

Present the plan as the Shape message. Once confirmed, record the slices in `PROGRESS.md`, not in a separate plan, requirements or task file.
Take each slice through Preview, Build and Try. Ship them together, or separately when one stands on its own.
