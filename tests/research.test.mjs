// The program (scripts/research.mjs), and that the plugin is whole: its manifest, its agents and the files its texts
// name. Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFile, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { check, decodeBytes, htmlToText, parseFinds, parseLeads, parsePage, quoteIn, sourceName } from "../scripts/research.mjs";

const PLUGIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PROGRAM = path.join(PLUGIN, "scripts", "research.mjs");
const run = (...args) => spawnSync(process.execPath, [PROGRAM, ...args], { encoding: "utf8" });
const runAsync = (...args) => new Promise((done) => execFile(process.execPath, [PROGRAM, ...args], { encoding: "utf8", env: { ...process.env, no_proxy: "127.0.0.1", NO_PROXY: "127.0.0.1" } }, (e, stdout, stderr) => done({ status: e ? e.code : 0, stdout, stderr })));
function folder(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rr-"));
  for (const [f, text] of Object.entries(files)) { const p = path.join(dir, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text); }
  return dir;
}

const SOURCE = "address: https://a.example/x\nsaved: 2026-12-27\n---\nThe frame limit is “16,384” bytes.\nSome other line. A writer said: never open on the weather.\n";
const base = () => ({
  "map.md": "# T\nGoal: g\n\n| Area | State | Date | Searched | Open questions | Finds |\n|---|---|---|---|---|---|\n| [opening](finds/opening/) | digging | 2026-12-27 | w | q | g |\n| later | not visited | | | | |\n",
  "sources/a.example/x-1.txt": SOURCE,
  "finds/opening/q.md": "# q\na\n\n## Finds\n- [filed opening-1] The limit is 16384 bytes.\n  > The frame limit is \"16,384\" bytes.\n  sources/a.example/x-1.txt · spec, 2026 · matters\n- [cut: known] Weather.\n  > never open … weather\n  sources/a.example/x-1.txt · a writer\n\nEnded because: answered\n",
  "AGENTS.md": "Before you write a client: open index.md\n", "index.md": "# T\n- [First page](pages/opening/first.md): what it answers\n\n## Occasions\n- write-client: writing one\n- [limits](brief/by-use/limits.md): how much fits\n",
  "pages/opening/first.md": "# First page\nwhat it answers\n\n- A frame may hold 16384 bytes, says the [spec](https://a.example/x). #write-client #limits [^opening-1]\n\n## Related\n- [the index](../../index.md): all of it\n\n[^opening-1]: \"The frame limit is '16,384' bytes.\" · spec, 2026 · sources/a.example/x-1.txt · finds/opening/q.md\n",
  "cut.md": "# Cut\n",
});

test("a sound folder has nothing wrong once compact has run", () => {
  const dir = folder(base());
  assert.match(check(dir).text, /brief\/ is behind pages\//);
  assert.equal(run("compact", dir).status, 0);
  const r = check(dir);
  assert.deepEqual([...r.problems], []);
  assert.match(r.text, /\| opening \| 0 \| 0 \| 0 \| 1 \| 1 \|/);
});

test("the shortest layer has the claim and nothing else, by page and by use", () => {
  const dir = folder(base());
  run("compact", dir);
  const page = fs.readFileSync(path.join(dir, "brief/all.md"), "utf8");
  assert.match(page, /\n## pages\/opening\/first\.md\n- A frame may hold 16384 bytes, says the spec\.\n$/);
  assert.doesNotMatch(page, /opening-1|#limits|https|2026|sources/);
  assert.match(fs.readFileSync(path.join(dir, "brief/by-use/limits.md"), "utf8"), /## pages\/opening\/first\.md\n- A frame may hold/);
  fs.writeFileSync(path.join(dir, "brief/mine.md"), "a person's note\n");
  fs.writeFileSync(path.join(dir, "brief/by-use/limits.md"), "a person's page\n");
  assert.match(run("compact", dir).stdout, /left alone.*brief\/by-use\/limits\.md/);
  assert.equal(fs.readFileSync(path.join(dir, "brief/by-use/limits.md"), "utf8"), "a person's page\n");
  fs.rmSync(path.join(dir, "pages/opening/first.md"));
  run("compact", dir);
  assert.ok(!fs.existsSync(path.join(dir, "brief/all.md")) && !fs.existsSync(path.join(dir, "brief/by-use/write-client.md")), "what it made and no longer needs goes");
  assert.ok(fs.existsSync(path.join(dir, "brief/mine.md")), "what it did not make stays");
});

test("check names each thing that is wrong and changes nothing", () => {
  const f = base();
  f["finds/opening/q.md"] += "- [found] No quote.\n- [wrong] No reason.\n  > The frame limit is 99 bytes\n  sources/a.example/x-1.txt\n- [found] Lost.\n  > x\n  sources/a.example/gone.txt\n- [filed opening-9] Nowhere.\n  > never open on the weather\n  sources/a.example/x-1.txt\n";
  f["finds/stray/z.md"] = "# z\nnothing\n";
  f["map.md"] += "| undated | digging | | | | |\n";
  f["pages/opening/second.md"] = `# Second\n- No record here.\n- Twice. #a [^opening-1]\n- Lost record. #a [^opening-7]\n- Useless. [^opening-8]\n[dead](../none.md)\n${"\n".repeat(210)}[^opening-1]: "never open on the weather" · w · sources/a.example/x-1.txt\n[^opening-8]: no quote\n`;
  const dir = folder(f), before = JSON.stringify(fs.readdirSync(dir, { recursive: true }).sort());
  const kinds = [...check(dir).problems.keys()].sort();
  assert.deepEqual(kinds, ["Finds the map does not name", "Claim number used twice", "Claim without a use", "Claim without its record", "Dead link", "Find filed under a claim that is on no page", "Find without a quote and a saved source", "Finds file with no finds and no reason it ended", "Map row without a date", "Page in no index", "Quote not found in its source", "Record without a quote", "Source file missing", "Use that is not among the occasions of index.md", "Too long to open whole", "[wrong] without a reason", "brief/ is behind pages/"].sort());
  assert.equal(JSON.stringify(fs.readdirSync(dir, { recursive: true }).sort()), before);
  const one = run("check", dir, "finds/opening/q.md");
  assert.equal(run("check", path.join(dir, "finds/opening"), "finds/opening/q.md").stdout, one.stdout, "a folder inside the effort is taken for the effort");
  assert.equal(one.status, 0);
  assert.doesNotMatch(one.stdout, /Dead link|map|brief/);
  assert.match(one.stdout, /Quote not found in its source \(1\)/);
});

test("a quote stands when its words do, in order, and a cut is allowed only where it is marked", () => {
  assert.ok(quoteIn("“The frame limit is 16,384 bytes”", SOURCE));
  assert.ok(quoteIn("The frame limit … on the weather", SOURCE));
  assert.ok(!quoteIn("on the weather … The frame limit", SOURCE));
  assert.ok(!quoteIn("The frame limit on the weather", SOURCE));
  // Not from inside a word, which can turn it round; a word broken over two lines, and Korean endings, are no matter.
  assert.ok(!quoteIn("approved for adults", "It was disapproved for adults.") && !quoteIn("is harm", "This is harmless.") && !quoteIn("승인됐다", "불승인됐다."));
  assert.ok(quoteIn("much information", "So much infor-\nmation.") && quoteIn("약은 승인", "그 약은 승인됐다.") && quoteIn("承認された", "不承認された") && quoteIn("the limit", "See:the limit2"));
});

// Found 2026-12-28 by breaking the program on purpose: 9 of 26 breaks had left the tests green.
test("each of these alone is reported", () => {
  const only = (change) => { const f = base(); change(f); const dir = folder(f); run("compact", dir); return [...check(dir).problems].map(([k, v]) => `${k}: ${v.join("; ")}`); };
  const page = "pages/opening/first.md";
  assert.deepEqual(only((f) => { f[page] = f[page].replace("#limits [^opening-1]", "#limits [^opening-1] [^opening-2]"); }), ["Claim without its record: pages/opening/first.md:4 [^opening-2]"]);
  assert.deepEqual(only((f) => { f[page] += '[^opening-1]: "never open on the weather" · w · sources/a.example/x-1.txt\n'; }), ["Record given twice: pages/opening/first.md [^opening-1]"]);
  assert.deepEqual(only((f) => { f[page] += '[^opening-3]: "never open on the weather" · w · sources/a.example/x-1.txt\n'; }), ["Record no claim uses: pages/opening/first.md [^opening-3]"]);
  assert.deepEqual(only((f) => { f[page] = f[page].replace(/ · sources\S+/, " · https://nowhere.invalid"); }), ["Record without a saved source: pages/opening/first.md:9 [^opening-1]"]);
  assert.deepEqual(only((f) => { f[page] += "[there](../../index.md#t) [nowhere](../../index.md#none)\n"; }), ["Dead link: pages/opening/first.md -> index.md#none"]);
  assert.deepEqual(only((f) => { delete f["map.md"]; }), ["File missing: map.md"]);
  assert.deepEqual(only((f) => { f["map.md"] += "| a | digging | 2026-12-27 | | | |\n".repeat(50); }), ["Too long to open whole: map.md: 52 areas; group them one level below"]);
  assert.deepEqual(only((f) => { f["index.md"] += "- [First page](pages/opening/first.md): again\n".repeat(49); }), ["Too long to open whole: index.md: 51 entries"]);
  assert.deepEqual(only((f) => { f["finds/opening/q.md"] = f["finds/opening/q.md"].replace("[cut: known]", "[filed opening-7]"); f["cut.md"] += "- opening-7: Weather. Known.\n"; }), []);
});

test("a number keeps its sign, its point and its size", () => {
  const s = "Growth was −1.2% in 2024. 15 people, 5–10 each, <0.05, 1/2 of 16,384.";
  for (const q of ["growth was -1.2% in 2024", "Growth was −1.2 %", "15 people, 5-10 each", "< 0.05", "1/2 of 16,384", "each"]) assert.ok(quoteIn(q, s), q);
  for (const q of ["growth was 12%", "growth was 1.2%", "1.2% in 2024", "growth was -1", "growth was −1.2 in 2024", "5 people", "510 each", "0.05, 12 of", "0.05", "12 of", "384", "of 16.384"]) assert.ok(!quoteIn(q, s), q);
});

test("an answer rests on checked finds, and no checked find is left out of the pages", () => {
  const f = base();
  f["finds/opening/q.md"] += "- [found] Raw.\n  > Some other line\n  sources/a.example/y-2.txt\n";
  f["sources/a.example/y-2.txt"] = SOURCE;
  f["answer.md"] = "# A\nIt is so.\n";
  assert.deepEqual(check(folder(f)).problems.get("Answer that names no saved source"), ["answer.md"]);
  f["answer.md"] = "# A\nIt is so (sources/a.example/x-1.txt), and so (sources/a.example/y-2.txt, sources/b/z.txt).\n";
  f["finds/_sweep/s.md"] = "# s\n- [checked] Met on a sweep.\n  > Some other line\n  sources/a.example/x-1.txt\n";
  const p = check(folder(f)).problems;
  assert.deepEqual(p.get("Answer rests on what nobody checked"), ["sources/a.example/y-2.txt: finds/opening/q.md:13", "sources/b/z.txt: in no find"]);
  assert.deepEqual(p.get("Checked find that is in no page yet"), ["finds/_sweep/s.md:2"]);
  // An example a criteria sheet was tried on is in use there.
  f["criteria/openings.md"] = `${f["criteria/openings.md"] ?? "# Openings\n"}\n## Tried on\n- [s](../finds/_sweep/s.md): told.\n`;
  assert.equal(check(folder(f)).problems.get("Checked find that is in no page yet"), undefined);
});

test("finds the map does not name are reported, sweeps by file, and what came in after it", () => {
  const f = base();
  f["finds/open/q.md"] = f["finds/_sweep/s.md"] = "# s\nEnded because: answered\n";
  const dir = folder(f), p = check(dir).problems;
  assert.deepEqual(p.get("Finds the map does not name"), ["finds/_sweep/s.md", "finds/open"]);
  const past = new Date(Date.now() - 3600_000);
  fs.utimesSync(path.join(dir, "map.md"), past, past);
  assert.deepEqual(check(dir).problems.get("Finds changed after the map was last written"), ["finds/opening/q.md"]);
});

test("the shortest version says what the claim says, over lines and with its own #", () => {
  const { claims } = parsePage("# P\n- A long claim that holds for #release, fix issue #123 first,\n  but only in one project #a-use #b [^x-1][^x-2]\n- Next. [^x-3]\n\nNot a claim.\n");
  assert.deepEqual(claims.map((c) => [c.text, c.uses, c.ids, c.line]), [["A long claim that holds for #release, fix issue #123 first, but only in one project", ["a-use", "b"], ["x-1", "x-2"], 2], ["Next.", [], ["x-3"], 4]]);
  assert.deepEqual(parsePage("- Use #limits when checking #limits [^x-1]").claims.map((c) => [c.text, c.uses]), [["Use #limits when checking", ["limits"]]], "the tag goes, the same word in the sentence stays");
});

test("the user's words are left out whole, over empty lines, tables of their own and a bold label", () => {
  for (const label of ["In the user's words:", "**In the user's words:**"]) {
    const dir = folder({ "map.md": `# t\nGoal: g\n${label} first\n\nSECRET one\n# SECRET two\n| SECRET | three |\n\nSettled: s\n\n| Area | State | Date | Searched | Open questions | Finds |\n|---|---|---|---|---|---|\n| a | not visited | | | | |\n` }), to = path.join(folder({ "x.md": "" }), "out");
    const r = run("export", dir, to), out = fs.readFileSync(path.join(to, "map.md"), "utf8");
    assert.doesNotMatch(out, /SECRET|first/, r.stdout + r.stderr);
    assert.match(out, /Goal: g\nSettled: s\n\n\| Area/);
  }
});

test("a lead is not taken for followed by an area nobody visited, nor by the ends of two searches", () => {
  const map = '# t\n\n| Area | State | Date | Searched | Open questions | Finds |\n|---|---|---|---|---|---|\n| fatigue | not visited | | | | |\n| b | digging | 2026-01-01 | "escape", "room design" | | |\n';
  const dir = folder({ "map.md": map, "finds/b/q.md": '# q\n\n## Searched\n- "wind": a\n- "power": b\n\n## Leads\n- "fatigue": x\n- "wind power": x\n- "escape room": x\n- "room design": x\n\nEnded because: done\n' });
  const got = run("leads", dir).stdout;
  for (const l of ["fatigue", "wind power", "escape room"]) assert.match(got, new RegExp(`"${l}"`));
  assert.doesNotMatch(got, /"room design"/);
});

test("a quote is held against the source under it, and an answer's against the source beside it", () => {
  const f = { "map.md": "# t\nfinds/a\n", "sources/h/a.txt": "address: https://h/a\n\nThe sky is blue today.", "sources/h/b.txt": "address: https://h/b\n\nThe grass is green today.",
    "finds/a/q.md": "- [checked] c\n  > The sky is blue today.\n  sources/h/b.txt\n  > The grass is green today.\n  sources/h/a.txt\n",
    "answer.md": '# a\n"The ocean is made of sugar" (sources/h/a.txt)\n' };
  const got = check(folder(f)).problems;
  assert.equal(got.get("Quote not found in its source")?.length, 2);
  assert.equal(got.get("Answer's quote not found in the source beside it")?.length, 1);
});

test("a claim is not its own evidence, an area may begin with a digit, and cut.md may speak of a claim that stands", () => {
  const page = (r) => `# p\nx\n\n- One. #limits [^19th-1]\n- Two. #limits [^19th-2]\n\n${r}\n`;
  const at = (r, cut = "") => check(folder({ ...base(), "pages/opening/first.md": page(r), "cut.md": cut })).problems;
  assert.equal(at("[^19th-1]: put together from 19th-2\n[^19th-2]: put together from 19th-1").get("Claim put together out of nothing but itself")?.length, 2);
  const sound = '[^19th-1]: "The frame limit is \'16,384\' bytes." · spec, 2026 · sources/a.example/x-1.txt\n[^19th-2]: put together from 19th-1';
  const got = at(sound, "- 19th-3: says the same as 19th-1, which has its words now\n");
  for (const k of ["Claim put together out of nothing but itself", "Record without a quote", "Claim number that was cut"]) assert.equal(got.get(k), undefined, k);
  assert.equal(at(sound, "- 19th-1, 19th-2: wrong\n").get("Claim number that was cut")?.length, 2);
});

test("an occasion with too many claims is split by area, and what is still too long is named", () => {
  const f = base(), many = (a, n) => `# ${a}\n${Array.from({ length: n }, (_, i) => `- Claim ${a} ${i}. ${"x".repeat(500)} #limits [^${a}-${i + 1}]`).join("\n")}\n`;
  f["pages/big/one.md"] = many("big", 150); f["pages/huge/one.md"] = many("huge", 250);
  const dir = folder(f);
  run("compact", dir);
  const top = fs.readFileSync(path.join(dir, "brief/by-use/limits.md"), "utf8");
  assert.match(top, /- \[big\]\(limits\/big\.md\): 150 claims\n- \[huge\]\(limits\/huge\.md\): 250 claims\n- \[opening\]/);
  assert.match(fs.readFileSync(path.join(dir, "brief/by-use/limits/big.md"), "utf8"), /# limits: big\n\n## pages\/big\/one\.md\n- Claim big 0\. x+\n/);
  const long = check(dir).problems.get("Too long to open whole");
  assert.ok(long.some((l) => l.startsWith("brief/by-use/limits/huge.md")) && !long.some((l) => l.startsWith("brief/by-use/limits/big.md")), long.join());
});

test("a check that read nothing does not say that nothing is wrong", () => {
  const empty = check(folder({ "map.md": "# T\n", "finds/a/q.md": "# q\n* a find in another form\nEnded because: answered\n" }));
  assert.match(empty.text, /NOTHING TO CHECK/);
  assert.doesNotMatch(empty.text, /Nothing wrong/);
  const f = base();
  f["finds/opening/q.md"] += "- [found] Hollow.\n  > …\n  sources/a.example/x-1.txt\n";
  assert.deepEqual(check(folder(f)).problems.get("Empty quote"), ["finds/opening/q.md:13"]);
  assert.match(check(folder(base())).text, /Read: 1 finds files, 2 finds, 3 quotes, 1 pages\./);
});

test("a quote may run over several lines or be a sentence a line", () => {
  const f = base();
  f["finds/opening/q.md"] += "- [found] Both.\n  > The frame limit is 16,384\n  > bytes.\n  sources/a.example/x-1.txt\n- [found] Two.\n  > never open on the weather\n  > Some other line\n  sources/a.example/x-1.txt\n";
  f["finds/_sweep/s.md"] = "# s\nEnded because: answered\n";
  f["map.md"] += "\n- Round 1: [a sweep](finds/_sweep/s.md)\n";
  const dir = folder(f);
  run("compact", dir);
  assert.deepEqual([...check(dir).problems], []);
});

test("finds and pages are read in the forms the texts show", () => {
  const form = fs.readFileSync(path.join(PLUGIN, "agents/finder.md"), "utf8").match(/```markdown\n([\s\S]*?)```/)[1];
  const [find] = parseFinds(form);
  assert.equal(find.state, "found");
  assert.equal(find.quotes.length, 1);
  assert.equal(find.sources.length, 1);
  const page = parsePage(fs.readFileSync(path.join(PLUGIN, "base.md"), "utf8").match(/```markdown\n([\s\S]*?)```/)[1].replace(/<use>/g, "use"));
  assert.equal(page.claims.length, 1);
  assert.equal(page.records.size, 1);
  const leads = parseLeads(form);
  assert.equal(leads.length, 2, "both kinds of lead in the finder's form are read");
});

const lead = (l, searched = '"frame limit" (web): three pages, one names Once only') => `# q\na\n\n## Finds\n\n## Leads\n${l}\n\n## Searched\n- ${searched}\n\n## Blocked\n- https://shut.example/p: 403\n\nEnded because: answered\n`;
test("what the finds met and nobody touched is listed; speaking of it touches nothing", () => {
  const dir = folder({
    "map.md": "# T\nIn the user's words: \"back pressure is evil\"\n\n| Area | State | Date | Searched | Open questions | Finds |\n|---|---|---|---|---|---|\n| [a](finds/a/) | digging | 2026-12-27 | tail drop | who coined \"back pressure\"? | g |\n\n## Out of scope\n- token buckets: other work\n",
    "finds/addresses.txt": "sources/b.example/x-1.txt\thttps://www.b.example/x/\t2026-12-27\nsources/arxiv.org/1.txt\thttps://arxiv.org/pdf/2301.00001v2\t2026-12-27\nsources/w.example/1.txt\thttps://w.example/Hint_(game)\t2026-12-27\n",
    "finds/a/1.md": lead('- "Frame limit": searched\n- "back pressure": only asked about on the map\n- "The saved one" https://b.example/x: fetched\n- "The paper" https://arxiv.org/abs/2301.00001: fetched as PDF\n- "The shut one" https://shut.example/p: refused\n- "Once only": rare\n- "Kim, On Frames" https://c.example/k: cited for the limit\n### Works\n* "Hint" (https://w.example/Hint_(game)): fetched\n1. "tail drop": searched, says the map\n- "token buckets": ruled out\n- "Case" https://b.example/X: another page\n- "tail" / "frame limit" and “the cap”: names of one thing\n- "Uno" / "Due": two names'),
    "finds/a/2.md": lead('- "kim on frames": cited again\n- A name without marks (2020): why\n- "pressure backing": other words\n- "due": alone'),
  });
  const all = run("leads", dir).stdout;
  assert.match(all, /^14 met, 7 untouched, 1 blocked\n  2x "/);
  const open = all.split("Blocked:")[0];
  assert.match(open, /  2x "[Kk]im,? [Oo]n [Ff]rames" https:\/\/c\.example\/k: /);
  assert.match(open, /  2x "Uno \/ Due": two names/);
  for (const n of ["back pressure", "Once only", "A name without marks", "pressure backing", "Case"]) assert.ok(open.includes(`"${n}"`), n);
  assert.doesNotMatch(open, /Frame limit|saved one|The paper|shut one|"Hint"|tail drop|token/);
  assert.match(all, /Blocked:\n  "The shut one" https:\/\/shut\.example\/p: refused \(a\/1\.md\)/);
  assert.match(check(dir).text, /Leads: 14 met, 7 that nobody has saved, searched for or ruled out[^\n]*, 1 blocked\./);
  assert.match(check(dir, path.join(dir, "finds/a/1.md")).text, /Leads read in this file: 13\./);
  assert.match(check(folder({ "map.md": "# T\n", "finds/a/1.md": lead('- "x y" https://shut.example/p: refused') })).text, /none left untouched, 1 blocked/);
});

test("the newest finds' leads come first, and no file hides another's", () => {
  const f = { "map.md": "# T\n" };
  for (let i = 1; i <= 4; i++) f[`finds/_sweep/${i}.md`] = lead(Array.from({ length: 9 }, (_, n) => `- "thing ${i} ${"abcdefghi"[n]}": w`).join("\n"));
  f["finds/a/dig.md"] = lead('- "dependency chart": w\n- "Ron Gilbert": w');
  const dir = folder(f), ago = (m) => new Date(Date.now() - m * 60_000);
  for (let i = 1; i <= 4; i++) fs.utimesSync(path.join(dir, `finds/_sweep/${i}.md`), ago(60), ago(60));
  fs.utimesSync(path.join(dir, "map.md"), ago(30), ago(30));
  const text = check(dir).text, shown = text.split("\n").filter((l) => /^  "/.test(l));
  assert.match(text, /Leads: 38 met, 38 that nobody has [^\n]*\(2 from finds newer than the map\)/);
  assert.match(shown[0], /dependency chart/);
  assert.ok(shown.slice(0, 7).some((l) => /Ron Gilbert/.test(l)) && shown.length === 25);
});

const record = (n, ...who) => `[^o-${n}]: ${who.map((w) => `"The frame limit is 16,384 bytes." · ${w}, 2026 · sources/a.example/x-1.txt`).join("\n  ")}`;
test("what three people say on their own is marked, and no number shows it; another field stands last, under its name", () => {
  const dir = folder({ ...base(), "pages/apart/x.md": `# X\nx\n\n- Elsewhere it holds. #limits [^a-1]\n\n${record(1, "Ann").replace("o-1", "a-1")}\n`,
    "index.md": `${base()["index.md"]}- [apart](pages/apart/x.md) (another field): y\n`,
    "pages/opening/first.md": `# First page\nx\n\n- One says it. #limits [^o-1]\n- One says it three times. #limits [^o-2]\n- Three say it. #limits [^o-3]\n- One under three names. #limits [^o-4]\n- Three of one family. #limits [^o-5]\n\n${record(4, "Scott Nicholson", "S. Nicholson", "Nicholson")}\n${record(5, "Min Kim", "Ji Kim", "Sun Kim")}\n${record(1, "Ann")}\n${record(2, "Ann", "Ann", "ann")}\n${record(3, "Ann", "Bo", "Cy")}\n` });
  run("compact", dir);
  const all = fs.readFileSync(path.join(dir, "brief/all.md"), "utf8");
  assert.deepEqual([...all.matchAll(/^- (.*) \(several say so\)$/gm)].map((m) => m[1]), ["Three say it.", "Three of one family."]);
  for (const m of all.matchAll(/^- line (\d+): (.*)$/gm)) assert.ok(all.split("\n")[m[1] - 1].endsWith(m[2]), `line ${m[1]} is where ${m[2]} stands`);
  assert.match(fs.readFileSync(path.join(dir, "brief/by-use/limits.md"), "utf8"), /## pages\/opening\/first\.md\n[\s\S]*\n## pages\/apart\/x\.md \(another field\)\n- Elsewhere it holds\.\n$/);
});

test("the list of everything says where each area begins once there are many pages", () => {
  const pages = Object.fromEntries(Array.from({ length: 60 }, (_, i) => [`pages/${i < 30 ? "a" : "b"}/p${i}.md`, `# P${i}\nx\n\n- Claim ${i}. #u [^a-${i}]\n\n[^a-${i}]: "The frame limit" · Ann, 2026 · sources/a.example/x-1.txt\n`]));
  const dir = folder({ ...base(), ...pages });
  run("compact", dir);
  const all = fs.readFileSync(path.join(dir, "brief/all.md"), "utf8").split("\n"), heads = all.filter((l) => /^- line/.test(l));
  assert.deepEqual(heads.map((l) => l.replace(/.*: /, "")), ["a/", "b/", "opening/"]);
  for (const h of heads) { const [, n, a] = h.match(/line (\d+): (.*)/); assert.ok(all[n - 1].startsWith(`## pages/${a}`), h); }
});

test("a criterion rests on claims that stand", () => {
  const dir = folder({ ...base(), "criteria/limits.md": "# limits\n\n- **Is it under the limit?** Good: yes. Weak: no. [First page](../pages/opening/first.md) opening-1\n- **Is it blue?** Good: yes.\n- **Old?** [First page](../pages/opening/first.md) opening-7\n- **Lost?** [x](../pages/opening/gone.md) opening-1\n1. **Another area?** opening-1, timing-9\n* **Over two lines?** Good: yes.\n  [First page](../pages/opening/first.md) opening-1\n\n## Tried on\n- A finished work: told good from bad.\n" });
  run("compact", dir);
  const p = check(dir).problems;
  assert.deepEqual(p.get("Criterion that rests on no claim"), ["criteria/limits.md:4"]);
  assert.deepEqual(p.get("Criterion rests on a claim that is gone"), ["criteria/limits.md:5 opening-7", "criteria/limits.md:7 timing-9"]);
  assert.deepEqual(p.get("Dead link"), ["criteria/limits.md -> pages/opening/gone.md"]);
});

test("an answer that quotes what nobody checked is named, though its source was", () => {
  const dir = folder({ ...base(), "finds/opening/r.md": "# r\n\n## Finds\n- [found] Weather is out.\n  > A writer said: never open on the weather.\n  sources/a.example/x-1.txt · w\n\nEnded because: answered\n",
    "answer.md": "Leave out the weather: \"A writer said: never open on the weather\" (sources/a.example/x-1.txt).\n" });
  assert.match(check(dir).problems.get("Answer quotes what nobody checked")[0], /finds\/opening\/r\.md:4/);
  fs.writeFileSync(path.join(dir, "answer.md"), "Never: \"never open on the weather\" (sources/a.example/x-1.txt), a \"weather\" word.\n");
  fs.writeFileSync(path.join(dir, "finds/opening/q.md"), base()["finds/opening/q.md"].replace(/- \[cut[\s\S]*?a writer\n/, ""));
  assert.equal(check(dir).problems.get("Answer quotes what nobody checked")?.length, 1, "a short one too, but not a word in quotation marks");
});

test("a page rests on finds somebody checked, under numbers that still stand and uses that were agreed on", () => {
  const f = base();
  f["finds/opening/q.md"] = f["finds/opening/q.md"].replace("[filed opening-1]", "[found]");
  f["cut.md"] += "- opening-1: known.\n";
  f["pages/opening/first.md"] = f["pages/opening/first.md"].replace("#limits", "#limiting").replace("spec, 2026", 'spec, "The \"limit\" of frames", 2026');
  f["index.md"] = f["index.md"].replace(/\[limits\]\([^)]*\)/, "limits");
  const dir = folder(f); run("compact", dir);
  const p = check(dir).problems;
  assert.deepEqual([...p.keys()].sort(), ["Claim number that was cut", "Record rests on a find nobody checked", "Use that is not among the occasions of index.md"].sort());
  assert.match(p.get("Record rests on a find nobody checked")[0], /first\.md:9 \[\^opening-1\]: finds\/opening\/q\.md:5 \[found\]/);
  assert.deepEqual(p.get("Use that is not among the occasions of index.md"), ["#write-client: 1 claims", "#limiting: 1 claims"].slice(1));
  assert.match(check(dir).text, /Claims by use: write-client 1, limits 0, limiting 1\./);
});

test("a number in the sentence is no use", () => {
  assert.deepEqual(parsePage("- Ask for hints at phone #2 #flow [^x-1]").claims.map((c) => [c.text, c.uses]), [["Ask for hints at phone #2", ["flow"]]]);
});

test("export puts the map and the answer where they last, readable without the stack", () => {
  const b = base();
  b["map.md"] = b["map.md"].replace("Goal: g\n", "Goal: g\nIn the user's words: \"my boss must not know\"\n  and more of it\nSettled: s\n");
  b["finds/opening/q.md"] = b["finds/opening/q.md"].replace("\nEnded because", '\n## Leads\n- "head drop" https://d.example/h: the other way\n\nEnded because');
  const dir = folder({ ...b, "calc/try.md": "1 + 1, from [the spec](../sources/a.example/x-1.txt) and [q](../finds/opening/q.md); see [the answer](../answer.md)\n", "answer.md": "Yes: \"limit\" ([spec](sources/a.example/x-1.txt)), also sources/a.example/x-1.txt. See [the page](pages/opening/first.md), [tried](calc/try.md).\n" }), to = path.join(dir, "out");
  assert.equal(run("export", dir, to).status, 0);
  const url = "https://a.example/x (read 2026-12-27)";
  assert.equal(fs.readFileSync(path.join(to, "answer.md"), "utf8"), `Yes: "limit" (spec, ${url}), also ${url}. See the page, [tried](calc/try.md).\n`);
  const map = fs.readFileSync(path.join(to, "map.md"), "utf8");
  assert.doesNotMatch(map, /finds\/|my boss|more of it/);
  assert.match(map, /^Settled: s$/m);
  assert.equal(fs.readFileSync(path.join(to, "calc/try.md"), "utf8"), `1 + 1, from the spec, ${url} and q; see [the answer](../answer.md)\n`);
  assert.match(run("leads", to).stdout, /^1 met, 1 untouched, 0 blocked\n  "head drop" https:\/\/d\.example\/h: the other way \(map\.md\)/, "the open leads go on");
  assert.ok(fs.existsSync(path.join(to, "calc/try.md")) && !fs.existsSync(path.join(to, "finds")));
  fs.rmSync(path.join(dir, "calc/try.md"));
  assert.match(run("export", dir, to).stdout, /Left there from before, and no longer in the folder: calc\/try\.md/, "again after the next round");
  fs.writeFileSync(path.join(to, "map.md"), "# Something else\n");
  assert.equal(run("export", dir, to).status, 2);
  assert.equal(fs.readFileSync(path.join(to, "map.md"), "utf8"), "# Something else\n", "somebody else's map is left alone");
});

test("a page's text comes whole, in its own encoding", () => {
  const r = htmlToText("<html><head><title>A &amp; B</title><style>p{}</style></head><body><nav>Menu</nav><p>One&nbsp;<b>two</b></p><script>no()</script><table><tr><td>a</td><td>b</td></tr></table></body></html>");
  assert.equal(r.title, "A & B");
  assert.equal(r.text, "Menu\nOne two\na | b |");
  assert.equal(decodeBytes(Buffer.from([0xc7, 0xd1, 0xb1, 0xdb]), "text/html; charset=euc-kr"), "한글");
  assert.equal(decodeBytes(Buffer.concat([Buffer.from('<meta charset="euc-kr">'), Buffer.from([0xc7, 0xd1])])).slice(-1), "한");
  assert.notEqual(sourceName("https://a.example/x?p=1"), sourceName("https://a.example/x?p=2"));
});

test("save keeps the original and its text, once, and says what it could not get", async () => {
  let body = `<html><head><title>T</title></head><body><p>${"The words are here. ".repeat(20)}</p></body></html>`;
  let hits = 0;
  const server = http.createServer((q, s) => { hits++; if (q.url === "/no") { s.statusCode = 403; s.end("no"); } else if (q.url === "/away") { s.statusCode = 302; s.setHeader("location", "file:///etc/passwd"); s.end(); } else if (q.url === "/denied") { s.setHeader("content-type", "text/html"); s.end(`<title>Access Denied</title><p>${"Please enable cookies and try again. ".repeat(20)}</p>`); } else if (q.url === "/empty") { s.setHeader("content-type", "text/html"); s.end("<div id=app></div>"); } else { s.setHeader("content-type", "text/html; charset=utf-8"); s.end(body); } });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const at = `http://127.0.0.1:${server.address().port}`, dir = folder({});
  try {
    const r = await runAsync("save", dir, `${at}/a`, `${at}/no`, `${at}/empty`, `${at}/away`, `${at}/denied`, "file:///etc/passwd");
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /SAVED {4}(sources\/\S+\.txt)/);
    assert.match(r.stdout, /BLOCKED .*\/no\n {2}the site answered 403/);
    assert.match(r.stdout, /NO TEXT .*\/empty/);
    assert.match(r.stdout, /BLOCKED .*\/denied\n {2}a refusal or an error page: "Access Denied"/);
    assert.deepEqual(fs.readdirSync(path.join(dir, "sources/127.0.0.1")).map((f) => f[0]), ["a", "a"], "nothing is kept of a refusal");
    assert.match(r.stdout, /BLOCKED .*\/away\n {2}curl: \(1\)/);
    assert.match(r.stdout, /BLOCKED {2}file:\/\/\/etc\/passwd\n {2}not a web address/);
    const txt = path.join(dir, r.stdout.match(/SAVED {4}(\S+)/)[1]);
    assert.match(fs.readFileSync(txt, "utf8"), new RegExp(`^address: ${at}/a\nsaved: \\d{4}-\\d\\d-\\d\\d\ntitle: T\noriginal: \\S+\\.gz\n---\nThe words`));
    assert.ok(fs.existsSync(txt.replace(/\.txt$/, ".gz")));
    assert.equal(fs.readFileSync(path.join(dir, "finds/addresses.txt"), "utf8").split("\t").slice(0, 2).join(), `${path.relative(dir, txt).split(path.sep).join("/")},${at}/a`);
    const n = hits;
    assert.match((await runAsync("save", dir, `${at}/a`)).stdout, /^HAVE /);
    assert.equal(hits, n, "a page it has is not fetched again");
    // Saved on an earlier day: looked at again, and what a find quotes is never written over.
    const age = (f, day) => fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(/^saved: .*$/m, `saved: ${day}`));
    age(txt, "2026-01-01");
    assert.match((await runAsync("save", dir, `${at}/a`)).stdout, /^HAVE .*saved 2026-01-01; it says the same today/);
    const first = fs.readFileSync(txt, "utf8"), raw = fs.readFileSync(txt.replace(/\.txt$/, ".gz")), old = body;
    body = body.replace("The words", "New words");
    const newer = path.join(dir, (await runAsync("save", dir, `${at}/a`)).stdout.match(/^SAVED {4}(\S+-[0-9a-f]{8}-[0-9a-f]{8}\.txt) .*something else than a-/)[1]);
    assert.match(fs.readFileSync(newer, "utf8"), /---\nNew words/);
    assert.equal(fs.readFileSync(txt, "utf8"), first);
    assert.ok(fs.readFileSync(txt.replace(/\.txt$/, ".gz")).equals(raw), "the first original stays");
    age(newer, "2026-01-02"); body = old.replace("The words", "Newest words");
    const both = await Promise.all([runAsync("save", dir, `${at}/a`), runAsync("save", dir, `${at}/a`)]);
    for (const b of both) assert.match(b.stdout, /^(SAVED|HAVE) /);
    assert.equal(fs.readdirSync(path.dirname(txt)).filter((f) => /^a-.*\.txt$/.test(f)).length, 3, "two at once make one file");
    const gone = path.join(dir, (await runAsync("save", dir, `${at}/b`)).stdout.match(/^SAVED {4}(\S+)/)[1]);
    age(gone, "2026-01-01"); body = "x";
    assert.match((await runAsync("save", dir, `${at}/b`)).stdout, /^(NO TEXT|BLOCKED)/);
    assert.match(fs.readFileSync(gone, "utf8"), /words are here/, "a page that is empty now leaves the old copy alone");
    const own = path.join(dir, "book.txt");
    fs.writeFileSync(own, "A line of the book. ".repeat(20));
    assert.match((await runAsync("save", dir, "--file", own)).stdout, /^SAVED {4}sources\/files\/book-/);
    const code = path.join(dir, "tool.mjs");
    fs.writeFileSync(code, "const words = '<b>kept as written</b>';\n".repeat(20));
    const saved = (await runAsync("save", dir, "--file", code)).stdout.match(/^SAVED {4}(\S+)/)[1];
    assert.match(fs.readFileSync(path.join(dir, saved), "utf8"), /<b>kept as written<\/b>/);
    fs.writeFileSync(path.join(dir, "pic.png"), Buffer.from([0x89, 0x50, 0, 1, 2]));
    assert.match((await runAsync("save", dir, "--file", path.join(dir, "pic.png"))).stdout, /^NO TEXT/);
  } finally { server.close(); }
});

test("an address that turns from a web page into a PDF gets a text of its own", { skip: process.platform === "win32" && "needs a stand-in for pdftotext" }, async () => {
  const dir = folder({}), bin = folder({}), html = path.join(dir, "a.html"), pdf = path.join(dir, "a.pdf");
  fs.writeFileSync(path.join(bin, "pdftotext"), '#!/bin/sh\nfor i in 1 2 3 4 5 6 7 8 9 10 11 12; do echo "The words of the PDF."; done\n', { mode: 0o755 });
  fs.writeFileSync(html, `<html><p>${"The words of the page. ".repeat(20)}</p></html>`);
  fs.writeFileSync(pdf, "%PDF-1.4\n");
  const before = process.env.PATH;
  process.env.PATH = `${bin}${path.delimiter}${before}`;
  try {
    const saved = async (f) => path.join(dir, (await runAsync("save", dir, "https://example.com/a", "--file", f)).stdout.match(/^SAVED {4}(\S+)/)[1]);
    const first = await saved(html), second = await saved(pdf);
    assert.match(fs.readFileSync(first, "utf8"), /words of the page/);
    assert.match(fs.readFileSync(second, "utf8"), /original: \S+\.pdf\n---\nThe words of the PDF/);
    assert.ok(fs.existsSync(second.replace(/\.txt$/, ".pdf")));
  } finally { process.env.PATH = before; }
});

test("what could be read but not saved is counted, and a source many finders bring is named", () => {
  const f = { "map.md": "# T\n| Area | State | Date |\n|---|---|---|\n| [a](finds/a/) | digging | 2026-01-01 |\n", "sources/x/s.txt": "address: u\n---\nThe words.\n" };
  for (const n of [1, 2, 3, 4]) f[`finds/a/${n}.md`] = "# q\n- [found] A.\n  > The words.\n  sources/x/s.txt · who\n";
  f["finds/a/1.md"] += "- [found] B.\n  > Other words.\n  https://example.com/b · read through a search, not saved\n";
  const { text, problems } = check(folder(f));
  assert.equal(problems.size, 0, text);
  assert.match(text, /Read but not saved: 1 finds/);
  assert.match(text, /one voice:\n {2}sources\/x\/s\.txt: 4 of 4/);
  f["finds/a/1.md"] = f["finds/a/1.md"].replace("- [found] B", "- [checked] B");
  assert.ok(check(folder(f)).problems.has("Find without a quote and a saved source"), "nobody can have checked it");
  delete f["finds/a/4.md"];
  assert.doesNotMatch(check(folder(f)).text, /one voice/);
  // The same address, saved twice or not at all, is one source.
  const at = sourceName("https://example.com/b"), quote = (s) => `# q\n- [found] A.\n  > The words.\n  ${s} · who\n`;
  f[`sources/${at}.txt`] = f[`sources/${at}-0123abcd.txt`] = f["sources/x/s.txt"];
  f["finds/a/2.md"] = quote(`sources/${at}.txt`); f["finds/a/3.md"] = quote(`sources/${at}-0123abcd.txt`); f["finds/a/4.md"] = quote("https://example.com/b");
  f["finds/a/1.md"] = quote("https://example.com/b");
  assert.match(check(folder(f)).text, new RegExp(`one voice:\\n  sources/${at}\\.txt: 4 of 4`));
});

test("an answer rests on saved sources, or on the pages of a base", () => {
  const none = /Answer that names no saved source/;
  assert.match(check(folder({ ...base(), "answer.md": "# A\nYes.\n" })).text, none);
  assert.match(check(folder({ ...base(), "pages/opening/index.md": "# i\n", "answer.md": "# A\nYes: [why](pages/opening/index.md).\n" })).text, none);
  assert.doesNotMatch(check(folder({ ...base(), "answer.md": "# A\nYes: [why](pages/opening/first.md).\n" })).text, none);
});

test("a finding that was wrong is named where the answer leans on its source", () => {
  const f = { ...base(), "answer.md": "# A\nLow. sources/a.example/x-1.txt\n" };
  assert.doesNotMatch(check(folder(f)).text, /a find was wrong/);
  f["finds/opening/r.md"] = "# r\n- [wrong: high] Low.\n  > The frame limit\n  sources/a.example/x-1.txt · who\n";
  assert.match(check(folder(f)).text, /a find was wrong[^\n]*\n\s+sources\/a\.example\/x-1\.txt: finds\/opening\/r\.md:2/);
});

test("a finds folder leads to its effort, and a map of somebody else's above is left alone", () => {
  const dir = folder(base());
  assert.match(run("check", path.join(dir, "finds", "opening")).stdout, /opening/);
  fs.mkdirSync(path.join(dir, "docs", "x"), { recursive: true }); fs.writeFileSync(path.join(dir, "note.txt"), "words");
  assert.equal(run("save", path.join(dir, "docs", "x"), "--file", path.join(dir, "note.txt")).status, 0);
  assert.ok(fs.existsSync(path.join(dir, "docs", "x", "sources")));
});

test("the plugin is whole: manifest, agents, and every file its texts name", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(PLUGIN, ".claude-plugin/plugin.json"), "utf8"));
  assert.equal(manifest.name, "recursive-deep-research");
  const skill = fs.readFileSync(path.join(PLUGIN, "SKILL.md"), "utf8");
  const agents = fs.readdirSync(path.join(PLUGIN, "agents")).map((f) => f.replace(/\.md$/, ""));
  assert.deepEqual([...skill.matchAll(/`recursive-deep-research:([a-z]+)`/g)].map((m) => m[1]).sort(), agents.sort());
  for (const f of ["SKILL.md", "base.md", "answer.md", "map-form.md", ...agents.map((a) => `agents/${a}.md`)]) {
    const text = fs.readFileSync(path.join(PLUGIN, f), "utf8");
    for (const m of text.matchAll(/\$\{CLAUDE_(?:PLUGIN_ROOT|SKILL_DIR)\}\/([\w./-]+)/g)) assert.ok(fs.existsSync(path.join(PLUGIN, m[1])), `${f} names ${m[1]}`);
  }
  assert.match(fs.readFileSync(path.join(PLUGIN, "agents/finder.md"), "utf8"), /^model: haiku$/m);
});

test("a claim put together out of others names them in its record, and stands as long as they do", () => {
  const f = base(), page = Object.keys(f).find((k) => /^pages\/opening\/first/.test(k)), id = f[page].match(/^\[\^([^\]]+)\]:/m)[1];
  f[page] = f[page].replace(/^(- .*)$/m, "$1\n- Both together say more. #contract-review [^opening-90]") + `\n[^opening-90]: put together from ${id}, on 2026-12-28\n`;
  const of = (g) => [...check(folder(g)).problems.keys()].filter((k) => /quote|put together/.test(k));
  assert.deepEqual(of(f), []);
  f[page] = f[page].replace(`together from ${id}`, `together from ${id}, opening-77`);
  assert.deepEqual(of(f), ["Claim put together out of one that is gone"]);
});

// ---------- the base in use ----------

const claimsOf = (...list) => `# P\nx\n\n${list.map(([id, text]) => `- ${text} #limits [^${id}]`).join("\n")}\n\n${list.map(([id, , quote = "The frame limit is 16,384 bytes."]) => `[^${id}]: "${quote}" · Ann, 2026 · sources/a.example/x-1.txt`).join("\n")}\n`;

test("a figure the record doesn't show, a line that leans on another, a sheet too long, and a base nothing leads to are named", () => {
  const f = { ...base(), "pages/opening/second.md": claimsOf(["o-1", "It holds 16,384 bytes, or 16.4k as some say."], ["o-2", "That limit is 900 bytes."], ["o-3", "A frame holds sixteen thousand and 384."]), "criteria/limits.md": `# limits\n\n- **Is it?** ${"x".repeat(25000)} [First page](../pages/opening/first.md) opening-1\n` };
  f["index.md"] = f["index.md"].replace("## Occ", "- [Second](pages/opening/second.md): x\n\n## Occ");
  const dir = folder(f); run("compact", dir);
  const r = check(dir), p = r.problems;
  assert.deepEqual(p.get("Figure that the claim's record doesn't show"), ["pages/opening/second.md:4 16.4k", "pages/opening/second.md:5 900", "pages/opening/second.md:6 384"]);
  assert.deepEqual(p.get("Claim that leans on another line").map((l) => l.split(" ")[0]), ["pages/opening/second.md:4", "pages/opening/second.md:5"]);
  assert.equal(p.get("Sheet too long to be read each time").length, 1);
  assert.match(r.text, /Occasions without a sheet in criteria\/: write-client\./, r.text);
  assert.equal(p.get("Nothing leads an AI to this base"), undefined);
  fs.rmSync(path.join(dir, "AGENTS.md"));
  assert.equal(check(dir).problems.get("Nothing leads an AI to this base").length, 1);
  const repo = folder({ "AGENTS.md": "Before you plan: open know/x/index.md\n", ".git/HEAD": "x", "know/x/pages/a/p.md": claimsOf(["a-1", "Y."]) });
  assert.equal(check(path.join(repo, "know/x")).problems.get("Nothing leads an AI to this base"), undefined, "found from the repository's root");
});

test("find without Google goes by shared words, says so, and notes what was not there", () => {
  const f = { ...base(), "terms.md": "| Word | Also called | Means |\n|---|---|---|\n| maglock | electromagnet, 전자석 자물쇠 | m |\n",
    "pages/opening/second.md": claimsOf(["o-1", "Wire a maglock so that it opens when the power fails.", "opens when power fails"], ["o-2", "Players forget the first clue."], ["o-3", "문이 잠기면 안에서 열 수 있어야 한다."]) };
  const dir = folder(f), env = { ...process.env, GEMINI_API_KEY: "" };
  const go = (...a) => spawnSync(process.execPath, [PROGRAM, "find", dir, ...a], { encoding: "utf8", env }).stdout;
  const first = go("--for", "plan one", "An electromagnet on the exit", "문이 잠겨 안에서 못 연다", "zebra");
  assert.match(first, /^By shared words only/);
  assert.match(first, /## An electromagnet on the exit\n- Wire a maglock[^\n]*\n {4}"opens when power fails" · Ann, 2026\n {4}pages\/opening\/second\.md/);
  assert.match(first, /## 문이 잠겨 안에서 못 연다\n- 문이 잠기면/);
  assert.match(first, /## zebra\nNothing in the base speaks of this/);
  assert.match(go("--for", "plan one", "the maglock again"), /- Wire a maglock[^\n]*\(given before for this work\)\n {4}"/, "marked, and whole all the same");
  assert.match(go("--for", "plan two", "the maglock again"), /## the maglock again\n- Wire a maglock/, "another work starts anew");
  assert.match(go("--for", "plan one", "--no-log", "a maglock, only read"), /## a maglock, only read\n- Wire a maglock/, "asked by one who may only read");
  assert.match(go("--no-log", "--none", "only read, and none fits"), /^not noted/);
  const log = fs.readFileSync(path.join(dir, "use.tsv"), "utf8").trim().split("\n").map((l) => l.split("\t").slice(1));
  assert.ok(!log.some((l) => /only read/.test(l[1])), "and nothing of it is noted");
  assert.deepEqual([log[0], log[2]], [["plan one", "An electromagnet on the exit", "o-1"], ["plan one", "zebra", "-"]]);
  assert.match(check(dir).text, /Looked for while working, and not in the base \(1\)[^\n]*\n {2}"zebra" \(plan one\)/);
  fs.appendFileSync(path.join(dir, "pages/opening/second.md"), claimsOf(["o-9", "A zebra never fits."]));
  assert.match(go("--missing"), /## zebra\n- A zebra never fits/);
  assert.match(check(dir).text, /Looked for while working/, "by words nobody knows that it fits");
  assert.match(go("--for", "plan one", "--none", "the first clue is forgotten"), /noted as missing: 1/);
  assert.match(check(dir).text, /not in the base \(2\)/);
});

test("walk shows the base from its root, by title, and opens what the work was not given yet", () => {
  const dir = folder({ ...base(), "pages/index.md": "# Areas\n- [opening](opening/index.md): how things begin\n- [stage](stage/index.md) (another field): what actors know\n",
    "pages/opening/second.md": `# Doors\nWhat holds them.\n\n${claimsOf(["o-1", "Wire a maglock to fail open.", "fail open"], ["o-2", "Players forget the first clue."])}`,
    "pages/stage/one.md": claimsOf(["s-1", "Count the house."]) });
  const go = (...a) => run("walk", dir, ...a).stdout;
  assert.match(go(), /\nopening\/: how things begin\n {2}opening\/first\.md {2}First page \[1\]\n {2}opening\/second\.md {2}Doors \[2\]\n\nstage\/ \(another field\): what actors know\n/);
  assert.match(run("find", dir, "--for", "w", "the maglock").stdout, /\n\nWhat else the base holds, by title: walk <folder> --for "w"\s*$/);
  assert.match(go("--for", "w"), /Doors \[2, 1 given\]/); assert.match(go("--for", "another"), /Doors \[2\]/);
  assert.match(go("--for", "w", "opening"), /\n {2}opening\/second\.md {2}Doors: What holds them\. \[2, 1 given\]/);
  const page = go("--for", "w", "--no-log", "pages/opening/second.md", "stage/one", "nowhere");
  assert.match(page, /^## Doors \(pages\/opening\/second\.md\)\n- Wire a maglock to fail open\. \(given before\)\n- Players forget the first clue\.\n {4}"/);
  assert.match(page, /- Count the house\. \(another field\)/); assert.match(page, /No area or page "nowhere" here/);
  assert.match(go("--for", "w"), /Doors \[2, 1 given\]/, "--no-log leaves nothing");
  go("--for", "w", "opening/second.md");
  assert.match(go("--for", "w"), /Doors \[2, 2 given\]/);
  assert.doesNotMatch(check(dir).text, /Looked for while working/, "opening a page is no question without an answer");
  const many = folder({ ...base(), ...Object.fromEntries(Array.from({ length: 400 }, (_, i) => [`pages/a${i % 4}/page-number-${i}.md`, `# ${"A long title ".repeat(5)}${i}\n\n${claimsOf([`z-${i}`, `Claim ${i}.`])}`])) });
  const areas = run("walk", many).stdout;
  assert.match(areas, /name an area first/); assert.match(areas, /\na0\/ \(100 pages\) \[100\]\n/); assert.ok(areas.length < 2000, String(areas.length));
  const big = folder({ ...base(), "pages/opening/big.md": claimsOf(...Array.from({ length: 300 }, (_, i) => [`b-${i}`, `Claim ${i} ${"and more ".repeat(20)}.`])) });
  const one = run("walk", big, "--for", "w", "opening/big.md").stdout;
  assert.ok(one.length < 30000, String(one.length)); 
  const next = one.match(/the rest: (opening\/big\.md:(\d+))\s*$/); assert.ok(next, one.slice(-200));
  assert.match(run("walk", big, "--no-log", next[1]).stdout, new RegExp(`^## P [^\\n]*\\n- Claim ${next[2] - 1} `), "and goes on there, with no note of the first time");
  const loose = folder({ "pages/문.md": claimsOf(["d-1", "Alone."]), "pages/문/a.md": claimsOf(["d-2", "In the area."]) });
  assert.match(run("walk", loose, "(no area)").stdout, /문\.md/); assert.match(run("walk", loose, "문/").stdout, /문\/a\.md/); assert.match(run("walk", loose, "문.md").stdout, /Alone/);
  const other = path.join(loose, "..", `${path.basename(loose)}-other.txt`); fs.writeFileSync(other, "mine"); fs.rmSync(path.join(loose, "use.tsv")); fs.symlinkSync(other, path.join(loose, "use.tsv"));
  assert.match(run("walk", loose, "문.md").stdout, /Alone/); assert.equal(fs.readFileSync(other, "utf8"), "mine", "a link in somebody's base is not written through"); fs.rmSync(other);
});

test("what is found while working waits with the unchecked finds, its words held against the page", async () => {
  const server = http.createServer((q, s) => { s.writeHead(q.url === "/no" ? 403 : 200, { "content-type": "text/html" }); s.end(`<p>${"Long page of words. ".repeat(30)}</p><p>A lantern was too precious to touch.</p>`); });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const dir = folder(base()), at = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.match((await runAsync("note", dir, "--for", "plan one", "Testers left the lantern alone.", "A lantern was too precious to touch.", `${at}/a`, "Bo, 2026")).stdout, /^noted in finds\/_use\/plan-one\.md\n$/);
    assert.match((await runAsync("note", dir, "x", "never said", `${at}/a`)).stderr, /do not stand in/);
    assert.match((await runAsync("note", dir, "It is shut.", "shut", `${at}/no`)).stdout, /could not be saved/);
  } finally { server.close(); }
  const [x] = parseFinds(fs.readFileSync(path.join(dir, "finds/_use/plan-one.md"), "utf8"));
  assert.equal(x.state, "found"); assert.equal(x.sources.length, 1);
  await runAsync("compact", dir);
  const r = check(dir);
  assert.deepEqual([...r.problems], []);
  assert.match(r.text, /Brought in while using the base, and checked by nobody yet: 2 finds/);
  assert.match((await runAsync("find", dir, "the lantern nobody would touch")).stdout, /Testers left the lantern alone\. \(found while working; nobody has checked it\)\n {4}"A lantern was too precious to touch\." · Bo, 2026/);
});

test("with Google: nothing is sent before embed, only new claims after it, and the model may say that nothing fits", async () => {
  const seen = [];
  const server = http.createServer((q, s) => {
    let b = ""; q.on("data", (d) => (b += d)).on("end", () => {
      const ask = JSON.parse(b); seen.push([q.url.replace(/.*[/:]/, ""), ask, q.headers["x-goog-api-key"]]);
      const vec = (t) => Array.from({ length: 768 }, (_, i) => (t.toLowerCase().includes(["maglock", "clue", "zebra"][i]) ? 1 : 0.01));
      if (/batchEmbed/.test(q.url)) return s.end(JSON.stringify({ embeddings: ask.requests.map((r) => ({ values: vec(r.content.parts[0].text) })) }));
      if (!ask.questions.r) return s.end(JSON.stringify({ answers: Object.fromEntries(Object.entries(ask.questions).map(([q, { instructions }]) => [q, { noul: /forget/.test(instructions) && /clue/.test(ask.input) ? 0.9 : 0.1 }])) }));
      const c = ask.questions.r.criteria, hit = /zebra/.test(ask.input) ? "pnone" : "p000";
      s.end(JSON.stringify({ answers: { r: { probabilities: Object.fromEntries(Object.keys(c).map((k) => [k, k === hit ? 0.9 : 0.01])) } } }));
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const env = { ...process.env, no_proxy: "127.0.0.1", NO_PROXY: "127.0.0.1", GEMINI_API_KEY: "k-1", RESEARCH_GOOGLE: "", RESEARCH_GOOGLE_URL: `http://127.0.0.1:${server.address().port}` };
  const go = (...a) => new Promise((done) => execFile(process.execPath, [PROGRAM, ...a], { encoding: "utf8", env }, (e, stdout, stderr) => done(stdout + stderr)));
  const dir = folder({ ...base(), "pages/opening/second.md": claimsOf(["o-1", "Wire a maglock to fail open."], ["o-2", "Players forget the first clue."]) });
  try {
    await go("compact", dir); await go("find", dir, "the maglock");
    assert.match(await go("embed", dir), /RESEARCH_GOOGLE=yes/);
    assert.equal(seen.length, 0, "a key alone sends nothing");
    env.RESEARCH_GOOGLE = "yes";
    assert.match(await go("embed", dir), /3 claims, 3 of them sent/);
    fs.appendFileSync(path.join(dir, "pages/opening/second.md"), claimsOf(["o-3", "A third one."]));
    assert.match(await go("compact", dir), /4 claims, 1 of them sent/);
    const out = await go("find", dir, "a clue nobody recalls", "a zebra walks in");
    assert.match(out, /## a clue nobody recalls\n- Players forget the first clue\./);
    assert.match(out, /## a zebra walks in\nNothing in the base speaks of this/);
    const work = path.join(dir, "..", `${path.basename(dir)}-work.txt`), n = seen.length; fs.writeFileSync(work, "A room with one clue, told at the door.");
    assert.match(await go("find", dir, "--for", "w", "--work", work), /nothing was sent: .*RESEARCH_GOOGLE=whole/);
    assert.equal(seen.length, n, "a yes to sentences is none to the whole work");
    env.RESEARCH_GOOGLE = "whole";
    assert.match(await go("find", dir, "--for", "w", "--work", path.join(dir, "no-such-file")), /name the one file/);
    const spoke = await go("find", dir, "--for", "w", "--work", work);
    assert.match(spoke, /^Of 4 claims[^\n]*\n- Players forget the first clue\.\n/); assert.doesNotMatch(spoke, /maglock/);
    assert.match(await go("find", dir, "--for", "w", "a clue nobody recalls"), /\n- Players forget the first clue\. \(given today; who says it: pages\/[^\n]*\)/, "what the whole work brought is not told twice");
    assert.match(await go("find", dir, "--for", "w", "--work", work), /\n- Players forget the first clue\. \(given before for this work\)\n {4}"/, "a second reader gets it whole");
    fs.rmSync(work);
    assert.ok(seen.every(([, , k]) => k === "k-1"));
    server.close(); server.closeAllConnections();
    env.RESEARCH_GOOGLE = "";
    assert.match(await go("find", dir, "the maglock"), /^By shared words only \(asking by meaning goes through Google[^\n]*\n\n## the maglock\n- Wire a maglock/);
  } finally { server.close(); }
});

test("what find brings fits into what a tool shows, and a second look at the same work begins with the same claims", () => {
  const long = Array.from({ length: 60 }, (_, i) => [`o-${i + 1}`, `Paint wall ${i} ${"slowly and with care ".repeat(12)}.`, `paint ${"it ".repeat(90)}`]);
  const dir = folder({ ...base(), "pages/opening/second.md": claimsOf(...long, ["o-90", "Wire a maglock to fail open."]) }), go = (...a) => run("find", dir, "--for", "p", ...a).stdout;
  const spots = Array.from({ length: 300 }, (_, i) => `paint wall ${i} slowly`), all = go(...spots);
  assert.ok(all.length < 30000, String(all.length));
  assert.match(all, /Not shown, too much for once; ask again for the last \d+ spots, from "paint wall/);
  go("the maglock"); assert.match(go("the maglock"), /## the maglock\n- Wire a maglock[^\n]*\(given before for this work\)\n {4}"/);
  fs.rmSync(path.join(dir, "use.tsv")); fs.mkdirSync(path.join(dir, "use.tsv"));
  assert.match(run("find", dir, "the maglock").stdout + run("find", dir, "the maglock").stderr, /Wire a maglock/, "a base that can't be written to still answers");
});

test("a base carries its program, for whoever has no plugin", () => {
  const dir = folder(base()); run("compact", dir);
  const r = spawnSync(process.execPath, [path.join(dir, "research.mjs"), "find", dir, "frame"], { encoding: "utf8", env: { ...process.env, GEMINI_API_KEY: "" } });
  assert.match(r.stdout, /A frame may hold 16384 bytes/);
});
