// Fails when the Claude and portable (ChatGPT) manifests disagree on version
// or MCP endpoint, or when a skill folder lacks a matching SKILL.md name.
import { readFileSync, readdirSync } from "node:fs";

const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const errors = [];

const portable = read("plugin.json");
const claude = read(".claude-plugin/plugin.json");
if (portable.version !== claude.version) {
  errors.push(`version: plugin.json ${portable.version} != .claude-plugin/plugin.json ${claude.version}`);
}
if (portable.name !== claude.name) {
  errors.push(`name: plugin.json ${portable.name} != .claude-plugin/plugin.json ${claude.name}`);
}

const portableUrl = read("mcp.json").mcpServers?.delivr?.url;
const claudeUrl = read(".mcp.json").mcpServers?.delivr?.url;
if (!portableUrl || portableUrl !== claudeUrl) {
  errors.push(`MCP url: mcp.json ${portableUrl} != .mcp.json ${claudeUrl}`);
}

for (const dir of readdirSync("skills")) {
  const text = readFileSync(`skills/${dir}/SKILL.md`, "utf8");
  const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)?.[1] ?? "";
  const names = [...frontmatter.matchAll(/^name:\s*(.+)$/gm)].map((m) => m[1].trim());
  const name = names.length === 1 ? names[0] : `${names.length} name keys`;
  if (name !== dir) errors.push(`skills/${dir}/SKILL.md: name is ${name}, expected ${dir}`);
}

if (errors.length) {
  for (const e of errors) console.error(`[FAIL] ${e}`);
  process.exit(1);
}
console.log("[OK] manifests agree");
