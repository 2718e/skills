---
name: review-fix-cycle
description: Coordinate bounded rounds of review, fixes, and verification for an existing set of changes. Use when a review-fix cycle is requested or warranted, not for every implementation task.
---

# Review and fix

Inputs: change scope and intended behaviour; review method (skill, tool, or instructions; default `baseline-review`); maximum review passes (default 3).

Review the complete set of changes in scope, using the selected method for each pass. Delegate to a fresh reviewer without the implementation conversation or reasoning, and pause edits while they review. Supply the scope and requirements.

Evaluate findings, fix justified issues, explain rejected findings, and run appropriate verification. Review again after fixes while passes remain. Count every review attempt, including failures.

Stop when verification passes and review leaves no unresolved findings, when blocked, or at the pass limit. If the selected review method or required delegation is unavailable, report the blocker rather than silently substituting another method.

Report verification results, passes used, unresolved findings, and any fixes not re-reviewed. Reaching the limit is not success.
