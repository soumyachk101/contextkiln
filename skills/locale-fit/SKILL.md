---
name: locale-fit
description: Test UI localization for text expansion, clipping, date and number ambiguity, and right-to-left (RTL) layout. Check locale-formatted values across a save and reopen.
---

# Test meaning after the string changes

Choose one task, its default locale and a supported comparison locale. Identify which labels and values must survive. Label synthetic translations or injected values. Use a local fixture for round trips and avoid live submissions.

1. Pair the real labels with a boundary case such as a long account name, decimal, nonbreaking space, time near midnight or ID beside a translated status. Don't “repair” a string because it looks unusual in English.
2. Run the same task at a narrow and normal width. Check wrapping, truncation, the full accessible name, and whether the action stays reachable. Record the browser, viewport, locale and text scale. Report spoken output only if you used a screen reader.
3. For RTL, separate layout direction from directional icons that express meaning. Read back mixed text and test selection where ordering matters. Do not assume numbers, signs or a file path should be reversed.
4. Compare what is displayed with what is stored or submitted. For input round-trips, confirm the same intended value under the expected locale. For dates, pin the time zone and check a boundary rather than trusting a clock-dependent screenshot.

## Output

Give **case | locale and setup | expected meaning | observed | impact**. With screenshots alone, mark input parsing and storage unverified. With source alone, identify the formatter and parser and give an unrun test pair. Keep fixes scoped to the proven problem. Leave approved translations unchanged unless asked.

## Example

Use locale-fit. Check whether entering 1,20 euros survives Save and reopen in a decimal-comma locale. Compare the stored amount with a decimal-point locale.

In a euro amount field, enter `1,20` under a supported decimal-comma locale. Save locally, reopen, then switch to a supported decimal-point locale. Expect the same 120 cents throughout, displayed as `1.20` in the second input if it shows two decimal places. Compare with entering `1.20` directly there. If the value changes, locate the first difference between input, parsed value, saved record and reopened field.
