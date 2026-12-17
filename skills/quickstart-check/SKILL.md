---
name: quickstart-check
description: Test a README or getting-started guide from a clean project through the first useful result. Use for installation docs, stale commands and onboarding failures, not general copyediting or publishing.
---

# Read the quickstart like a first-time user

Define the first useful outcome before running anything. A successful install is not proof that the example works.

## Cold read

1. Pin the guide revision, platform, shell, runtime and target version. Write down what a newcomer is told to have and where they should start. Pick one advertised route. Keep source checkout, registry package and unreleased build checks separate. Review commands before execution.
2. Check each command for side effects. Use an authorized disposable directory and isolated configuration. Do not expose personal tokens, reuse account sessions, install globally, publish or modify a real service. If the route requires any of those, stop at that boundary and describe the check still needed.
3. Follow the documented order without adding invisible fixes. At each step record the working directory, selected prompts, output and files created. Verify which executable and version actually ran. A global command on the search path can hide a missing install step. Distinguish a clean project from a cold download cache.
4. Test one small, reversible example. Check the actual result, not just the exit status. If you propose a correction, replay the corrected route from a fresh directory. Keep original and corrected outcomes separate. Only change the guide when asked.

## Handoff

Report **step | instruction | observed | minimal correction**. Include the tested setup, first useful result and untested routes. Without execution, label this a **static review**, give a safe verification recipe and identify the first assumption a reader would need to supply.

## Example

Use quickstart-check. Follow this README in a clean project. Find the first missing step and retry with the smallest correction. Verify the example and leave the docs unchanged.

Suppose the guide clones a repository and immediately starts the sample. If the launch fails from the parent directory, start again from an empty directory. Add only the missing `cd` after cloning. Confirm that the actual sample appears and its configuration came from the fresh checkout.
