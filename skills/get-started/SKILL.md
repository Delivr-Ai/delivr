---
name: get-started
description: Orient a person who just connected Delivr. Use when they ask what Delivr can do for them, which projects they can reach, or what is in their account.
---

# Get started with Delivr

1. Call `whoami` to confirm which Delivr person and organization this connection acts for.
2. Call `list_workspaces` to find the projects they can reach. If they name a project in words, pass it as `project_query`. Use the returned `project_id` on every later call.
3. For an overview of one organization, call `get_workspace_inventory`: projects, pixels, exports, destinations and audiences, with when each last changed.
4. Offer the next step that fits what they have:
   - No audiences yet: build one (see the build-intent-audience skill).
   - A website pixel: check it is sending events (see the check-website-tracking skill).
   - A subject they sell into: find companies researching it (see the find-in-market-accounts skill).

Keep answers to what the tools returned. If a tool refuses for a missing permission, say which permission the person needs rather than retrying.
