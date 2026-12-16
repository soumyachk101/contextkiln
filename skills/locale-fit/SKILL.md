---
name: locale-fit
description: Check one existing UI through text expansion, locale-formatted values, and supported right-to-left layouts. Use for clipping, number or date ambiguity and directional mismatches, not translation or a general visual redesign.
---

# Test meaning after the string changes

Start with one task, not an entire locale. Identify what must remain readable and which values must still mean the same thing. Use supported locales or clearly labeled synthetic fixtures; don't infer coverage for a locale you did not run.

1. Pick the real labels and some hard values: a long account name, a decimal, a nonbreaking space, a time near midnight, or mixed-direction text such as an ID next to a translated status. Don't “repair” a string because it looks unusual in English.
2. Run the same task at a narrow and normal width. Check wrapping, truncation, the full accessible name, and whether the action stays reachable. A screenshot proves visible layout, not how a screen reader announces prose. Record the browser, viewport and locale.
3. For RTL, separate layout direction from directional icons that express meaning. Read back mixed text and test selection where ordering matters. Do not assume numbers, signs or a file path should be reversed.
4. Compare what is displayed with what is stored or submitted. For input round-trips, confirm the same intended value under the expected locale. For dates, pin the time zone and check a boundary rather than trusting a clock-dependent screenshot.

## Output

Give **case | locale and setup | expected meaning | observed | impact**. Label visual-only findings and unrun cases. Keep proposed fixes scoped to the proven problem; do not translate or rewrite approved strings without being asked.

## Example

The amount field renders “1,20” in a decimal-comma locale. Save and reopen the record. Confirm the amount is still one euro and twenty cents, not one hundred twenty. A correctly formatted screenshot before Save isn't enough.
