// directory/, the edition for Anthropic's plugin directory: that it is up to date with the plugin at the root, and that
// it holds only what the directory takes from a publisher without Verified status (what its portal said, 28 December 2026).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { edition } from "../tools/edition.mjs";
import { quoteIn } from "../scripts/research.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), DIR = path.join(ROOT, "directory");
const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const all = fs.readdirSync(DIR, { recursive: true }).map(String).map((f) => path.join(DIR, f)).filter((f) => fs.statSync(f).isFile());

test("directory/ is what tools/edition.mjs makes from the plugin", () => {
  for (const [f, text] of Object.entries(edition())) assert.equal(read(path.join(ROOT, f)), text, `${f}: run node tools/edition.mjs, and raise the version`);
  assert.ok(fs.readFileSync(path.join(DIR, ".claude-plugin/icon.png")).equals(fs.readFileSync(path.join(ROOT, ".claude-plugin/icon.png"))));
});

test("it holds texts only, with frontmatter the directory takes", () => {
  const keys = { "SKILL.md": ["name", "description", "license", "compatibility"], agent: ["name", "description", "model", "tools"] };
  for (const f of all) {
    assert.match(path.basename(f), /\.(md|json|png)$|^LICENSE$/, f);
    if (f.endsWith(".png")) continue;
    const text = read(f);
    assert.ok(!text.startsWith("#!"), f);
    assert.doesNotMatch(text.slice(0, 8192), /<(!doctype|html|head|title|body|script|style|table|h1|br|img|div|iframe|a href)\b/i, `${f} would be taken for a web page`);
    assert.doesNotMatch(text, /research\.mjs" \*|npx |npm |CLAUDE_SKILL_DIR|scripts\/research/, f);
    const front = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1];
    if (front) for (const l of front.split("\n")) assert.ok((keys[path.basename(f)] ?? keys.agent).includes(l.split(":")[0]), `${f}: ${l.slice(0, 40)}`);
  }
  assert.match(JSON.parse(read(path.join(DIR, ".claude-plugin/plugin.json"))).version, /^\d+\.\d+\.\d+$/);
  for (const f of all.filter((x) => x.endsWith(".md"))) for (const m of read(f).matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/([\w./-]+)/g)) assert.ok(fs.existsSync(path.join(DIR, m[1])), `${f} names ${m[1]}`);
});

test("the quotes of the trial in program.md come out so in the ready-made program", () => {
  const text = read(path.join(DIR, "skills/recursive-deep-research/program.md")).split("**Quotes.**")[1];
  const source = text.match(/```text\n([\s\S]*?)```/)[1];
  const rows = text.split("**Checking.**")[0].split("\n").filter((l) => l.startsWith("|")).slice(2).map((l) => l.split("|").map((c) => c.trim()));
  assert.equal(rows.length, 8);
  for (const [, yes, no] of rows) { assert.ok(quoteIn(yes, source), yes); assert.ok(!quoteIn(no, source), no); }
});
