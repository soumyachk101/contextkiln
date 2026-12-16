---
name: claim-ledger
description: Verify the factual claims behind a technical recommendation when sources disagree, versions differ, or a benchmark may be stale. Use for evidence-backed decisions, not open-ended topic summaries.
---

# Claim ledger

Start with the decision and write the smallest set of statements that could change it. Split a broad assertion like “supported and faster” into separate claims about version support, workload, and measured speed.

1. For each claim, find the closest primary source or direct observation. Write down what it actually covers: version, environment, date, and population or workload if relevant. For a percentage, preserve the denominator and baseline.
2. Record evidence in a table: claim | source or test receipt | scope | verified, inferred, or unresolved. A secondary source can point to evidence but is not a second independent confirmation of the same result.
3. When two sources conflict, look for a difference in version, region, rollout, or measurement. Run one narrow check if it can resolve a decisive difference within the user's scope. If using independent research passes, check each conclusion against its evidence before combining them.
4. Recommend only what the ledger supports. Attach citations to the individual claims and say what evidence would reverse the decision. Keep unresolved items out of the headline.

## Example

A release note can prove a feature exists behind a flag, while the compatibility table answers whether a supported browser enables it by default. Don't combine these into “ships everywhere.”
