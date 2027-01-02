#!/usr/bin/env node
// The one program of the recursive-deep-research plugin. Node only, nothing to install; pages are fetched with curl (in
// Windows, macOS and Linux) because it follows the machine's proxy and certificates, and PDFs are read with pdftotext
// where it exists.
//   save <folder> <url>...                    the original of each page (compressed, untouched) and its whole text,
//                                             under <folder>/sources/<host>/. Saved today: not fetched again. Saved
//                                             earlier: fetched, and when it says something else now, that is a file of
//                                             its own. A saved file is never written over.
//                                             finds/addresses.txt keeps the address of each, for when sources/ is lost
//   save <folder> --file <path> [<url>]       the same for a file already on this machine
//   check <folder> [<finds file>]             what is wrong in the folder, or in one finds file; reports, changes and
//                                             fails nothing
//   compact <folder>                          brief/ from pages/: one line a claim, no records: all of it in
//                                             brief/all.md, and by use. Puts a copy of this program into the base, for
//                                             whoever consults it without the plugin
//   find <folder> [--for <work>] "<spot>"...  what the base has on each spot of a piece of work: a few claims, with who
//                                             says them. use.tsv notes what was given for which work and what was not
//                                             there; --none "<spot>" notes that none of what came fits, --missing asks
//                                             again for all that was not there; --no-log leaves nothing behind, for one
//                                             who may only read
//   find <folder> [--for <work>] --work <file>  the other way round: holds every claim against the whole text of the
//                                             work, and brings those that speak to something in it, asked about or not.
//                                             Needs RESEARCH_GOOGLE=whole (see embed): the whole text goes to Google
//   walk <folder> [--for <work>] [<area or page>...]  the base by its branches: every area with the titles of its
//                                             pages, how many claims each holds and how many of them this work was given;
//                                             an area: its pages with a line on each; a page: its claims, those this
//                                             work was given before without their record. --no-log as with find. Sends
//                                             nothing out
//   note <folder> [--for <work>] "<what it says>" "<their exact words>" <url> ["<who, when>"]
//                                             something found elsewhere while working: saves the page, sees that the words
//                                             stand in it, and lays it with the finds nobody has checked yet
//   embed <folder>                            lets find go by meaning, with Google's models: sends every claim there, and
//                                             from then on each spot. Needs GEMINI_API_KEY and RESEARCH_GOOGLE=yes, which
//                                             whoever's words are sent has agreed to: a base passes from hand to hand, and
//                                             a key may be there for something else. Without both nothing is sent, and find
//                                             goes by shared words. RESEARCH_GOOGLE=whole lets find --work send the whole
//                                             text of a work too
//   leads <folder>                            all the leads nobody has followed; check shows the first of them
//   export <folder> <to>                      map.md, answer.md and calc/ of a temporary folder, put where they last: a
//                                             web address in place of each saved source, no links into what stays behind
// Forms of the files: SKILL.md (map), agents/finder.md (finds) and base.md (pages, criteria) beside this folder.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { createHash } from "node:crypto";
import { execFile, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const MADE = "<!-- made by compact from pages/; change the page, not this -->";
const MAX_LINES = 200, MAX_ROWS = 50, SHOWN = 10, LEADS_SHOWN = 25, SEVERAL = 3;
// What is read whole each time the work is done; and what can be opened at once, in bytes.
const MAX_SHEET = 6_000, MAX_OPEN = 90_000;
// Roughly what a model reads: four letters a token, and seven for ten signs of a writing that isn't Latin.
const tokens = (t) => { const other = (t.match(/[^\x00-\u024f]/g) ?? []).length; return Math.round((t.length - other) / 4 + other * 0.7); };
// Where finds lie that somebody brought while using the base.
const USE = "_use";
const slash = (p) => p.split(path.sep).join("/");
const read = (f) => fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
const today = () => new Date().toISOString().slice(0, 10);

// ---------- save ----------

const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", middot: "·", bull: "•", copy: "©", reg: "®", trade: "™", laquo: "«", raquo: "»", times: "×", deg: "°", eacute: "é", egrave: "è", agrave: "à", ccedil: "ç", uuml: "ü", ouml: "ö", auml: "ä", szlig: "ß", ntilde: "ñ", shy: "", zwnj: "", zwj: "" };
const codePoint = (n) => (n > 0 && n <= 0x10ffff && !(n >= 0xd800 && n <= 0xdfff) ? String.fromCodePoint(n) : "");
export const decodeEntities = (s) => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (all, hex, dec, name) =>
  hex ? codePoint(parseInt(hex, 16)) : dec ? codePoint(Number(dec)) : NAMED[name] ?? NAMED[name.toLowerCase()] ?? all);

// The whole text, menus included: what to leave out is not for a program to guess.
export function htmlToText(html) {
  const title = decodeEntities((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
  const text = decodeEntities(html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|svg|template|head)\b[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/\s+/g, " ")
    .replace(/<(?:br|hr)\b[^>]*>|<\/?(?:p|div|section|article|header|footer|nav|main|aside|h[1-6]|ul|ol|li|dl|dt|dd|table|tr|blockquote|pre|figure|figcaption|form|details|summary)\b[^>]*>/gi, "\n")
    .replace(/<\/t[dh]\s*>/gi, " | ")
    .replace(/<[^>]+>/g, ""));
  return { title, text: tidy(text) };
}
const tidy = (s) => s.replace(/[^\S\n]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/\n{2,}/g, "\n").trim();

export function decodeBytes(buf, type = "") {
  const head = buf.subarray(0, 4096).toString("latin1");
  const name = type.match(/charset=["']?([\w-]+)/i)?.[1] ?? head.match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1] ?? "utf-8";
  try { return new TextDecoder(name).decode(buf); } catch { return new TextDecoder("utf-8").decode(buf); }
}

// A file name a person can read, one per address, short enough for Windows.
export function sourceName(url) {
  const u = new URL(url);
  let tail = `${u.pathname}${u.search}`;
  try { tail = decodeURIComponent(tail); } catch { /* keep it encoded */ }
  tail = tail.replace(/\.(html?|php|aspx?|pdf)$/i, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(-50).replace(/^-+/, "") || "home";
  return `${u.hostname.replace(/^www\./, "").replace(/[^a-z0-9.-]/gi, "-")}/${tail}-${createHash("sha256").update(url).digest("hex").slice(0, 8)}`;
}

const curl = (url, out) => new Promise((done) => {
  execFile("curl", ["-q", "-sSL", "--compressed", "--proto", "=http,https", "--proto-redir", "=http,https", "--connect-timeout", "15", "-m", "90", "--max-filesize", "60000000",
    "-o", out, "-w", "%{http_code}\\n%{content_type}\\n%{url_effective}", "--", url], { encoding: "utf8" }, (err, stdout, stderr) => {
    const [status = "", type = "", final = ""] = (stdout || "").split("\n");
    done({ status: Number(status), type, final, error: err ? (stderr || err.message).trim().split("\n").pop() : "" });
  });
});

// In reading order, not as laid out: two columns side by side would run every sentence into its neighbour.
function pdfText(file) {
  const r = spawnSync("pdftotext", ["-enc", "UTF-8", file, "-"], { encoding: "utf8", maxBuffer: 1 << 28 });
  if (r.error?.code === "ENOENT") throw new Error("this machine has no pdftotext (poppler), so no PDF can be read here: save the page or HTML version of the same text");
  return r.status === 0 ? r.stdout.replace(/\f/g, "\n").replace(/[^\S\n]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim() : null;
}

const sha8 = (b) => createHash("sha256").update(b).digest("hex").slice(0, 8);
const body = (t) => t.replace(/^[\s\S]*?\n---\n/, "");
const savedOn = (f) => read(f).match(/^saved: (.*)$/m)?.[1] ?? "";

// The copies of one address, the newest last.
function versions(folder, name) {
  const base = path.join(folder, "sources", ...name.split("/")), dir = path.dirname(base), b = path.basename(base);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f === `${b}.txt` || (f.startsWith(`${b}-`) && /^-[0-9a-f]{8}\.txt$/.test(f.slice(b.length)))).map((f) => path.join(dir, f))
    .sort((x, y) => savedOn(x).localeCompare(savedOn(y)) || fs.statSync(x).mtimeMs - fs.statSync(y).mtimeMs);
}

// Whether a text already under this name was taken from another original: one address may turn from a web page into a PDF.
const otherText = (b, ext) => fs.existsSync(`${b}.txt`) && read(`${b}.txt`).match(/^original: (.*)$/m)?.[1] !== path.basename(b) + ext;

// Puts an original where nothing else lies: two finders may save one address at once. Returns the path without its ending.
function place(base, ext, bytes) {
  for (const b of [base, `${base}-${sha8(bytes)}`]) {
    if (otherText(b, ext)) continue;
    try { fs.writeFileSync(b + ext, bytes, { flag: "wx" }); return b; } catch (e) { if (e.code !== "EEXIST") throw e; }
    if (fs.readFileSync(b + ext).equals(bytes)) return b;
  }
  throw new Error("two different files under one name");
}

// A refusal or an error that came with the answer "200", known by how a short page begins. Longer ones are for the reader.
const REFUSAL = /^\W*(access (is )?denied|just a moment|attention required|are you (a )?(human|robot)|robot check|(security|browser) (check|verification)|verif(y|ying) (that )?you|(please )?enable (javascript|cookies)|request (blocked|rejected)|too many requests|service unavailable|(error )?(403|404|429|50[0-4])\b|(page |file )?not found|page (cannot|can't) be found|접근(이|을)? ?(차단|거부|제한)|페이지를 찾을 수 없|요청하신 페이지|アクセスが(拒否|制限)|ページが見つかりません)/i;
const refused = (title, text) => text.length < 3000 && (REFUSAL.test(title) || REFUSAL.test(text));

// Writes the original and its text; returns the line for the reader.
function store(folder, name, url, buf, { type = "", final = "", from = "" } = {}) {
  let base = path.join(folder, "sources", ...name.split("/"));
  const old = versions(folder, name).pop();
  fs.mkdirSync(path.dirname(base), { recursive: true });
  const isPdf = buf.subarray(0, 5).toString("latin1") === "%PDF-" || /application\/pdf/i.test(type);
  const kind = (type || from).toLowerCase();
  let ext, bytes = buf, title = "", text = null;
  if (isPdf) ext = ".pdf";
  else if (!buf.subarray(0, 8192).includes(0) || /charset=utf-16/.test(kind)) {
    ext = ".gz"; bytes = zlib.gzipSync(buf);
    const t = decodeBytes(buf, type);
    if (/html/.test(kind) || /^\s*<(!doctype html|html)/i.test(t)) ({ title, text } = htmlToText(t)); else text = t.trim();
  } else ext = path.extname(from || new URL(url).pathname) || ".bin";
  const same = (t) => old && t !== null && body(read(old)) === `${t}\n`;
  const have = () => `HAVE     ${slash(path.relative(folder, old))} (saved ${savedOn(old)}; it says the same today)`;
  // Nothing of these is kept: what lies in sources/ is what somebody may quote.
  if (text !== null && refused(title, text)) throw new Error(`a refusal or an error page: "${(title || text).replace(/\s+/g, " ").slice(0, 100)}"`);
  if (text !== null && text.length < 200) return `NO TEXT  ${url}\n  only ${text.length} characters came, not saved: probably drawn by a script, or a refusal${text ? `: "${text.replace(/\s+/g, " ").slice(0, 120)}"` : ""}`;
  if (same(text)) return have();
  base = place(base, ext, bytes);
  const raw = base + ext, where = slash(path.relative(folder, raw));
  if (isPdf) text = pdfText(raw);
  if (text === null || text.length < 200) return `NO TEXT  ${url}\n  saved as ${where}, in which this program finds ${text === null ? "no text it can read" : `only ${text.length} characters`}`;
  const head = [`address: ${url}`, ...(final && final !== url ? [`came from: ${final}`] : []), `saved: ${today()}`, ...(title ? [`title: ${title}`] : []), `original: ${path.basename(raw)}`];
  try { fs.writeFileSync(`${base}.txt`, `${head.join("\n")}\n---\n${text}\n`, { flag: "wx" }); } catch (e) { if (e.code !== "EEXIST" || otherText(base, ext)) throw e; }
  // Beside the finds, which are kept where sources/ is too heavy to be.
  fs.mkdirSync(path.join(folder, "finds"), { recursive: true });
  fs.appendFileSync(path.join(folder, "finds", "addresses.txt"), `${slash(path.relative(folder, `${base}.txt`))}\t${url}\t${today()}\n`);
  return `SAVED    ${slash(path.relative(folder, `${base}.txt`))} (${text.length} characters${title ? `, "${title.slice(0, 100)}"` : ""}${old ? `; it says something else than ${path.basename(old)} of ${savedOn(old)}, which stays` : ""})`;
}

async function save(folder, args) {
  const at = args.indexOf("--file");
  fs.mkdirSync(folder, { recursive: true });
  if (at >= 0) {
    const file = args[at + 1];
    if (!file) throw new Error("--file needs a path");
    const rest = args.filter((a, i) => i !== at && i !== at + 1);
    const buf = fs.readFileSync(file), url = rest[0] ?? "";
    const name = url ? sourceName(url) : `files/${path.basename(file, path.extname(file)).replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 60) || "file"}-${sha8(buf)}`;
    return [store(folder, name, url || `file ${path.basename(file)}`, buf, { from: path.extname(file) })];
  }
  const urls = [...new Set(args)];
  if (!urls.length) throw new Error("no address given");
  const out = new Array(urls.length), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "research-"));
  let next = 0;
  const work = async () => {
    for (let i = next++; i < urls.length; i = next++) {
      const url = urls[i];
      if (!/^https?:\/\/[^\s]+$/i.test(url) || !URL.canParse(url)) { out[i] = `BLOCKED  ${url}\n  not a web address`; continue; }
      const name = sourceName(url), old = versions(folder, name).pop();
      if (old && savedOn(old) === today()) { out[i] = `HAVE     ${slash(path.relative(folder, old))} (saved today)`; continue; }
      const f = path.join(tmp, String(i)), r = await curl(url, f);
      try {
        if (r.error || r.status >= 400 || !fs.existsSync(f)) throw new Error(r.status >= 400 ? `the site answered ${r.status}` : r.error || "nothing came");
        out[i] = store(folder, name, url, fs.readFileSync(f), r);
      } catch (e) { out[i] = `BLOCKED  ${url}\n  ${e.message}${old ? `\n  an older copy is there: ${slash(path.relative(folder, old))} (saved ${savedOn(old)})` : ""}`; }
    }
  };
  await Promise.all(Array.from({ length: Math.min(6, urls.length) }, work));
  fs.rmSync(tmp, { recursive: true, force: true });
  return out;
}

// ---------- reading what the agents wrote ----------

// Only letters and figures count in a quote, whatever marks and breaks lie between, but a number keeps what makes it that
// number: its sign, point, comma, percent, and what parts it from the next (kept as characters of the private use area).
const KEPT = { "-": "\uE001", ".": "\uE002", ",": "\uE003", ":": "\uE004", "/": "\uE005", " ": "\uE006", "%": "\uE007", "<": "\uE008", ">": "\uE009", "≤": "\uE00A", "≥": "\uE00B", "±": "\uE00C" };
const BETWEEN = /[^\p{L}\p{N}\uE000-\uE0FF]+/gu;
const spaced = (s) => decodeEntities(s).normalize("NFKC").toLowerCase().replace(/[\u2010-\u2015\u2212]/g, "-")
  .replace(/(?<=\d)[^\p{L}\p{N}%]+(?=\d)/gu, (m) => (/\s-$/.test(m) ? KEPT[" "] + KEPT["-"] : /\s/.test(m) && !/^\s*-\s*$/.test(m) ? KEPT[" "] : [...m].filter((c) => "-.,:/".includes(c)).map((c) => KEPT[c]).join("") || KEPT[" "]))
  .replace(/(?<![\p{L}\p{N}\uE000-\uE0FF])-(?=\.?\d)/gu, KEPT["-"]).replace(/([<>≤≥±])\s*(?=\d)/g, (m, c) => KEPT[c]).replace(/(?<=\d)\s*%/g, KEPT["%"])
;
const bare = (s) => spaced(s).replace(BETWEEN, "");
// The same, with the places where a word begins or ends.
function words(s) {
  const at = new Set([0]);
  let text = "", from = 0;
  const all = spaced(s);
  for (const m of all.matchAll(BETWEEN)) { text += all.slice(from, m.index); at.add(text.length); from = m.index + m[0].length; }
  text += all.slice(from);
  return { text, at: at.add(text.length) };
}
// Writing that parts its words with spaces; Korean hangs its endings on the word, so there only the beginning counts.
const BEGINS = /^[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Hangul}]/u, ENDS = /[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}]$/u;
const SOURCE = /sources\/[^\s·)\]"'`]+?\.txt/g;

// A quote stands in a source when its words do, in order; "…" or "[...]" marks a cut, and each part has to be there.
export const quoteIn = (quote, sourceText) => standsIn(quote, words(sourceText));
function standsIn(quote, { text: hay, at }) {
  const inWord = (i, end) => !at.has(i) && /\p{L}/u.test(hay[i - 1]) && /\p{L}/u.test(hay[i]) && (end ? ENDS.test(hay.slice(0, i).slice(-1)) : BEGINS.test(hay[i]));
  let from = 0;
  for (const part of quote.split(/\[?(?:…|\.{3,})\]?/).map(bare).filter(Boolean)) {
    // Not from the middle of a word or a number, nor to it: "approved" does not stand in "disapproved", nor "2%" in "12%".
    let i = hay.indexOf(part, from);
    while (i >= 0 && (inWord(i) || inWord(i + part.length, true) || (/^\d/.test(part) && /[\d\uE001-\uE003\uE008-\uE00C]/.test(hay[i - 1] ?? "")) || (/\d$/.test(part) && /[\d\uE002\uE003\uE007]/.test(hay[i + part.length] ?? "")))) i = hay.indexOf(part, i + 1);
    if (i < 0) return false;
    from = i + part.length;
  }
  return true;
}

export function parseFinds(text) {
  const finds = [], lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^- \[(found|checked|wrong|filed|cut)\b:?\s*([^\]]*)\]\s*(.*)$/i);
    if (!m) continue;
    const f = { state: m[1].toLowerCase(), note: m[2].trim(), claim: m[3].trim(), quotes: [], sources: [], own: [], who: [], unsaved: "", line: i + 1 };
    let q = null;
    for (i++; i < lines.length && !/^(- |#)/.test(lines[i]); i++) {
      const quote = lines[i].match(/^\s*>\s?(.*)$/);
      if (quote) { if (q === null) { q = f.quotes.length; f.quotes.push(quote[1]); } else f.quotes[q] += `\n${quote[1]}`; continue; }
      q = null;
      const here = lines[i].match(SOURCE) ?? [];
      f.sources.push(...here);
      if (here.length && f.quotes.length) (f.own[f.quotes.length - 1] ??= []).push(...here);
      if (f.quotes.length && /\s·\s/.test(lines[i])) f.who[f.quotes.length - 1] ??= lines[i].slice(lines[i].indexOf("·") + 1).trim();
      f.unsaved ||= lines[i].match(/https?:\/\/[^\s<>]+/)?.[0] ?? "";
    }
    if (f.sources.length) f.unsaved = "";
    i--;
    finds.push(f);
  }
  return finds;
}

// Addresses in running text: a bracket belongs to one only when it was opened in it.
const addressesIn = (t) => (t.match(/https?:\/\/[^\s<>"”]+/g) ?? []).map((u) => { let v = u; for (;;) { const w = v.replace(/[.,:;]+$/, ""), x = w.endsWith(")") && w.split("(").length < w.split(")").length ? w.slice(0, -1) : w; if (x === v) return v; v = x; } });

// What a finder met on the way: a name in quotation marks, an address when there is one, then why.
export function parseLeads(text) {
  const part = text.match(/^## (?:Leads|Met on the way)[^\n]*\n([\s\S]*?)(?=^##? |^Ended because:|(?![\s\S]))/m)?.[1] ?? "";
  return part.split("\n").map((l) => l.match(/^\s*(?:[-*+]|\d+[.)])\s+(.*)$/)?.[1]).filter(Boolean).map((l) => {
    // One line may give a thing under several names: "reset fail" / "mis-set": why.
    const head = l.match(/^(?:["“”][^"“”]+["“”]|[^"“”])*?(?=\s*(?:<?https?:|:\s|$))/)?.[0] ?? l, names = [...head.matchAll(/["“”]([^"“”]+)["“”]/g)].map((m) => m[1].trim()).filter(bare);
    if (!names.length) names.push(head.replace(/\(.*$/, "").replace(/\*/g, "").trim());
    return { name: names.join(" / "), names, url: addressesIn(l)[0] ?? "", why: l.slice(head.length).replace(/^.*?:\s+/, "").trim() };
  }).filter((l) => bare(l.name));
}

export function parsePage(text) {
  const claims = [], records = new Map(), items = [];
  let title = "", cur = null, item = null;
  text.split("\n").forEach((line, i) => {
    if (!title && line.startsWith("# ")) title = line.slice(2).trim();
    const rec = line.match(/^\[\^([^\]]+)\]:\s*(.*)$/);
    if (rec) { item = null; cur = rec[1]; records.set(cur, records.has(cur) ? { ...records.get(cur), twice: true } : { text: rec[2], line: i + 1 }); return; }
    if (cur && /^\s+\S/.test(line)) { records.get(cur).text += `\n${line.trim()}`; return; }
    if (line.trim()) cur = null;
    // A claim may run on over lines, up to an empty one, a heading or the next claim.
    if (/^- /.test(line)) items.push(item = { text: line.slice(2), line: i + 1 });
    else if (!line.trim() || /^#/.test(line)) item = null;
    else if (item) item.text += ` ${line.trim()}`;
  });
  for (const x of items) {
    const ids = [...x.text.matchAll(/\[\^([^\]]+)\]/g)].map((m) => m[1]);
    if (!ids.length) continue;
    // Its uses are the tags right before the first record; any other "#word" belongs to the sentence.
    const said = x.text.slice(0, x.text.indexOf("[^")), tags = said.match(/(?:\s+#(?=[\p{N}_-]*\p{L})[\p{L}\p{N}][\p{L}\p{N}_-]*)+\s*$/u)?.[0] ?? "";
    claims.push({ ids, uses: tags.split("#").map((t) => t.trim()).filter(Boolean), line: x.line,
      text: `${said.slice(0, said.length - tags.length)} ${x.text.slice(said.length)}`.replace(/\s*\[\^[^\]]+\]/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim() });
  }
  return { title, claims, records, items };
}

const recordQuotes = (rec) => [...rec.matchAll(/["“](.+?)["”]\s*(?=·)([\s\S]*?)(?=\n\s*["“]|["“][^"“”\n]+["”]\s*·|$)/g)].map((m) => ({ quote: m[1], sources: m[2].match(SOURCE) ?? [], who: (m[2].match(/^·\s*([^,·]+)/)?.[1] ?? "").trim().toLowerCase() }));
// How many people say it: one who says it in three places is one, and so are "S. Nicholson", "Nicholson" and "Scott Nicholson".
const onePerson = (a, b) => { const [x, y] = [a, b].map((n) => n.split(/[^\p{L}\p{N}]+/u).filter(Boolean)).sort((p, q) => p.length - q.length); return x.every((w) => y.some((v) => v === w || (w.length === 1 && v.startsWith(w)) || (v.length === 1 && w.startsWith(v)))) && x.some((w) => w.length > 1 && y.includes(w)); };
function speakers(claim, records) {
  const all = [...new Set(claim.ids.flatMap((id) => recordQuotes(records.get(id)?.text ?? "").map((q) => q.who)).filter(Boolean))].sort((a, b) => b.length - a.length);
  return all.filter((w, i) => !all.slice(0, i).some((v) => onePerson(v, w))).length;
}

function files(dir, ok = (n) => n.endsWith(".md")) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((d) => (d.isDirectory() ? files(path.join(dir, d.name), ok) : ok(d.name) ? [path.join(dir, d.name)] : []));
}

// The next round starts from what this one met. Nobody keeps a list of it. A lead counts as followed when its page was
// saved, when somebody searched for its words or was sent out with them, or when the map rules it out. That a finder or the
// map only speaks of it, or asks about it, follows nothing. What came of a search is for the lead to see.
function openLeads(folder, findFiles, map) {
  const section = (t, name) => t.match(new RegExp(`^## ${name}[^\\n]*\\n([\\s\\S]*?)(?=^#|^Ended because:|(?![\\s\\S]))`, "m"))?.[1] ?? "";
  const mapFile = path.join(folder, "map.md"), addresses = path.join(folder, "finds", "addresses.txt"), written = map === null ? 0 : fs.statSync(mapFile).mtimeMs;
  const texts = findFiles.filter((f) => fs.existsSync(f)).map((f) => ({ name: slash(path.relative(path.join(folder, "finds"), f)), t: read(f), at: fs.statSync(f).mtimeMs })).sort((a, b) => b.at - a.at);
  // What was put into a search box: the words in quotation marks before the colon, or all that stands before it.
  const asked = (t) => section(t, "Searched").split("\n").map((l) => { const said = l.split(/:\s/)[0]; return [...said.matchAll(/["“”](.+?)["“”]/g)].map((m) => m[1]).join("\n") || said; }).join("\n");
  const cells = (map ?? "").split("\n").filter((l) => /^\|/.test(l)).slice(2).map((l) => l.split("|")).flatMap((c) => [/not visited/i.test(c[2] ?? "") ? "" : c[1] ?? "", ...(c[4] ?? "").split(/["“”]/)]);
  // Each search by itself: "escape" and "room design" together never asked for an escape room.
  const seen = [...cells, ...section(map ?? "", "Out of scope").split("\n"), ...texts.flatMap(({ t }) => [t.match(/^# .*$/m)?.[0] ?? "", ...asked(t).split("\n")])].filter((l) => l.trim()).map(words);
  const saved = new Set(fs.existsSync(addresses) ? read(addresses).split("\n").map((l) => sameAddress(l.split("\t")[1] ?? "")).filter(Boolean) : []);
  const refused = new Set(texts.flatMap(({ t }) => addressesIn(section(t, "Blocked")).map(sameAddress)));
  const leads = new Map();
  // An answer's map carries what was still open when its folder went.
  if (map !== null) texts.push({ name: "map.md", t: map, at: 0 });
  for (const { name, t, at } of texts) for (const l of parseLeads(t)) {
    const k = bare(l.name), was = leads.get(k) ?? { ...l, names: [...l.names], by: new Set(), urls: new Map(), isNew: at > written };
    was.by.add(name); if (l.url) was.urls.set(sameAddress(l.url), l.url);
    leads.set(k, was);
  }
  // The same thing named in two lines, once alone and once among others.
  for (const [k, l] of leads) for (const [j, m] of leads) if (k !== j && l.names.length === 1 && m.names.length > 1 && m.names.some((n) => bare(n) === k)) { l.by.forEach((b) => m.by.add(b)); l.urls.forEach((v, u) => m.urls.set(u, v)); leads.delete(k); break; }
  const untouched = [...leads.values()].filter((l) => !l.names.some((n) => seen.some((t) => standsIn(n, t)))).map((l) => ({ ...l, left: [...l.urls].filter(([u]) => !saved.has(u)) })).filter((l) => !l.urls.size || l.left.length);
  const shut = (l) => l.left.length > 0 && l.left.every(([u]) => refused.has(u)), turn = new Map();
  // Those met more than once first; then a turn for each finds file, the newest first, so that none hides the others.
  for (const l of untouched) { const f = [...l.by][0]; l.turn = turn.get(f) ?? 0; turn.set(f, l.turn + 1); }
  const order = untouched.sort((a, b) => b.by.size - a.by.size || a.turn - b.turn);
  return { leads, open: order.filter((l) => !shut(l)), blocked: order.filter(shut) };
}
const showLeads = (list) => list.map((l) => `  ${l.by.size > 1 ? `${l.by.size}x ` : ""}"${l.name.slice(0, 90)}"${l.left[0] ? ` ${l.left[0][1]}` : ""}: ${l.why.slice(0, 110)} (${[...l.by][0]})`);

// ---------- check ----------

export function check(folder, only) {
  const problems = new Map(), rel = (f) => slash(path.relative(folder, f));
  const add = (kind, what) => problems.set(kind, [...(problems.get(kind) ?? []), what]);
  const cache = new Map();
  const source = (s) => {
    if (!cache.has(s)) { const f = path.join(folder, ...s.split("/")); cache.set(s, fs.existsSync(f) ? words(body(read(f))) : null); }
    return cache.get(s);
  };
  let quotesRead = 0, pagesRead = 0, unsaved = 0, counted = [];
  const namedIn = new Map();
  const testQuote = (quote, sources, at) => {
    quotesRead++;
    if (!bare(quote)) { add("Empty quote", at); return; }
    const texts = [...new Set(sources)].map((s) => { if (source(s) === null) add("Source file missing", `${at}: ${s}`); return source(s); }).filter((t) => t !== null);
    // One sentence over several lines, or a sentence a line.
    const missing = !texts.length || texts.some((t) => standsIn(quote, t)) ? [] : quote.split("\n").filter((l) => !texts.some((t) => standsIn(l, t)));
    if (missing.length) add("Quote not found in its source", `${at}: "${missing[0].slice(0, 90)}"`);
  };

  const findFiles = only ? [path.resolve(only)] : files(path.join(folder, "finds"));
  const states = new Map(), STATES = ["found", "checked", "wrong", "filed", "cut"];
  const mapFile = path.join(folder, "map.md"), map = fs.existsSync(mapFile) ? read(mapFile) : null;
  for (const f of findFiles) {
    if (!fs.existsSync(f)) { add("File missing", rel(f)); continue; }
    const text = read(f), finds = parseFinds(text), parts = rel(f).split("/"), area = parts.length > 2 ? parts[1] : "(no area)";
    if (!states.has(area)) states.set(area, Object.fromEntries(STATES.map((s) => [s, 0])));
    for (const x of finds) {
      states.get(area)[x.state]++;
      const at = `${rel(f)}:${x.line}`;
      // An address counts as one source, whichever of its copies is named, and also when it could not be saved.
      for (const s of [...x.sources.map((s) => s.replace(/(-[0-9a-f]{8})-[0-9a-f]{8}\.txt$/, "$1.txt")), ...(URL.canParse(x.unsaved) ? [`sources/${sourceName(x.unsaved)}.txt`] : [])]) namedIn.set(s, (namedIn.get(s) ?? new Set()).add(f));
      if (x.unsaved && x.quotes.length && !["checked", "filed"].includes(x.state)) unsaved++;
      else if (!x.quotes.length || !x.sources.length) add("Find without a quote and a saved source", at);
      else x.quotes.forEach((q, i) => testQuote(q, x.own[i] ?? x.sources, at));
      if ((x.state === "wrong" || x.state === "cut" || x.state === "filed") && !x.note) add(`[${x.state}] without ${x.state === "filed" ? "its claim" : "a reason"}`, at);
    }
    if (!finds.length && !/^Ended because:/m.test(text)) add("Finds file with no finds and no reason it ended", rel(f));
    if (!only && map !== null) {
      if (area === USE) { /* brought in between rounds; counted below */ } else if (area.startsWith("_") ? !map.includes(rel(f)) : !new RegExp(`finds/${area.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}_-])`, "u").test(map)) add("Finds the map does not name", area.startsWith("_") ? rel(f) : `finds/${area}`);
      else if (fs.statSync(f).mtimeMs > fs.statSync(mapFile).mtimeMs + 60_000) add("Finds changed after the map was last written", rel(f));
    }
  }

  let leads = new Map(), open = [], blocked = [], noSheet = [];
  if (!only) ({ leads, open, blocked } = openLeads(folder, findFiles, map));

  if (!only) {
    if (map === null) add("File missing", "map.md");
    else {
      const rows = map.split("\n").filter((l) => /^\|/.test(l)).slice(2);
      rows.forEach((r) => { if (!/\d{4}-\d{2}-\d{2}/.test(r) && !/not visited/i.test(r)) add("Map row without a date", r.split("|")[1].trim()); });
      if (rows.length > MAX_ROWS) add("Too long to open whole", `map.md: ${rows.length} areas; group them one level below`);
      if (map.split("\n").length > MAX_LINES) add("Too long to open whole", `map.md: ${map.split("\n").length} lines`);
    }

    // What the answer rests on: it names the saved sources, and a find from each has been checked. In a base it may
    // name pages instead, whose claims are looked at below.
    const answer = path.join(folder, "answer.md"), all = findFiles.flatMap((f) => parseFinds(read(f)).map((x) => ({ ...x, at: `${rel(f)}:${x.line}`, area: rel(f).split("/")[1] })));
    if (fs.existsSync(answer)) {
      const named = [...new Set(read(answer).match(SOURCE) ?? [])];
      if (!named.length && !links(answer).some(([l]) => rel(l).startsWith("pages/") && path.basename(l) !== "index.md")) add("Answer that names no saved source", "answer.md");
      // Words the answer quotes, which stand in finds that nobody checked.
      const quoted = [...read(answer).matchAll(/["“]([^"“”\n]{8,}?)["”]/g)].map((m) => m[1]).filter((q) => q.length >= 25 || q.trim().split(/\s+/).length > 2);
      for (const q of quoted) { const of = all.filter((x) => x.quotes.some((y) => quoteIn(q, y))); if (of.length && !of.some((x) => x.state === "checked" || x.state === "filed")) add("Answer quotes what nobody checked", `"${q.slice(0, 60)}": ${of.map((x) => x.at).join(", ")}`); }
      // Words in quotation marks beside a saved source stand in it, or in another one named there.
      for (const l of read(answer).split("\n")) {
        const beside = [...new Set(l.match(SOURCE) ?? [])].map(source).filter((t) => t !== null);
        if (beside.length) for (const q of quoted) if (["\"", "“"].some((m) => l.includes(m + q)) && !beside.some((t) => standsIn(q, t))) add("Answer's quote not found in the source beside it", `"${q.slice(0, 60)}"`);
      }
      for (const s of named) {
        const of = all.filter((x) => x.sources.includes(s));
        if (!of.some((x) => x.state === "checked" || x.state === "filed")) add("Answer rests on what nobody checked", `${s}: ${of.map((x) => x.at).join(", ") || "in no find"}`);
        for (const x of of) if (x.state === "wrong") add("Answer names a source of which a find was wrong; see that it doesn't say so too", `${s}: ${x.at}`);
      }
    }

    const pages = files(path.join(folder, "pages")), claimAt = new Map(), filed = new Set();
    const isIndex = (f) => path.basename(f) === "index.md", bySource = new Map(), used = new Map(), joined = [];
    for (const x of all) for (const s of new Set(x.sources)) bySource.set(s, [...(bySource.get(s) ?? []), x]);
    const indexes = [path.join(folder, "index.md"), ...pages.filter(isIndex)].filter((f) => fs.existsSync(f));
    const listed = new Set(indexes.flatMap((f) => links(f).map(([l]) => l)));
    for (const f of pages.filter((p) => !isIndex(p))) {
      pagesRead++;
      const text = read(f), { claims, records, items } = parsePage(text), n = text.split("\n").length;
      if (n > MAX_LINES) add("Too long to open whole", `${rel(f)}: ${n} lines`);
      if (!listed.has(f)) add("Page in no index", rel(f));
      for (const c of claims) {
        for (const id of c.ids) {
          if (!records.has(id)) add("Claim without its record", `${rel(f)}:${c.line} [^${id}]`);
          if (cutHas(folder, id)) add("Claim number that was cut", `${id}: ${rel(f)}:${c.line}`);
          if (claimAt.has(id)) add("Claim number used twice", `${id}: ${claimAt.get(id)} and ${rel(f)}:${c.line}`); else claimAt.set(id, `${rel(f)}:${c.line}`);
        }
        if (!c.uses.length) add("Claim without a use", `${rel(f)}:${c.line}`);
        for (const u of new Set(c.uses)) used.set(u, (used.get(u) ?? 0) + 1);
        // The refiner had the source open and may write more than the record shows.
        const said = c.ids.map((id) => records.get(id)?.text ?? "").join(" "), extra = notShown(c.text, said);
        if (extra.length && !/^put together from/im.test(said)) add("Figure that the claim's record doesn't show", `${rel(f)}:${c.line} ${extra.join(", ")}`);
        if (LEANS.test(c.text)) add("Claim that leans on another line", `${rel(f)}:${c.line} "${c.text.slice(0, 60)}"`);
      }
      for (const x of items) if (!/\[\^/.test(x.text) && !/^\[[^\]]+\]\(/.test(x.text)) add("Claim without its record", `${rel(f)}:${x.line}`);
      for (const [id, r] of records) {
        if (r.twice) add("Record given twice", `${rel(f)} [^${id}]`);
        if (!claims.some((c) => c.ids.includes(id))) add("Record no claim uses", `${rel(f)} [^${id}]`);
        const quotes = recordQuotes(r.text);
        // A claim put together out of others has no words of anybody's; its record names those it rests on.
        const parts = quotes.length ? [] : [...r.text.matchAll(/(?<![\p{L}\p{N}_/.-])(?=[\p{N}_-]*\p{L})[\p{L}\p{N}][\p{L}\p{N}_-]*-\d+(?![\p{L}\p{N}_-])/gu)].map((m) => m[0]);
        if (parts.length) joined.push([`${rel(f)}:${r.line} [^${id}]`, parts, id]);
        else if (!quotes.length) add("Record without a quote", `${rel(f)}:${r.line} [^${id}]`);
        for (const q of quotes) if (q.sources.length) {
          testQuote(q.quote, q.sources, `${rel(f)}:${r.line}`);
          const of = q.sources.flatMap((s) => bySource.get(s) ?? []).filter((x) => x.quotes.some((y) => quoteIn(q.quote, y) || quoteIn(y, q.quote)));
          if (of.length && of.every((x) => x.state === "found" || x.state === "wrong")) add("Record rests on a find nobody checked", `${rel(f)}:${r.line} [^${id}]: ${of.map((x) => `${x.at} [${x.state}]`).join(", ")}`);
        } else add("Record without a saved source", `${rel(f)}:${r.line} [^${id}]`);
      }
    }
    for (const [at, parts] of joined) for (const id of new Set(parts)) if (!claimAt.has(id)) add("Claim put together out of one that is gone", `${at} ${id}`);
    // At the bottom of it stands somebody's words, not the claim itself.
    const made = new Map(joined.map(([, parts, id]) => [id, parts]));
    const rests = (id, way = new Set()) => (!made.has(id) ? claimAt.has(id) : !way.has(id) && made.get(id).some((p) => rests(p, new Set([...way, id]))));
    for (const [at, parts, id] of joined) if (parts.every((p) => claimAt.has(p)) && !rests(id)) add("Claim put together out of nothing but itself", at);
    const criteria = files(path.join(folder, "criteria"));
    // Beside the sheets, criteria/tried/ says how each did on finished work.
    const isTried = (f) => path.basename(path.dirname(f)) === "tried";
    for (const f of criteria.filter((c) => !isTried(c))) {
      // A question an AI judges by rests on claims that stand. Its claims' numbers stand last in it.
      const lines = read(f).split("\n"), items = [];
      let item = null;
      lines.forEach((l, i) => { if (/^(?:[-*+]|\d+[.)]) /.test(l)) items.push(item = { text: l, line: i + 1 }); else if (!l.trim() || /^#/.test(l)) item = null; else if (item) item.text += ` ${l.trim()}`; if (/^## Tried on/i.test(l)) lines.tried ??= i + 1; });
      for (const x of items.filter((y) => !lines.tried || y.line < lines.tried)) {
        const ids = x.text.match(/(?:[\p{L}\p{N}][\p{L}\p{N}_-]*-\d+(?:[\s,;.]+|$))+$/u)?.[0].split(/[\s,;.]+/).filter(Boolean) ?? [];
        if (!ids.length) add("Criterion that rests on no claim", `${rel(f)}:${x.line}`);
        for (const id of ids) if (!claimAt.has(id)) add("Criterion rests on a claim that is gone", `${rel(f)}:${x.line} ${id}`);
      }
      const n = tokens(lines.join("\n"));
      if (n > MAX_SHEET) add("Sheet too long to be read each time", `${rel(f)}: about ${n} tokens; keep it under ${MAX_SHEET}`);
      if (!listed.has(f)) add("Sheet in no index", rel(f));
    }
    for (const f of findFiles) for (const x of parseFinds(read(f))) if (x.state === "filed") x.note.split(/[\s,]+/).filter(Boolean).forEach((id) => { filed.add(id); if (!claimAt.has(id) && !cutHas(folder, id)) add("Find filed under a claim that is on no page", `${rel(f)}:${x.line} ${id}`); });
    for (const f of [...indexes, ...pages, ...criteria, mapFile, path.join(folder, "answer.md")].filter((p) => fs.existsSync(p))) for (const [l, part] of links(f)) if (!fs.existsSync(l)) add("Dead link", `${rel(f)} -> ${rel(l)}`); else if (part && l.endsWith(".md") && !headings(l).has(part)) add("Dead link", `${rel(f)} -> ${rel(l)}#${part}`);
    for (const f of indexes) { const n = read(f).split("\n").filter((l) => /\]\(/.test(l)).length; if (n > MAX_ROWS) add("Too long to open whole", `${rel(f)}: ${n} entries`); }
    // Tags that nobody agreed on part what belongs together.
    const index = path.join(folder, "index.md"), occasions = fs.existsSync(index) ? read(index).match(/^## Occasions[^\n]*\n([\s\S]*?)(?=^##? |(?![\s\S]))/m)?.[1] : null;
    if (used.size && occasions == null) add("No list of occasions", "index.md has no \"## Occasions\"");
    const agreed = new Set([...(occasions ?? "").matchAll(/^\s*[-*] \[?[`#]*([\p{L}\p{N}][\p{L}\p{N}_-]*)/gmu)].map((m) => m[1]));
    if (occasions != null) for (const [u, n] of used) if (!agreed.has(u)) add("Use that is not among the occasions of index.md", `#${u}: ${n} claims`);
    if (used.size) counted = [...new Set([...agreed, ...used.keys()])].map((u) => `${u} ${used.get(u) ?? 0}`);
    const sheets = new Set(criteria.filter((f) => !isTried(f)).map((f) => path.basename(f, ".md")));
    noSheet = [...agreed].filter((u) => !sheets.has(u));
    if (pages.some((p) => !isIndex(p))) {
      // An AI told only "review this" doesn't think of a base; the line it reads anyway has to name the work.
      if (!pointer(folder)) add("Nothing leads an AI to this base", "no AGENTS.md or CLAUDE.md above it names its index.md (base.md, \"Whoever works from it\")");
      const want = briefs(folder), have = files(path.join(folder, "brief"));
      // What lies ready as an example is used when a sheet was tried on it.
      const tried = new Set(criteria.flatMap((f) => links(f).map(([l]) => rel(l))));
      for (const x of all) if (x.state === "checked" && !tried.has(x.at.replace(/:\d+$/, ""))) add("Checked find that is in no page yet", x.at);
      for (const [f, t] of want) if (path.basename(f) !== "all.md" && Buffer.byteLength(t) > MAX_OPEN) add("Too long to open whole", `${rel(f)}: ${Buffer.byteLength(t)} bytes; split that use, or the area`);
      if (have.length !== want.size || have.some((f) => want.get(f) !== read(f))) add("brief/ is behind pages/", "run compact");
    }
  }

  const out = [];
  if (states.size) {
    out.push(`| Finds in | ${STATES.join(" | ")} |`, `|---|${STATES.map(() => "---|").join("")}`);
    for (const [a, s] of states) out.push(`| ${a} | ${STATES.map((k) => s[k]).join(" | ")} |`);
    out.push("");
  }
  // How much was looked at: "nothing wrong" over nothing read is no result.
  const found = [...states.values()].reduce((n, s) => n + STATES.reduce((m, k) => m + s[k], 0), 0);
  out.push(`Read: ${findFiles.length} finds files, ${found} finds, ${quotesRead} quotes${only ? "" : `, ${pagesRead} pages`}.${found || pagesRead ? "" : " NOTHING TO CHECK: is this the right folder, and are the finds in the form a finder writes?"}`);
  if (unsaved) out.push(`Read but not saved: ${unsaved} finds, whose quotes nobody can check. An answer that uses one says so.`);
  if (counted.length) out.push(`Claims by use: ${counted.join(", ")}.`);
  if (noSheet.length) out.push(`Occasions without a sheet in criteria/: ${noSheet.join(", ")}.`);
  const shelf = states.get(USE)?.found ?? 0;
  if (shelf && !only) out.push(`Brought in while using the base, and checked by nobody yet: ${shelf} finds in finds/${USE}/.`);
  const apart = only ? [] : [...fieldsOf(folder)];
  if (apart.length) out.push(`Areas marked as another field's: ${apart.map(([a, f]) => `${a} (${f})`).join(", ")}.`);
  const gone = only ? [] : missing(folder);
  if (gone.length) out.push(`Looked for while working, and not in the base (${gone.length}); once something was dug, ask again with: find <folder> --missing`, ...gone.slice(-LEADS_SHOWN).map((r) => `  "${r.spot.slice(0, 160)}"${r.work ? ` (${r.work})` : ""}`));
  // One source brought by many finders is one voice, however often it comes.
  const often = [...namedIn].map(([s, fs]) => [s, fs.size]).filter(([, n]) => n >= 4 && n * 4 >= findFiles.length).sort((a, b) => b[1] - a[1]).slice(0, 5);
  if (often.length) out.push("One source in many finds files, which is one voice:", ...often.map(([s, n]) => `  ${s}: ${n} of ${findFiles.length}`));
  const fresh = open.filter((l) => l.isNew).length, shut = blocked.length ? `, ${blocked.length} blocked` : "";
  if (only && findFiles[0] && fs.existsSync(findFiles[0])) out.push(`Leads read in this file: ${parseLeads(read(findFiles[0])).length}.`);
  if (open.length) out.push(`Leads: ${leads.size} met, ${open.length} that nobody has saved, searched for or ruled out${fresh && map !== null ? ` (${fresh} from finds newer than the map)` : ""}${shut}.${open.length > LEADS_SHOWN ? ` The first ${LEADS_SHOWN}; all of them with: leads <folder>` : ""}`, ...showLeads(open.slice(0, LEADS_SHOWN)));
  else if (leads.size) out.push(`Leads: ${leads.size} met, none left untouched${shut}.`);
  if (!problems.size && (found || pagesRead)) out.push("Nothing wrong found.");
  for (const [kind, list] of problems) out.push(`${kind} (${list.length})`, ...list.slice(0, SHOWN).map((x) => `  ${x}`), ...(list.length > SHOWN ? [`  ... and ${list.length - SHOWN} more`] : []));
  return { text: out.join("\n"), problems };
}

// Figures by their digits, however they are written: "10,000", "10 000" and "$10k" are one, and "fifteen" is 15.
const NUMBERS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, hundred: 100, half: 50, third: 33, quarter: 25 };
const LARGE = "(?:\\s?(?:k|m|bn|thousand|million|billion|hundred|천|만|억|万|千|亿)(?![a-z]))?";
const figures = (t) => [...t.normalize("NFKC").matchAll(new RegExp(`\\d+(?:[.,]\\d+| \\d{3}(?!\\d))*${LARGE}`, "gi"))].map(([all]) => { const f = all.match(/^[\d., ]*\d/)[0], n = (/^\d{1,3}(\.\d{3})+$/.test(f) ? f : f.replace(/(\.\d*?)0+$/, "$1")).replace(/\D/g, "").replace(/^0+(?=.)/, ""); return { all, n, large: all.length > f.length }; });
function notShown(claim, rec) {
  const has = [...figures(rec), ...[...rec.toLowerCase().matchAll(/[a-z]+/g)].filter((m) => NUMBERS[m[0]]).map((m) => ({ n: String(NUMBERS[m[0]]) }))], bareOf = (n) => n.replace(/0+$/, "");
  // The same digits; or the same but for zeros where one side writes "k" or "million"; or rounded in the fourth place.
  const same = (x, y) => x.n === y.n || ((x.large || y.large) && bareOf(x.n) === bareOf(y.n)) || (x.n.length > 3 && x.n.length === y.n.length && x.n.slice(0, 3) === y.n.slice(0, 3));
  return [...new Set(figures(claim).filter((x) => !has.some((y) => same(x, y))).map((x) => x.all.trim()))];
}
// Words that point to a line which isn't there where the claim is read by itself.
const LEANS = /^(That|These|Those|Such|It|They|He|She) |\b(see|described|named|mentioned|result|said) (above|below)\b|^(이것|그것|이런|그런|이는|위의|앞의)\s/;

// The line in the instructions every session reads, from the base up to the repository's root.
function pointer(folder) {
  for (let d = path.resolve(folder), n = 0; n < 9; d = path.dirname(d), n++) {
    const at = slash(path.relative(d, path.join(path.resolve(folder), "index.md")));
    if (["AGENTS.md", "CLAUDE.md", "GEMINI.md", ".claude/CLAUDE.md"].some((f) => fs.existsSync(path.join(d, f)) && read(path.join(d, f)).includes(at))) return true;
    if (fs.existsSync(path.join(d, ".git")) || path.dirname(d) === d) return false;
  }
  return false;
}

// The host is written either way; a path is not. On arXiv the abstract, the PDF and the page are one paper.
const sameAddress = (u) => u.trim().replace(/^https?:\/\/(www\.)?/i, "").replace(/#.*$/, "").replace(/\/+$/, "").replace(/^[^/?]+/, (h) => h.toLowerCase()).replace(/^arxiv\.org\/(?:abs|pdf|html)\/(.+?)(?:v\d+)?(?:\.pdf)?$/, "arxiv.org/$1");

// The numbers a line of cut.md begins with; one it only speaks of still stands.
const cutHas = (folder, id) => { const f = path.join(folder, "cut.md"); return fs.existsSync(f) && read(f).split("\n").some((l) => (l.match(/^[\s*|`[^-]*((?:[\p{L}\p{N}][\p{L}\p{N}_-]*-\d+[\s,;`*\]]*(?:and\s+)?)+)/u)?.[1].match(/[\p{L}\p{N}][\p{L}\p{N}_-]*-\d+/gu) ?? []).includes(id)); };

// Each link to a file beside it: the file, and the heading in it when one is named.
function links(file) {
  return [...read(file).matchAll(/\]\((?!https?:|mailto:)<?([^)>\s]+)>?\)/g)].map((m) => {
    let p = m[1];
    try { p = decodeURIComponent(p); } catch { /* as written */ }
    const [f, part = ""] = p.split("#");
    return [f ? path.resolve(path.dirname(file), f) : file, part.toLowerCase()];
  });
}
// Headings as GitHub names them in a link.
const headings = (file) => new Set([...read(file).matchAll(/^#+ +(.+?)\s*$/gm)].map((m) => m[1].toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-")));

// ---------- compact ----------

// Of many headings, the first of each area.
const areasOf = (heads) => heads.filter(([l], i) => !l.startsWith("## ") || !heads[i - 1]?.[0].startsWith("## ") || heads[i - 1][0].split("/")[1] !== l.split("/")[1]).map(([l, n]) => [l.startsWith("## ") ? `## ${l.split("/")[1]}/` : l, n]);

// The areas that the index marks as of another field: "(wider field)", "(another field)".
const fieldsOf = (folder) => new Map(["index.md", "pages/index.md"].map((f) => path.join(folder, f)).filter((f) => fs.existsSync(f)).flatMap((f) => [...read(f).matchAll(/\]\((?:pages\/)?([^/)]+)\/[^)]*\)\s*\(([^)]*\bfield)\)/g)]).map((m) => [m[1], m[2]]));
const pageFiles = (folder) => files(path.join(folder, "pages")).filter((f) => path.basename(f) !== "index.md");

function briefs(folder) {
  const out = new Map(), uses = new Map(), root = path.join(folder, "pages"), whole = [], fields = fieldsOf(folder);
  for (const f of pageFiles(folder)) {
    const { claims, records } = parsePage(read(f)), r = slash(path.relative(root, f));
    if (!claims.length) continue;
    for (const c of claims) c.several = speakers(c, records) >= SEVERAL;
    whole.push([r, claims]);
    for (const c of claims) for (const u of new Set(c.uses)) {
      if (!uses.has(u)) uses.set(u, new Map());
      uses.get(u).set(r, [...(uses.get(u).get(r) ?? []), c]);
    }
  }
  const by = path.join(folder, "brief", "by-use"), field = (r) => fields.get(r.split("/")[0]);
  // The subject's own areas first, and each of another field under its name: what holds there may not hold here.
  // What three people or more say on their own is marked, without a number: the field takes it as known.
  const list = (pages) => [...pages].sort(([a], [b]) => (field(a) ? 1 : 0) - (field(b) ? 1 : 0)).map(([r, l]) => `\n## pages/${r}${field(r) ? ` (${field(r)})` : ""}\n${l.map((c) => `- ${c.text}${c.several ? " (several say so)" : ""}`).join("\n")}\n`).join("");
  if (whole.length) {
    // Long as it gets: it begins with where each part stands, so that nobody has to open all of it.
    const text = list(whole), heads = text.split("\n").map((l, i) => [l, i + 1]).filter(([l]) => /^#/.test(l)), shown = heads.length > MAX_ROWS ? areasOf(heads) : heads;
    out.set(path.join(folder, "brief", "all.md"), `${MADE}\n# Every claim, a line each\n\n${shown.map(([l, n]) => `- line ${n + shown.length + 3}: ${l.replace(/^#+ (pages\/)?/, "")}`).join("\n")}\n${text}`);
  }
  // One file an occasion; past what can be opened at once, one an area of it, and the occasion's own file only names those.
  for (const [u, byPage] of [...uses].sort(([a], [b]) => a.localeCompare(b))) {
    const all = list(byPage);
    if (Buffer.byteLength(all) <= MAX_OPEN) { out.set(path.join(by, `${u}.md`), `${MADE}\n# ${u}\n${all}`); continue; }
    const areas = new Map();
    for (const [r, l] of byPage) { const a = r.includes("/") ? r.split("/")[0] : "other"; areas.set(a, [...(areas.get(a) ?? []), [r, l]]); }
    out.set(path.join(by, `${u}.md`), `${MADE}\n# ${u}\n${[...areas].map(([a, l]) => `- [${a}](${u}/${a}.md): ${l.reduce((n, [, c]) => n + c.length, 0)} claims`).join("\n")}\n`);
    for (const [a, l] of areas) out.set(path.join(by, u, `${a}.md`), `${MADE}\n# ${u}: ${a}\n${list(l)}`);
  }
  return out;
}

async function compact(folder) {
  const want = briefs(folder), full = files(path.join(folder, "pages")).reduce((n, f) => n + read(f).length, 0), all = path.join(folder, "brief", "all.md");
  let gone = 0;
  for (const f of files(path.join(folder, "brief"))) if (!want.has(f)) {
    if (!read(f).startsWith(MADE)) { console.log(`left alone, not made by this program: ${slash(path.relative(folder, f))}`); continue; }
    fs.rmSync(f); gone++;
    for (let d = path.dirname(f); !fs.readdirSync(d).length; d = path.dirname(d)) fs.rmdirSync(d);
  }
  for (const [f, text] of want) {
    if (fs.existsSync(f) && !read(f).startsWith(MADE)) { console.log(`left alone, not made by this program: ${slash(path.relative(folder, f))}`); continue; }
    fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text);
  }
  const me = fileURLToPath(import.meta.url), copy = path.join(folder, "research.mjs");
  if (want.size && path.resolve(me) !== path.resolve(copy)) { if (!fs.existsSync(copy) || read(copy).startsWith(read(me).slice(0, 60))) fs.copyFileSync(me, copy); else console.log("left alone, not this program: research.mjs"); }
  const out = `${want.size} files in brief/${gone ? `, ${gone} old ones removed` : ""}: ${full} characters of pages in ${want.has(all) ? want.get(all).length : 0}`;
  if (!fs.existsSync(vectorFiles(folder)[1])) return out;
  try { return `${out}\n${await embed(folder)}`; } catch (e) { return `${out}\nfind goes by the older vectors for now: ${e.message}`; }
}

// ---------- find: what the base has on one spot of a piece of work ----------

// Below LEAST the model's choice was no longer of use in the trial.
const LEAST = 0.005, GIVEN = 4, LEAST_GIVEN = 2, NEW = 2, MAX_SHOWN = 24_000, BY_WORDS = 6, SPEAKING = 25, WHOLE = "(the whole work)", OPENED = "(opened) ", NO_AREA = "(no area)", MAX_WORK = 400_000, PIECE = 60_000, CANDIDATES = 100, SIZE = 768, CUT = 400;
const useFile = (folder) => path.join(folder, "use.tsv"), flat = (s) => s.replace(/\s+/g, " ").trim();
// One line a spot: day, work, spot, what was given ("-" when nothing there spoke of it).
const uses = (folder) => { try { return fs.statSync(useFile(folder)).isFile() ? read(useFile(folder)) : ""; } catch { return ""; } };
// The answer is worth more than the note of it: a base nobody may write to still answers. A link is left alone: a base
// that came from somebody else would have it write into another file.
const noted = (folder, rows) => { try { if (fs.lstatSync(useFile(folder), { throwIfNoEntry: false })?.isSymbolicLink()) return false; fs.appendFileSync(useFile(folder), rows.map((r) => `${r.join("\t")}\n`).join("")); return true; } catch { return false; } };
const usage = (folder) => uses(folder).split("\n").filter(Boolean).map((l) => l.split("\t")).map(([day, work = "", spot = "", ids = ""]) => ({ day, work, spot, ids: ids.split(" ").filter((i) => i && i !== "-"), none: ids === "-" }));
// The last word on a spot counts: asked again after a round, it may be there now.
const missing = (folder) => [...new Map(usage(folder).map((r) => [bare(r.spot), r])).values()].filter((r) => r.none);

// Every claim with its record, and what was brought in while working and lies unchecked.
function known(folder) {
  const root = path.join(folder, "pages"), fields = fieldsOf(folder), out = [];
  for (const f of pageFiles(folder)) {
    const { title, claims, records } = parsePage(read(f)), r = slash(path.relative(root, f));
    for (const c of claims) out.push({ id: c.ids[0], text: c.text, rec: c.ids.map((id) => records.get(id)?.text ?? "").join("\n"), page: `pages/${r}`, title, field: fields.get(r.split("/")[0]) ?? "" });
  }
  for (const f of files(path.join(folder, "finds", USE))) for (const x of parseFinds(read(f))) if (x.state === "found" || x.state === "checked") {
    out.push({ id: `${slash(path.relative(folder, f))}:${x.line}`, text: x.claim, rec: x.quotes.map((q, i) => `"${flat(q)}" · ${(x.who[i] ?? "").split("·")[0].trim()}`).join("\n"), page: slash(path.relative(folder, f)), title: "", field: "", shelf: x.state === "found" });
  }
  return out;
}

const vectorFiles = (folder) => ["vectors.bin", "vectors.txt"].map((f) => path.join(folder, "brief", f));
const forVector = (k) => `title: none | text: ${k.text}\n${k.rec.replace(SOURCE, "").slice(0, CUT)}`;
function vectors(folder) {
  const [bin, txt] = vectorFiles(folder);
  if (!fs.existsSync(bin) || !fs.existsSync(txt)) return new Map();
  const all = fs.readFileSync(bin), names = read(txt).split("\n").filter(Boolean);
  if (all.length !== names.length * SIZE) return new Map(); // cut short: embed makes them anew
  return new Map(names.map((h, i) => [h, new Int8Array(all.buffer, all.byteOffset + i * SIZE, SIZE)]));
}

// Google, over curl like everything else here. The key goes in by the standard input, where no list of programs shows it.
async function google(what, body) {
  const key = process.env.GEMINI_API_KEY;
  if (!key || !["yes", "whole"].includes(process.env.RESEARCH_GOOGLE)) throw new Error("asking by meaning goes through Google, with GEMINI_API_KEY and RESEARCH_GOOGLE=yes in the environment, once the user has agreed to what is sent");
  // The tests' own server, and nothing further away: the key goes along.
  const base = process.env.RESEARCH_GOOGLE_URL || "https://generativelanguage.googleapis.com/v1beta";
  if (process.env.RESEARCH_GOOGLE_URL && !/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(base)) throw new Error("RESEARCH_GOOGLE_URL is for a server on this machine only");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "research-")), f = path.join(dir, "ask.json");
  fs.writeFileSync(f, JSON.stringify(body));
  try {
    for (let t = 1; ; t++) {
      const { out, err } = await new Promise((done) => {
        const p = execFile("curl", ["-q", "-sS", "--config", "-", "-m", "90", "-H", "Content-Type: application/json", "--data-binary", `@${f}`, "-w", "\n%{http_code}", `${base}/${what}`], { encoding: "utf8", maxBuffer: 1 << 28 }, (e, o, s) => done({ out: o ?? "", err: e ? flat(s || e.message) : "" }));
        p.stdin.on("error", () => {}); p.stdin.end(`header = "x-goog-api-key: ${key}"\n`);
      });
      const at = out.lastIndexOf("\n"), status = Number(out.slice(at + 1));
      if (status === 200) return JSON.parse(out.slice(0, at));
      if (t < 5 && (!status || status === 429 || status >= 500)) { await new Promise((r) => setTimeout(r, 700 * 2 ** t)); continue; }
      let said = err;
      try { said = JSON.parse(out.slice(0, at)).error.message; } catch { /* as it came */ }
      throw new Error(`Google answered ${status || "nothing"}: ${flat(said).slice(0, 200)}`);
    }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
async function toVectors(texts) {
  const out = [];
  for (let i = 0; i < texts.length; i += 100) {
    const r = await google("models/gemini-embedding-2:batchEmbedContents", { requests: texts.slice(i, i + 100).map((text) => ({ model: "models/gemini-embedding-2", content: { parts: [{ text }] }, output_dimensionality: SIZE })) });
    // One byte a number keeps the order they come in, and a base's vectors small.
    for (const { values } of r.embeddings) { const m = Math.max(...values.map(Math.abs)) || 1; out.push(Int8Array.from(values, (x) => Math.round((x / m) * 127))); }
  }
  return out;
}
const cosine = (a, b) => { let s = 0, x = 0, y = 0; for (let i = 0; i < SIZE; i++) { s += a[i] * b[i]; x += a[i] * a[i]; y += b[i] * b[i]; } return s / (Math.sqrt(x * y) || 1); };

async function embed(folder) {
  const all = known(folder).filter((k) => !k.page.startsWith("finds/")).map(forVector), have = vectors(folder), name = (t) => createHash("sha256").update(t).digest("hex").slice(0, 16);
  const fresh = [...new Map(all.map((t) => [name(t), t])).entries()].filter(([h]) => !have.has(h));
  if (!all.length) throw new Error("no claims in pages/ yet");
  const made = fresh.length ? await toVectors(fresh.map(([, t]) => t)) : [];
  fresh.forEach(([h], i) => have.set(h, made[i]));
  const keep = [...new Set(all.map(name))], [bin, txt] = vectorFiles(folder);
  fs.mkdirSync(path.dirname(bin), { recursive: true });
  fs.writeFileSync(bin, Buffer.concat(keep.map((h) => Buffer.from(have.get(h)))));
  fs.writeFileSync(txt, `${keep.join("\n")}\n`);
  return `find goes by meaning: ${keep.length} claims, ${fresh.length} of them sent to Google now (${fresh.reduce((n, [, t]) => n + t.length, 0)} characters)`;
}

const ASK = "Which passage would serve best whoever is working on this very spot, whether judging it or deciding what to do there: speaks of the same situation, or the reason behind it, and says what happened or what to do?";
const NONE = "None of these: no passage speaks of this spot's situation or of the reason behind it.";
async function byMeaning(folder, all, spots) {
  const have = vectors(folder), name = (t) => createHash("sha256").update(t).digest("hex").slice(0, 16), of = all.map((k) => have.get(name(forVector(k))));
  const worded = byWords(folder, all, spots), asked = await toVectors(spots.map((s) => `task: search result | query: ${s}`));
  return Promise.all(spots.map(async (spot, n) => {
    const near = all.map((k, i) => [i, of[i] ? cosine(asked[n], of[i]) : -1]).filter(([, c]) => c >= 0).sort((a, b) => b[1] - a[1]).slice(0, CANDIDATES);
    // What has no vector (brought in while working, or written since) comes beside them, the nearest by its words.
    near.push(...worded[n].order.filter((i) => !of[i]).slice(0, 20).map((i) => [i, 0]));
    // In the order they came, which the model leans on when two serve alike; "none" last.
    const criteria = Object.fromEntries([...near.map(([i], k) => [`p${String(k).padStart(3, "0")}`, all[i].text.slice(0, CUT)]), ["pnone", NONE]]);
    const { probabilities: p } = (await google("decisions", { model: "gemini-decision-2", input: `spot: ${spot}`, questions: { r: { type: "choice", instructions: ASK, criteria } } })).answers.r;
    const none = p.pnone ?? 0;
    return { none: none > 0.5, order: near.map(([i], k) => [i, p[`p${String(k).padStart(3, "0")}`] ?? 0]).sort((a, b) => b[1] - a[1]).filter(([, p], k) => !k || p >= LEAST).map(([i]) => i) };
  }));
}

// The other way round: every claim is held against the whole work, so that what nobody thought to ask about comes too.
const SPEAKS = "Is there a part of this work that this claim speaks to, so that whoever knows it would judge or make that part differently, or would know why it is right? Claim: ";
async function speaking(all, text) {
  const pieces = [];
  for (let i = 0, end; i < text.length; i = end) {
    end = Math.min(i + PIECE, text.length);
    // Cut between two lines where there is one near, and never through a sign that takes two places.
    if (end < text.length) { const line = text.lastIndexOf("\n", end - 1) + 1; end = line > i + PIECE * 0.8 ? line : /[\ud800-\udbff]/.test(text[end - 1]) ? end - 1 : end; }
    pieces.push(text.slice(i, end));
  }
  const p = all.map(() => 0), calls = pieces.flatMap((piece) => Array.from({ length: Math.ceil(all.length / 100) }, (_, n) => [piece, n * 100]));
  await Promise.all(Array.from({ length: 10 }, async () => {
    for (let c; (c = calls.shift());) {
      const [piece, from] = c, some = all.slice(from, from + 100);
      const { answers } = await google("decisions", { model: "gemini-decision-2", input: `A piece of work that somebody is judging or about to make${pieces.length > 1 ? ", one part of it" : ""}:\n\n${piece}`, questions: Object.fromEntries(some.map((k, n) => [`q${n}`, { type: "noul", instructions: SPEAKS + k.text.slice(0, CUT) }])) });
      some.forEach((_, n) => { p[from + n] = Math.max(p[from + n], answers[`q${n}`]?.noul ?? 0); });
    }
  }));
  return all.map((_, i) => i).filter((i) => p[i] >= 0.5).sort((a, b) => p[b] - p[a]);
}

// Without Google: words that both have, rare ones for more. Writing without spaces between words, and Korean, whose
// endings hang on the word, goes by pairs of letters.
const terms = (t) => [...t.normalize("NFKC").toLowerCase().matchAll(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+|[\p{L}\p{N}]+/gu)].flatMap(([w]) => (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(w) ? (w.length < 3 ? [w] : [...w].slice(1).map((c, i) => w[i] + c)) : w.length < 3 ? [] : [w.replace(/(?:ies|es|s|ing|ed|ly)$/, "").replace(/(.)\1$/, "$1")]));
function byWords(folder, all, spots) {
  const docs = all.map((k) => { const n = new Map(); for (const w of [...terms(k.text), ...terms(k.text), ...terms(k.title), ...terms(k.rec.replace(SOURCE, ""))]) n.set(w, (n.get(w) ?? 0) + 1); return n; });
  const size = docs.map((d) => [...d.values()].reduce((a, b) => a + b, 0)), mean = size.reduce((a, b) => a + b, 0) / (size.length || 1), df = new Map();
  for (const d of docs) for (const w of d.keys()) df.set(w, (df.get(w) ?? 0) + 1);
  const f = path.join(folder, "terms.md"), rows = fs.existsSync(f) ? read(f).split("\n").filter((l) => /^\|/.test(l)).slice(2).map((l) => l.split("|").slice(1, 3).flatMap((c) => c.split(/[,;()]/)).map((s) => s.trim()).filter((s) => bare(s).length > 1)) : [];
  return spots.map((spot) => {
    const at = words(spot), more = rows.filter((r) => r.some((n) => standsIn(n, at))).flat(), ask = new Map();
    for (const w of terms(more.join(" "))) ask.set(w, 0.5);
    for (const w of terms(spot)) ask.set(w, 1);
    const score = docs.map((d, i) => [...ask].reduce((s, [w, v]) => { const n = d.get(w); return n ? s + v * Math.log(1 + (docs.length - df.get(w) + 0.5) / (df.get(w) + 0.5)) * (n * 2.2) / (n + 1.2 * (0.25 + 0.75 * size[i] / mean)) : s; }, 0));
    const least = Math.max(...score) / 3, order = score.map((s, i) => [i, s]).filter(([, s]) => s > 0 && s >= least).sort((a, b) => b[1] - a[1]).map(([i]) => i);
    return { none: !order.length, order };
  });
}

const speaker = (l) => bare((l.split(/\s+·\s+/)[1] ?? "").split(",")[0]);
// Who says it, in what words: as much as a remark needs, the rest is on the page.
const shownClaim = (k) => `- ${k.text}${k.field ? ` (${k.field})` : ""}${k.shelf ? " (found while working; nobody has checked it)" : ""}`;
const saidBy = (rec) => (/^put together from/i.test(rec) ? "    (nobody's words: put together here from several claims)" : rec.split("\n").filter((l, n, a) => !n || (n === 1 && speaker(l) !== speaker(a[0]))).map((l, n) => {
  const [quote, ...rest] = l.split(/\s+·\s+/), who = rest.filter((r) => !/^(sources|finds)\//.test(r)).join(" · ");
  return `    ${n ? "also" : quote.length > 220 ? `${quote.slice(0, 220)}…"` : quote}${who ? ` · ${who.slice(0, 160)}` : ""}`;
}).join("\n"));

async function find(folder, given) {
  // For whoever may only read (an agent sent to review, say): it leaves nothing behind.
  const quiet = given.includes("--no-log"), args = given.filter((a) => a !== "--no-log");
  const at = args.indexOf("--for"), work = at >= 0 ? flat(args[at + 1] ?? "") : "", rest = args.filter((a, i) => at < 0 || (i !== at && i !== at + 1));
  const write = (rows) => noted(folder, rows);
  if (rest[0] === "--none") { const spots = rest.slice(1).map(flat).filter(Boolean); if (!spots.length) throw new Error("name the spot for which nothing fitted"); if (quiet) return "not noted: --no-log"; return write(spots.map((s) => [today(), work, s, "-"])) ? `noted as missing: ${spots.length}` : "could not be noted: the base can't be written to"; }
  if (rest[0] === "--work") {
    if (!rest[1] || rest.length > 2 || !fs.statSync(path.resolve(rest[1]), { throwIfNoEntry: false })?.isFile()) throw new Error("name the one file that holds the text of the work: find <folder> --work <file>");
    if (process.env.RESEARCH_GOOGLE !== "whole") throw new Error("nothing was sent: this sends the whole text of the work to Google, for which the user has to agree and RESEARCH_GOOGLE=whole be set. Go on with the spots");
    const text = read(path.resolve(rest[1])), all = known(folder);
    if (!all.length) throw new Error("no claims in pages/ yet");
    if (!text.trim() || text.length > MAX_WORK) throw new Error(text.trim() ? `nothing was sent: ${text.length} characters are too many for one go (${MAX_WORK}); put the part you are working on into a file` : "the file is empty");
    const given = new Set(work ? usage(folder).filter((r) => r.work === work).flatMap((r) => r.ids) : []), best = await speaking(all, text), out = [], ids = [];
    for (let size = 0; ids.length < Math.min(SPEAKING, best.length);) {
      const k = all[best[ids.length]], part = `${shownClaim(k)}${given.has(k.id) ? " (given before for this work)" : ""}\n${saidBy(k.rec)}\n    ${k.page}`;
      if (ids.length && (size += part.length) > MAX_SHOWN) break;
      out.push(part); ids.push(k.id);
    }
    if (ids.length && !quiet) write([[today(), work, WHOLE, ids.join(" ")]]);
    return ids.length ? `Of ${all.length} claims, those that speak most to something in this work, whether you would have asked or not:\n${out.join("\n")}` : `Nothing in the base speaks to this work as a whole. Ask about its parts.`;
  }
  const again = rest[0] === "--missing", asked = again ? missing(folder) : rest.map(flat).filter(Boolean).map((spot) => ({ spot, work }));
  if (!asked.length) { if (again) return "Nothing is missing."; throw new Error("name at least one spot of the work, in a sentence"); }
  const all = known(folder), spots = asked.map((r) => r.spot);
  if (!all.length) throw new Error("no claims in pages/ yet");
  let how = "By shared words only", found;
  if (fs.existsSync(vectorFiles(folder)[1])) try { found = await byMeaning(folder, all, spots); how = ""; } catch (e) { how += ` (${e.message})`; }
  found ??= byWords(folder, all, spots);
  const before = new Set(work ? usage(folder).filter((r) => r.work === work).flatMap((r) => r.ids) : []);
  const justNow = new Set(work ? usage(folder).filter((r) => r.work === work && (r.spot === WHOLE || r.spot.startsWith(OPENED)) && r.day === today()).flatMap((r) => r.ids) : []);
  const gone = new Set(missing(folder).map((r) => bare(r.spot)));
  // Past what a tool shows at once, whoever asked sees only the beginning and asks again: fewer claims a spot, then fewer spots.
  const list = (each) => {
    const out = how ? [`${how}: most of these will not fit. Take only what speaks of the very spot. Where none does, look into brief/all.md${quiet ? "" : `, and if it has nothing either, note it: find <folder>${work ? ` --for "${work}"` : ""} --none "<spot>"`}.`] : [], here = new Set(), log = [];
    let size = 0;
    for (const [n, spot] of spots.entries()) {
      const { none, order } = found[n], best = none ? [] : order.slice(0, each);
      // The best stay the best however often they were given; when they were, the next ones come along too.
      const old = best.filter((i) => before.has(all[i].id)).length, more = none ? [] : order.slice(best.length).filter((i) => !before.has(all[i].id)).slice(0, Math.min(old, NEW)), part = [`\n## ${spot}`];
      if (none) part.push("Nothing in the base speaks of this. Say it as your own view, or look elsewhere and leave what you find with `note`.");
      for (const i of [...best, ...more]) {
        const k = all[i];
        if (here.has(i) || justNow.has(k.id)) { part.push(here.has(i) ? `- (above) ${k.text.slice(0, 160)}${k.text.length > 160 ? "…" : ""}` : `${shownClaim(k)} (given today; who says it: ${k.page})`); continue; }
        here.add(i);
        part.push(`${shownClaim(k)}${before.has(k.id) ? " (given before for this work)" : ""}\n${saidBy(k.rec)}\n    ${k.page}`);
      }
      size += part.join("\n").length;
      if (size > MAX_SHOWN && each > LEAST_GIVEN) return null;
      if (size > MAX_SHOWN && n) { out.push(`\nNot shown, too much for once; ask again for the last ${spots.length - n} spots, from "${spot.slice(0, 160)}" on.`); break; }
      out.push(...part);
      // By words nobody knows whether it fits, so what was missing stays so until it is asked by meaning.
      if (!how || !gone.has(bare(spot))) log.push([today(), asked[n].work, spot, none ? "-" : [...best, ...more].map((i) => all[i].id).join(" ")]);
    }
    return { out, log };
  };
  let each = how ? BY_WORDS : GIVEN, shown;
  while (!(shown = list(each))) each--;
  const { out, log } = shown;
  if (log.length && !quiet) write(log);
  // What was asked about is not all that bears on the work; the titles beside it show what else there is.
  return `${out.join("\n").trim()}\n\nWhat else the base holds, by title: walk <folder>${work ? ` --for "${work}"` : ""}`;
}

// ---------- walk: from the root to the branches, and into a page ----------

function walk(folder, given) {
  const quiet = given.includes("--no-log"), args = given.filter((a) => a !== "--no-log"), at = args.indexOf("--for"), work = at >= 0 ? flat(args[at + 1] ?? "") : "";
  const names = args.filter((a, i) => at < 0 || (i !== at && i !== at + 1)).map((a) => slash(a).replace(/^(\.\/)?(pages\/)?/, "").replace(/\/(index\.md)?$/, "")).filter(Boolean);
  const root = path.join(folder, "pages"), fields = fieldsOf(folder), had = new Set(work ? usage(folder).filter((r) => r.work === work).flatMap((r) => r.ids) : []), areas = new Map();
  for (const f of pageFiles(folder)) {
    const text = read(f), page = parsePage(text), r = slash(path.relative(root, f)), a = r.includes("/") ? r.split("/")[0] : "";
    if (page.claims.length) areas.set(a, [...(areas.get(a) ?? []), { ...page, r, line: text.split("\n").slice(1).find((l) => l.trim() && !/^(#|- |\[)/.test(l))?.trim() ?? "" }]);
  }
  if (!areas.size) throw new Error("no claims in pages/ yet");
  const index = path.join(root, "index.md"), about = new Map(fs.existsSync(index) ? [...read(index).matchAll(/^\s*[-*] \[[^\]]*\]\((?:\.\/)?([^/)]+)\/[^)]*\)[^:\n]*:\s*(.+)$/gm)].map((m) => [m[1], m[2].trim()]) : []);
  const isNew = (c) => !had.has(c.ids[0]), count = (claims) => { const n = claims.filter((c) => !isNew(c)).length; return `[${claims.length}${n ? `, ${n} given` : ""}]`; };
  const head = (a) => `${a || NO_AREA}/${fields.get(a) ? ` (${fields.get(a)})` : ""}${about.get(a) ? `: ${about.get(a)}` : ""}`, of = (pages) => pages.flatMap((p) => p.claims);
  // The subject's own areas first, as in brief/.
  const order = [...areas].sort(([a], [b]) => (fields.get(a) ? 1 : 0) - (fields.get(b) ? 1 : 0));
  if (!names.length) {
    const top = `The base by its branches; in brackets how many claims${had.size ? ", and how many of them this work was given" : ""}. Open what may change the work with: walk <folder>${work ? ` --for "${work}"` : ""} <area>/<page>.md ... (about half as long as the file itself)`;
    const all = [top, ...order.flatMap(([a, pages]) => [`\n${head(a)}`, ...pages.map((p) => `  ${p.r}  ${p.title} ${count(p.claims)}`)])].join("\n");
    // Too large to show whole: the areas, and each opens by its name.
    return all.length <= MAX_SHOWN ? all : [`${top}\nToo many pages to name at once: name an area first.`, "", ...order.map(([a, pages]) => `${head(a)} (${pages.length} pages) ${count(of(pages))}`)].join("\n");
  }
  const every = [...areas.values()].flat(), out = [], log = [];
  let size = 0;
  for (const [n, name] of names.entries()) {
    // <page>:<n> goes on from the n-th claim of a page too long to show at once.
    const [, file, from = "1"] = name.match(/^(.*?)(?::(\d+))?$/), area = file === NO_AREA ? "" : file;
    const page = !areas.has(area) && every.find((p) => p.r === file || p.r === `${file}.md`), part = [], ids = [];
    if (areas.has(area)) part.push(`\n${head(area)}`, ...areas.get(area).map((p) => `  ${p.r}  ${p.title}${p.line ? `: ${p.line}` : ""} ${count(p.claims)}`));
    else if (!page) part.push(`\nNo area or page "${file}" here; the names are in: walk <folder>`);
    else {
      part.push(`\n## ${page.title} (pages/${page.r})`);
      for (const [i, c] of page.claims.entries()) if (i + 1 >= Number(from)) {
        const claim = shownClaim({ text: c.text, field: fields.get(page.r.split("/")[0]) ?? "" });
        const line = isNew(c) ? `${claim}\n${saidBy(c.ids.map((id) => page.records.get(id)?.text ?? "").join("\n"))}` : `${claim} (given before)`;
        if (!n && i + 1 > Number(from) && part.join("\n").length + line.length > MAX_SHOWN) { part.push(`Not all shown, too much for once; the rest: ${page.r}:${i + 1}`); break; }
        part.push(line); ids.push(c.ids[0]);
      }
    }
    size += part.join("\n").length;
    if (size > MAX_SHOWN && n) { out.push(`\nNot shown, too much for once; ask again for: ${names.slice(n).join(" ")}`); break; }
    out.push(...part);
    if (ids.length) log.push([today(), work, `${OPENED}${page.r}`, ids.join(" ")]);
    for (const id of ids) had.add(id);
  }
  if (log.length && !quiet) noted(folder, log);
  return out.join("\n").trim();
}

async function note(folder, args) {
  const at = args.indexOf("--for"), work = at >= 0 ? flat(args[at + 1] ?? "") : "", [claim, quote, url, who = ""] = args.filter((a, i) => at < 0 || (i !== at && i !== at + 1)).map(flat);
  if (!claim || !quote || !/^https?:\/\//i.test(url ?? "")) throw new Error('use: note <folder> [--for <work>] "<what it says>" "<their exact words>" <url> ["<who, when>"]');
  const [said] = await save(folder, [url]), saved = said.match(/^(?:SAVED|HAVE)\s+(\S+\.txt)/)?.[1];
  if (saved && !quoteIn(quote, body(read(path.join(folder, ...saved.split("/")))))) throw new Error(`these words do not stand in ${url} (saved as ${saved}): copy them from there`);
  const dir = path.join(folder, "finds", USE), f = path.join(dir, `${(work || "work").replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 60)}.md`);
  fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(f)) fs.writeFileSync(f, `# Found while working${work ? `: ${work}` : ""}\n\nEnded because: the work went on\n\n## Finds\n`);
  fs.appendFileSync(f, `- [found] ${claim}\n  > ${quote}\n  ${saved ?? url} · ${who || "no name given"}, ${today()}${saved ? "" : " · not saved"}\n`);
  return `noted in ${slash(path.relative(folder, f))}${saved ? "" : `; the page could not be saved, so nobody can check it:\n${said}`}`;
}

// ---------- export ----------

function exportTo(folder, to) {
  const have = path.join(to, "map.md"), title = (f) => read(f).match(/^# .*$/m)?.[0] ?? "";
  if (!fs.existsSync(path.join(folder, "map.md"))) throw new Error(`no map.md in ${folder}`);
  if (path.resolve(folder) === path.resolve(to)) throw new Error("the two folders are one");
  if (fs.existsSync(have) && title(have) !== title(path.join(folder, "map.md"))) throw new Error(`${have} is the map of something else (${title(have)}): name another folder`);
  if (!fs.existsSync(have) && fs.existsSync(path.join(to, "answer.md"))) throw new Error(`${to} has an answer.md of something else: name another folder`);
  const from = ["map.md", "answer.md"].map((n) => path.join(folder, n)).concat(files(path.join(folder, "calc"), () => true)).filter((f) => fs.existsSync(f));
  const address = (s) => { const f = path.join(folder, ...s.split("/")); return fs.existsSync(f) ? `${read(f).match(/^address: (.*)$/m)?.[1] ?? s} (read ${savedOn(f) || "on a day not noted"})` : s; };
  const inside = (f, l) => { try { return slash(path.relative(folder, path.resolve(path.dirname(f), decodeURIComponent(l.split("#")[0])))); } catch { return l; } };
  // A link to what stays behind becomes its name, one to a saved page its address.
  const plain = (f, t) => t.replace(/\[([^\]]*)\]\((?!https?:|mailto:|#)<?([^)>\s]+)>?\)/g, (m, name, l) => { const r = inside(f, l); return /^sources\/.*\.txt$/.test(r) ? `${name}, ${address(r)}` : from.some((x) => slash(path.relative(folder, x)) === r) ? m : name; })
    .replace(new RegExp(`(?:\\.\\.?/)*(${SOURCE.source})`, "g"), (m, s) => address(s));
  // What they said for this search only is theirs, and the place it lasts in may be open to others.
  // All of it, over empty lines and whatever else they wrote, up to what the map says next.
  const LABEL = /^[\s*_-]*In the user's words\b/im;
  const mine = (t) => {
    const at = t.search(LABEL);
    if (at < 0) return t;
    // They may have written "Settled:" or a table themselves: the map's own are the last ones before its headings.
    const rest = t.slice(at), head = rest.search(/^## (?:Not yet nameable|Out of scope|Way of searching|Leads)/m), table = [...rest.slice(0, head < 0 ? undefined : head).matchAll(/^\|.*\|[ \t]*\n\|[\s:|-]+\|/gm)].at(-1)?.index ?? -1, settled = [...rest.slice(0, table < 0 ? undefined : table).matchAll(/^[*_]*Settled\b.*:/gm)].at(-1)?.index ?? -1, next = [settled, table, head].find((n) => n > 0);
    return t.slice(0, at) + (next === undefined ? "" : rest.slice(next));
  };
  fs.mkdirSync(to, { recursive: true });
  const map = read(from[0]), { open } = openLeads(folder, files(path.join(folder, "finds")), mine(map)), kept = [], notes = [];
  for (const f of from) {
    const r = path.relative(folder, f);
    fs.mkdirSync(path.dirname(path.join(to, r)), { recursive: true });
    if (!f.endsWith(".md")) fs.copyFileSync(f, path.join(to, r));
    else if (f !== from[0]) fs.writeFileSync(path.join(to, r), plain(f, read(f)));
    else {
      const text = mine(map).replace(/^## Leads[^\n]*\n[\s\S]*?(?=^## |(?![\s\S]))/m, "").trimEnd();
      if (mine(map) !== map) notes.push("The map's line with the user's own words was left out; put it back where only they can read it.");
      else notes.push("The map has no line \"In the user's words:\", so nothing was left out: see that it doesn't carry their words elsewhere.");
      fs.writeFileSync(path.join(to, r), `${plain(f, text)}\n${open.length ? `\n## Leads nobody followed\n${open.map((l) => `- "${l.name.replace(/["“”]/g, "'")}"${l.left[0] ? ` ${l.left[0][1]}` : ""}: ${l.why}`).join("\n")}\n` : ""}`);
    }
    kept.push(slash(r));
  }
  const answer = path.join(folder, "answer.md");
  if (fs.existsSync(answer) && !SOURCE.test(read(answer))) notes.push("answer.md names no saved source, so nobody can see there what it rests on.");
  SOURCE.lastIndex = 0;
  const old = ["answer.md", ...files(path.join(to, "calc"), () => true).map((f) => slash(path.relative(to, f)))].filter((r) => !kept.includes(r) && fs.existsSync(path.join(to, r)));
  if (old.length) notes.push(`Left there from before, and no longer in the folder: ${old.join(", ")}.`);
  return [`written to ${to}: ${kept.join(", ")}. The finds and the saved pages stay in ${folder}, and go when it does.`, ...notes].join("\n");
}

// ---------- run ----------

// A finder may name the folder of its own file; the effort is then the folder above that holds the map.
// Any other folder is taken as it is: a "map.md" further up may be somebody else's.
function effort(dir) {
  for (let d = dir; path.dirname(d) !== d; d = path.dirname(d)) if (path.basename(d) === "finds" && fs.existsSync(path.join(d, "..", "map.md"))) return path.dirname(d);
  return dir;
}

const isMain = process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const [cmd, folder, ...rest] = process.argv.slice(2);
  try {
    if (!["save", "check", "leads", "compact", "find", "walk", "note", "embed", "export"].includes(cmd) || !folder || (cmd === "export" && !rest[0])) throw new Error("use: research.mjs save <folder> <url>... | check <folder> [<finds file>] | leads <folder> | compact <folder> | find <folder> [--for <work>] <spot>... | walk <folder> [--for <work>] [<area or page>...] | note <folder> [--for <work>] <what it says> <their words> <url> [<who, when>] | embed <folder> | export <folder> <to>");
    const dir = effort(path.resolve(folder));
    if (cmd !== "save" && !fs.existsSync(dir)) throw new Error(`no such folder: ${dir}`);
    if (cmd === "save") console.log((await save(dir, rest)).join("\n"));
    else if (cmd === "check") console.log(check(dir, rest[0] && (fs.existsSync(path.resolve(rest[0])) ? path.resolve(rest[0]) : path.join(dir, rest[0]))).text);
    else if (cmd === "compact") console.log(await compact(dir));
    else if (cmd === "find") console.log(await find(dir, rest));
    else if (cmd === "walk") console.log(walk(dir, rest));
    else if (cmd === "note") console.log(await note(dir, rest));
    else if (cmd === "embed") console.log(await embed(dir));
    else if (cmd === "leads") {
      const { leads, open, blocked } = openLeads(dir, files(path.join(dir, "finds")), fs.existsSync(path.join(dir, "map.md")) ? read(path.join(dir, "map.md")) : null);
      console.log([`${leads.size} met, ${open.length} untouched, ${blocked.length} blocked`, ...showLeads(open), ...(blocked.length ? ["Blocked:", ...showLeads(blocked)] : [])].join("\n"));
    } else console.log(exportTo(dir, path.resolve(rest[0])));
  } catch (e) { console.error(e.message); process.exitCode = 2; }
}
