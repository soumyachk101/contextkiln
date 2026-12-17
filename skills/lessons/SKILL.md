---
name: lessons
description: Distill a user correction or verified recurring mistake into a proposed project rule with a regression check and an exception. Use for coding retrospectives in chat.
---

# Draft a lesson

Propose a rule in the conversation only. Do not save notes, edit instruction files, change settings, or persist the exchange. A proposed rule grants no permission to act.

## Method

1. Identify what went wrong, the evidence, and the correction that would have prevented it. Separate a user's stated preference from a claim about how software behaves.
2. Identify the next task where the correction applies. Keep one-off directions local. If the cause is speculative, suggest a diagnostic check rather than recording the theory as fact. If no correction is evident, ask for the specific mismatch.
3. Limit the rule to the relevant task, component or repository. Compare it with available guidance. Skip duplicates and flag conflicts. If guidance is unavailable, mark that comparison unverified.
4. Write a trigger, a concrete action, and a way to verify it. Omit secrets, personal details, and raw chat history. Prefer a regression test proposal when the invariant belongs in code.

## Output and verification

Return a short **Proposed lesson** with its **Scope**, **Rule**, **Check**, and **Exception**. Walk through the original failure and a nearby valid case. Label unrun tests as proposals. Narrow the rule if it misses the failure or blocks the valid case.

If the instruction is temporary or already covered, say why no durable change is warranted. Do not claim anything was saved.

## Example

Use lessons. The video sitemap dropped a zero view count. Zero is valid. Only absent counts should be omitted. Propose a rule and a test here in chat.

**Proposed lesson**

- **Scope.** Video sitemap serialization.
- **Rule.** Include every supplied view count, including zero. Omit the field when the count is missing.
- **Check.** Propose a regression test with three inputs. The emitted values for zero and seven must be `0` and `7`. An absent count should produce no tag.
- **Exception.** The rule does not establish whether a zero duration is valid.
