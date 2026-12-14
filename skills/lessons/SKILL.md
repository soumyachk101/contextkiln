---
name: lessons
description: Distill a user correction or a verified recurring mistake into a narrowly scoped, testable rule for future coding tasks. Use for a retrospective or a proposed project note, not automatic memory updates.
---

# Draft a lesson

Propose a rule in the conversation only. Do not save notes, edit instruction files, change settings, or persist the exchange. A proposed rule grants no permission to act.

## Method

1. Identify what went wrong, the evidence, and the correction that would have prevented it. Separate a user's stated preference from a claim about how software behaves.
2. Decide whether it should recur. Keep one-off directions local. If the cause is speculative, suggest a diagnostic check rather than recording the theory as fact. If no correction is evident, ask for the specific mismatch.
3. Pick the smallest useful scope: a task type, component, or repository. Compare with applicable guidance already in context. Skip duplicates and surface conflicts instead of silently overriding another rule.
4. Write a trigger, a concrete action, and a way to verify it. Omit secrets, personal details, and raw chat history. Prefer a regression test proposal when the invariant belongs in code.

## Output and verification

Return a short **Proposed lesson** with its **Scope**, **Rule**, **Check**, and **Exception**. Replay the original failure and a nearby case where the rule should not apply. Narrow the rule if it misses the failure or blocks the valid case.

If the instruction is temporary or already covered, say why no durable change is warranted. Do not claim anything was saved.

## Example

Correction: “Zero views is real data. Only skip the field when we don't know the count.”

- **Scope:** Video sitemap serialization.
- **Rule:** Omit the view count only when it is absent, not when it is zero.
- **Check:** Propose a test that serializes a zero and an absent count. Expect a tag containing `0` for the first and no tag for the second.
- **Exception:** This says nothing about whether a zero duration is valid.
