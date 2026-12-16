---
name: import-preview
description: Preview CSV or JSON imports before writing records. Use for column mapping, parser defaults, leading zeros, rejected rows or duplicate keys, not for running a live import.
---

# Keep the original cell beside the parsed value

Start with one record the user expects to survive. A clean preview of the first five lines says little if the parser infers a type from them and the sixth line breaks that assumption.

## Trace a field

1. Identify the target key, required fields and documented conversion rules. Distinguish a text identifier from a quantity. For missing, empty and literal null values, record which distinctions the source format and parser can actually preserve.
2. Build a tiny synthetic input in the real format. Include an ordinary row, a boundary value and a rejected row. For a suspected header or quoting issue, include a duplicate heading or an embedded newline. Track logical records, not physical lines. Never copy customer rows into an example.
3. Use the project's parser and validation path in memory or in an authorized disposable workspace. Keep persistence and outbound hooks disconnected. Compare the **source token → parsed value and type → mapped field → decision**. If a preview uses a different parser than the writer, flag that gap.
4. Exercise a second row whose key could collapse onto the first after normalization. Check whether the importer rejects, replaces or silently combines them. Don't choose a winner or repair the input unless that behavior was requested and defined.

## Output

Return the field mapping, a count of distinct input records by decision, and one minimized example for each unexpected conversion. Separate warnings from rejected rows; a row can have several warnings. If the parser cannot run without writing to a real destination, provide an **unrun fixture** and the decision needed before importing.

## Example

A file contains account codes `0017` and `17`, with quantities `0` and `2`. If codes are text, the preview should show two keys and preserve the zero quantity. A preview with two rows but only one distinct key already exposes a collision, even before any database write.
