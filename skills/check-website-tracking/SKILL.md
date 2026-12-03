---
name: check-website-tracking
description: Check that a Delivr website pixel is installed and working, and how many visitors it identified. Use when someone asks whether tracking works or how their site traffic resolves.
---

# Check website tracking

1. Find the pixel: call `list_data_sources` for the project. Each website pixel has a `source_id`.
2. Is it receiving events: call `check_pixel_events` with that `source_id` and quote its headline. A quiet pixel sent events in the last 30 days but none in the last day. Say when and where its latest visit arrived, and do not call it broken. A pixel with no events in 30 days is not live, which usually means the snippet is not on the site yet. Then offer `get_pixel_install_code` for the install snippet.
3. How well it identifies visitors: call `get_resolution_statistics` with the `source_id` as `pixel_id`. Without it, the figures cover every website pixel in the project. It defaults to the 7 days before today through today, as the Statistics page opens, and reports events, resolved visitors, rates and a funnel of why the rest were not identified.
4. Who visited: `list_website_visitors` with the `source_id` as `pixel_id` lists that pixel's visitors, but it counts toward the person's usage per visitor returned. Ask how many they want. For companies (`kind` accounts), use the `resolution_full_profile` tier. For people (`kind` buyers), use the cheapest of `resolution_hem`, `resolution_hem_pte` and `resolution_full_profile` that `list_event_fields` shows has the fields they need.

The latest day's figures can still rise; say so when reporting today or yesterday.
