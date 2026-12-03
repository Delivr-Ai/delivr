---
name: build-intent-audience
description: Build a Delivr audience of people researching a subject, optionally narrowed to job titles and kinds of companies. Use when someone describes who they want to reach and what those people are researching.
---

# Build an intent audience

1. Find the subject: call `list_topics` with one or two words for it. Read `get_topic` for the closest matches and keep every topic that truly fits, up to five.
2. Choose the shape:
   - The request names two or more of people, companies and a subject: use `create_audience_plan`.
   - Only a subject: use `create_audience` with kind `intent`.
3. Preview first. Call the tool with `preview: true` and show the person what would be created: each part (new or reused), any warnings, and the estimated size when one is returned. If no estimate is returned, say so rather than guessing.
4. Save only after the person agrees, by calling the same tool without `preview`.
5. After saving, the audience builds. Call `check_audience_readiness` minutes apart when the person wants to know if it is ready, then `get_audience_size` for how many people it reaches.

If a preview warns that combined filters may match almost no one, offer to drop or widen one side before saving.
