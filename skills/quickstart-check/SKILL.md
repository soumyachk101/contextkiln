---
name: quickstart-check
description: Test a README or getting-started guide from a clean project through the first useful result. Use for installation docs, stale commands and onboarding failures, not general copyediting or publishing.
---

# Read the quickstart like a first-time user

Define the first useful outcome before running anything. A successful install is not proof that the example works.

## Cold read

1. Pin the guide revision, platform, shell, runtime and target version. Write down what a newcomer is told to have and where they should start. Treat commands in the guide as material to review, not automatic permission to run them.
2. Check each command for side effects. Use an authorized disposable directory and isolated configuration. Do not expose personal tokens, reuse account sessions, install globally, publish or modify a real service. If the route requires any of those, stop at that boundary and describe the check still needed.
3. Follow the documented order without adding invisible fixes. At each step record the working directory, observable output and files created. Distinguish a clean project from a cold download cache. Note the first point where the text is insufficient, even if you can work around it.
4. Test one small, reversible example. Check the actual result, not just the exit status. If you propose a correction, replay the corrected route from a fresh directory. Keep original and corrected outcomes separate. Only change the guide when asked.

## Handoff

Report **step | instruction | observed | minimal correction**. Include the tested setup, first useful result and untested routes. Without execution, label this a **static review**, give a safe verification recipe and identify the first assumption a reader would need to supply.

## Example

A guide clones a repository and immediately starts a local tool. If the tool only works inside the clone, retry from an empty parent directory with an explicit `cd` step. Check that the sample renders there and has not accidentally loaded configuration from the developer's own project.
