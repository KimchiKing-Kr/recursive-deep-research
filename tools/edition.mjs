// Makes directory/: the plugin as Anthropic's plugin directory takes it from a publisher without Verified status, that
// is, texts only. No script, no tool approved beforehand, only frontmatter keys the directory allows. The program is
// described in directory/skills/recursive-deep-research/program.md, and Claude makes it on the user's machine.
// Written by hand there: program.md, README.md, .claude-plugin/plugin.json. Everything else comes from the plugin at
// the root through this file. Run: node tools/edition.mjs   (tests/edition.test.mjs says when it has to be run)
//
// It is made from one release, not from what lies in the folder: the directory reviews what was handed in, so directory/
// stays as it was then while the plugin goes on. To bring it up to date, set RELEASE to the new commit, mend the
// replacements below, and raise the version in directory/.claude-plugin/plugin.json.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILL = "directory/skills/recursive-deep-research";
const RELEASE = "d11562198239f81c27be0181ca530c6ff067e55f";
const read = (f) => execFileSync("git", ["-C", ROOT, "show", `${RELEASE}:${f}`], { encoding: "utf8" }).replace(/\r\n/g, "\n");
// A replacement that finds nothing means the text it was written for has changed.
const swap = (name, text, pairs) => pairs.reduce((t, [from, to]) => { if (!t.includes(from)) throw new Error(`${name} no longer says: ${from}`); return t.split(from).join(to); }, text);
const CALL = 'node "${CLAUDE_PLUGIN_ROOT}/scripts/research.mjs"', MADE = 'node "<folder>/research.mjs"';

export function edition() {
  const out = {};
  out[`${SKILL}/SKILL.md`] = swap("SKILL.md", read("SKILL.md").replace(/^allowed-tools:.*\n/m, ""), [
    ["`checker.md`, `refiner.md` and `critic.md` lie beside it", "`checker.md`, `refiner.md` and `critic.md` lie beside it (`agents/` is two folders above this file)"],
    ["## The map\n", "## The program\nPages are saved and quotes checked by a program, and this plugin doesn't hold one: it holds its description, `program.md` beside this file. Before the first finder goes out, have it made from that page as `<folder>/research.mjs` and put through the trial there. Give the page to an agent on a mid-size model, with the folder; what you need back is the result of the trial. Tell the user in one line that a program is being made in the research folder and what it does. Don't send finders before it has passed: a check that lets wrong quotes through is worse than none.\n\n## The map\n"],
    ['    node "${CLAUDE_SKILL_DIR}/scripts/research.mjs" check <folder>\n\n(where that name stands unfilled, it is the folder of this file). It says', `    ${MADE} check <folder>\n\nIt says`],
  ]);
  out[`${SKILL}/explore.md`] = read("explore.md");
  out[`${SKILL}/accumulate.md`] = swap("accumulate.md", read("accumulate.md"), [["The program that checks (its call is in `SKILL.md`), called with `compact <folder>`,", "The program that checks, called with `compact <folder>` (`program.md` describes it; have that part made now if it was left out),"]]);
  for (const a of ["finder", "checker", "refiner", "critic"]) {
    let t = swap(`agents/${a}.md`, read(`agents/${a}.md`), [["omitClaudeMd: true\n", ""]]);
    if (a === "finder") t = swap("agents/finder.md", t, [["mcp__Exa__web_search_exa, ", ""]]);
    if (a === "refiner") t = swap("agents/refiner.md", t, [["${CLAUDE_PLUGIN_ROOT}/accumulate.md", "${CLAUDE_PLUGIN_ROOT}/skills/recursive-deep-research/accumulate.md"]]);
    if (a !== "critic") t = swap(`agents/${a}.md`, t, [[CALL, MADE]]);
    out[`directory/agents/${a}.md`] = t;
  }
  out["directory/LICENSE"] = read("LICENSE");
  return out;
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  for (const [f, text] of Object.entries(edition())) { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), text); }
  fs.copyFileSync(path.join(ROOT, ".claude-plugin/icon.png"), path.join(ROOT, "directory/.claude-plugin/icon.png"));
  console.log("directory/ made. When it differs from the last release, raise the version in directory/.claude-plugin/plugin.json.");
}
