# Delivr

Ask your AI agent which people and companies are researching what you sell, then act on it without opening the dashboard.

This plugin connects your agent to your Delivr account through the Delivr MCP server, `https://api.delivr.ai/mcp`. It adds four skills that walk the agent through common jobs.

| Skill | What it does |
|-------|--------------|
| `get-started` | Confirms which account the agent acts for and lists your projects. |
| `build-intent-audience` | Builds an audience from a plain-language description and previews it before saving. |
| `find-in-market-accounts` | Finds companies and people researching a subject, with a price quote before paid lookups. |
| `check-website-tracking` | Checks that your website pixel sends events and how many visitors it identifies. |

You need a Delivr account.

## Install

### Claude Code

```text
/plugin marketplace add Delivr-Ai/delivr
/plugin install delivr@delivr
```

Then run `/mcp`, select **plugin:delivr:delivr**, and sign in to Delivr in the browser.

### Claude

Connect [Delivr from Claude's connector directory](https://claude.ai/directory/connectors/delivr). That connector covers company intent, audiences, campaigns, website tracking setup and billing, with no tools for named people, website visitors, events or exports. For those, add a custom connector in Claude with the URL `https://api.delivr.ai/mcp`. Either connector gives Claude the tools only; this plugin's four skills install with the plugin in Claude Code, as above.

### ChatGPT

Install the [Delivr plugin for ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af21a6c63d081919c72d88001c7f73c).

### Other agents

The [setup guide](https://docs.delivr.ai/docs/connect-mcp) shows how to connect each client. Some clients, such as Cursor, cannot use Delivr sign-in and connect with an organization API key instead.

## Permissions and usage

You sign in with your Delivr account and approve the permissions the agent gets. The agent can never do more than you can do in the dashboard. Within those permissions it can make changes, such as pausing a campaign, setting a budget or deleting an export. Launching a campaign stays in the dashboard.

Most tools are free. Tools that return people or company records count toward your Delivr usage. Person and company intent lookups show a price quote and run only after you agree. Visitor lists and full pages of companies count when they run, so the skills ask how many you want first.

## Support

- Setup guide: https://docs.delivr.ai/docs/connect-mcp
- Help: https://www.delivr.ai/contact
- Security reports: see [SECURITY.md](SECURITY.md)

## License

Apache-2.0. See [LICENSE](LICENSE).
