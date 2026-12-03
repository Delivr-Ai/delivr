---
name: find-in-market-accounts
description: Find which companies, or which named people or companies, are researching a subject in Delivr. Use when someone asks who is in market for what they sell.
---

# Find in-market accounts

1. Find the subject with `list_topics` (and `get_topic` to confirm a match).
2. Which companies are researching it: call `list_companies_researching` with the topic ids and no `page_size`. That returns a free preview of the strongest companies and the total.
3. Ask before going further. A full page counts toward the person's usage, one record per company returned. It starts again from the strongest company, so it repeats the preview's companies. Ask how many companies they want in total and pass that as `page_size`. For more after a paid page, pass its `next_cursor` as `cursor` with `page_size` set to how many more. Never repeat a larger `page_size`, which bills the same companies again.
4. What named companies or people are researching: use `look_up_company_intent` or `look_up_person_intent`. Called without `confirm`, each returns a quote and runs nothing. Show the quote, and call again with its `quote_id` as `confirm` only after the person agrees.

Report strength, percentile and topics as the tools return them. Do not run a confirmed lookup the person did not approve.
