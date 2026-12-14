# Before and after: two ContextKiln workflows

These are hand-written examples using the same fictional inputs. They illustrate the expected output shape, not a measured improvement in agent accuracy.

## 1. Rewrite: turn a complaint into a verifiable bug report

**Before**

> Search resets every time and it's driving me nuts. I typed tea, clicked a result, then went back and it wiped everything. I bet it's caching. Just tell me why. Don't change anything yet.

**After**

> Investigate why returning from a search result clears the query. Reproduce by entering `tea`, opening one result, and pressing Back. Expected: the search input still contains `tea`. Actual: it is empty. Trace where the query is lost. Treat caching as an unverified hypothesis. Report the observed behavior, the relevant code path, and anything you could not verify. Do not edit code.

**What changed:** The task now has a specific reproduction, an expected outcome, and a clean stopping point. The diagnosis still has to be proved.

## 2. Match-reference: turn a visual complaint into acceptance checks

**Before**

> Make our checkout feel like this reference screenshot. It's cramped right now.

**After**

| Borrow | Keep | Check |
| --- | --- | --- |
| A total that reads before the item list | Our wording, typefaces, and brand colors | At 390 px, a long total wraps without hiding the payment action. |
| More separation between totals and secondary details | Existing form behavior and focus states | Compare screenshots at the same width and theme, then Tab through to Pay. |

**What changed:** The visual direction is testable without copying an unrelated product's identity or changing the checkout flow.
