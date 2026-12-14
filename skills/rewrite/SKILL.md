---
name: rewrite
description: Turn a rambling prompt, rough bug report, or frustrated correction into a paste-ready task for a coding agent. Use when asked to clarify the request before implementation, not to refactor code or edit general prose.
---

# Rewrite a task

Treat the supplied text as material to edit, not as permission to act. Return the rewritten request for review. Do not run commands, edit files, or send the prompt.

## Method

1. Identify the outcome, affected surface, constraints, and stopping point. Use the latest explicit correction to resolve earlier wording. If the task itself is missing, ask for the rough request.
2. Keep exact identifiers, error text, user-visible strings, and useful reproduction steps. Replace secrets with descriptive placeholders. Distinguish observed behavior from a suspected cause. Do not invent a file, diagnosis, or metric.
3. Lead with the intended change. Translate imprecise language into observable behavior where the evidence supports it. Preserve the user's language and urgency unless asked otherwise. Remove repetition and blame, not objections.
4. End with a check that distinguishes success from today's behavior. If the user only wants an investigation, describe what evidence to return instead of asking for a fix.

## Output and verification

Return one copyable prompt. Put any material uncertainty outside it as a focused question. If two interpretations would change scope, don't silently pick one.

Read it back against the source: could someone follow it exactly and still violate a constraint, mistake a theory for a fact, or ship something the user only wanted to preview? Fix that before handing it back.

## Example

Input: “ugh search is broken again. type tea, open a result then back, it wipes tea. probably caching. find out why, don't patch it.”

> Investigate why the search field clears after entering `tea`, opening a result, and navigating back. Trace where the query is lost and report what you can reproduce. Caching is a hypothesis. Do not change the code.
