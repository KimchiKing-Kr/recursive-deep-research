# The program to make

This plugin holds texts only. The program its texts call is made once for each research folder, from this page, by whoever leads the research or by an agent they give this page to. It is one file, `<folder>/research.mjs`: plain JavaScript for Node.js 20 or later, nothing to install, no package. An earlier research folder nearby may already hold one: copy it, and run the trial at the end again.

Write it in the simplest way that passes the trial. Where this page is silent, choose, and don't add features. Show the user where it lies.

It reads and writes inside `<folder>` alone, changes nothing the agents wrote, and connects to nothing but the addresses it was given. It has three commands. The third is only for a knowledge base; leave it out until there is one.

| Command | Does |
|---|---|
| `save <folder> <address> [<address> ...]` | fetches pages and keeps each original with its text |
| `check <folder> [<finds file>]` | says what is wrong in the folder, or in one finds file; changes nothing |
| `compact <folder>` | makes `brief/` from `pages/` |

When `<folder>` is a `finds/` folder, or lies inside one, and a `map.md` lies beside that `finds/`, the research folder is the one that holds the map. Any other folder is taken as it is given.

## save

**Fetching.** Only `http` and `https`, also after a redirect. Use the machine's `curl`, called with a list of arguments and never through a shell, because it follows the machine's proxy and certificates: silent, following redirects, accepting compressed answers, 15 seconds to connect, 90 in all, at most 60 MB. No other browser's name, no cookies. Several addresses at once, at most six. The addresses it is redirected to belong to the one it was given.

**Where it goes.** `sources/<host without www.>/<end of the address, only letters, figures and hyphens, at most 50 characters>-<first 8 figures of the SHA-256 of the whole address>`, with two endings:
- the original, untouched: gzipped as `.gz` for text and HTML, `.pdf` for a PDF;
- the text, as `.txt`, beginning with these lines, then a line `---`, then the text:

```text
address: <as it was given>
came from: <the last address, when it was redirected>
saved: <YYYY-MM-DD>
title: <the page's title, when it has one>
original: <file name of the original>
```

**The text** is the whole text of the page, menus included, since leaving out is not for a program to guess. Decode the bytes by the character set that the answer's header or the page's `meta` names, else UTF-8. In HTML drop `script`, `style`, `svg`, `template` and `head`, then comments; begin a new line at block elements and `br`; put ` | ` after table cells; take out the other tags without putting a space in their place; decode entities; fold spaces and empty lines. Other text stays as written. Of a file that is neither text nor PDF the original is kept, and the line says that it holds no text the program can read. A PDF goes through `pdftotext -enc UTF-8`, in reading order and not as laid out; where that is missing, say so.

**Never written over.** A saved file is evidence.
- An address saved today isn't fetched again.
- One saved earlier is fetched again. When the text is the same, nothing is written. When it says something else, it becomes a file of its own, with `-` and the first 8 figures of the SHA-256 of the new original after the name.
- Files are opened so that writing fails when they exist, because two agents may save one address at once.

**What isn't kept.** An answer of 400 or above. A text under 200 characters. A text under 3,000 characters whose title or first line begins like a refusal or an error page, whatever the status ("Access denied", "Just a moment", "Are you a robot", "Enable JavaScript", "Page not found"; and the same in the languages the pages come in: "접근 제한", "접근이 차단", "アクセスが拒否", "페이지를 찾을 수 없").

**Says**, a line for each address: `SAVED <path of the text> (<n> characters, "<its title>")`, `HAVE <path> (saved <date>)`, `NO TEXT <address>` when what came holds no text to speak of, or `BLOCKED <address>` when nothing came or it was a refusal, each with the reason, and with the older copy where there is one. Each `SAVED` also adds a line to `finds/addresses.txt`: path, address and date, parted by tabs.

## check

**Reading finds.** Every `.md` under `finds/`. A find is a line `- [<state>] <sentence>`, where the state is `found`, `checked`, `wrong: <why>`, `filed <claim>` or `cut: <why>`. It runs to the next line that begins with `- ` or `#`. In it, lines that begin with `>`, after spaces or not, are quotes; lines of quote that follow each other belong together. `sources/....txt` names its source. A find with a web address and no `sources/` path was read but not saved.

**When a quote stands in its source.** Compare after making both alike: entities decoded, Unicode NFKC, small letters, every kind of dash as `-`. Only letters and figures count, whatever marks, spaces and line breaks lie between, with three limits:
- A number keeps what makes it that number: its sign, point, comma, percent, `<` or `>`, and what parts it from the next number.
- A quote doesn't begin or end inside a word or a number of the source: `5` may be quoted from `5–10`, but not from `15`, `0.5` or `5%`. Inside a word means between two letters with nothing at all between them. A dash at the end of a line may join two halves of a word or stand between two sentences, so a quote may run across it and may also begin or end there. In Korean only the beginning counts, since endings hang on the word; in writing without spaces neither does.
- `…`, `...` or `[...]` marks a cut. The parts must all be there, in order. Without the mark nothing may be left out.

Several lines of quote are one sentence, or each stands by itself. A quote with no letter or figure in it is reported as empty.

**What it reports**, each kind with its number and the first ten places as `file:line` (the line where the find begins), under names like "Quote not found in its source":

*Finds*
- a quote not found in its source; a source file that is missing; an empty quote
- a find without a quote and a source (a `found` one that was read but not saved is only counted; a `checked` or `filed` one is reported, since nobody can have checked it)
- `wrong`, `cut` or `filed` with nothing after it
- a finds file with no finds and no line `Ended because:`

*Map*
- `map.md` missing
- an area under `finds/` that the map doesn't name (its path `finds/<area>` stands nowhere in it); for `finds/_sweep/`, each file it doesn't name
- a finds file changed more than a minute after the map
- a row of the map's first table without a date, unless it says "not visited"
- a map of more than 200 lines or 50 areas

*Answer*, when there is an `answer.md`
- it names no `sources/` path (and, in a base, links to no page)
- a source it names of which no find is `checked` or `filed`, with the places of those finds
- a source it names of which a find was `wrong`

*Links*
- a link in `map.md`, `answer.md`, an index or a page to a file or heading that isn't there

*Base*, when there is a `pages/` folder; the forms are in `accumulate.md`
- a page over 200 lines, or in no index; an index of more than 50 lines with a link
- a claim without a record or a use; a claim number used twice (a claim with several records has them all); a record given twice, or that no claim uses, or without a quote or a saved source; a record's quote not found in its source
- a find filed under a claim that is neither on a page nor in `cut.md`; a `checked` find that is in no page yet
- `brief/` that isn't what `compact` would make now

**What it says besides**
- a table: for each area, how many finds in each state
- `Read: <n> finds files, <n> finds, <n> quotes, <n> pages.` When it read no find and no page, it says `NOTHING TO CHECK` and never that nothing is wrong
- how many finds were read but not saved
- a source that stands in at least four finds files and at least a quarter of them: one voice, however often it comes. The copies of one address count as one
- `Nothing wrong found.` only when it read something and has nothing to report

With one finds file named, it looks at that file's finds alone. It ends with status 0 whatever it found, and 2 when it was called wrongly.

## compact

For each page `brief/<area>/<subject>.md`: the page's title and a line for each claim, without its record numbers, its uses (the `#tags` right before the first record number, and no other `#word`) and the addresses of its links. For each use `brief/by-use/<use>.md`: the same lines, under the name of the page each comes from; over 200 lines, one file an area as `brief/by-use/<use>/<area>.md`, and the use's own file links to those.

The first line of each file it makes says that it was made and that the page is what to change. A file in `brief/` without that line is somebody's own: leave it, and say so. A file it made and no longer needs goes.

## Trial

The program isn't used before it passes. Write the trial beside it as `research.test.mjs`, run it, and give the user the result in one line. When a case fails, mend the program, never the case.

**Quotes.** The source says:

```text
The frame limit is “16,384” bytes.
Some other line. A writer said: never open on the weather.
Growth was −1.2% in 2024. 15 people, 5–10 each, <0.05. It was disapproved for adults.
So much infor-
mation. Follow your own advice–
Post three at once. 그 약은 승인됐다. 그 법안은 불승인됐다.
```

| Stands | Doesn't stand |
|---|---|
| The frame limit is 16,384 bytes | The frame limit on the weather |
| The frame limit … on the weather | on the weather … The frame limit |
| Growth was -1.2 % | growth was 1.2% |
| 5-10 each | 510 each |
| < 0.05 | 0.05 |
| much information | approved for adults |
| Post three at once | 5 people |
| 약은 승인 | 그 법안은 … 승인됐다 |

**Checking.** A folder with that source as `sources/a.example/x-1.txt`, and:

```markdown
# q
## Finds
- [checked] The limit is 16384 bytes.
  > The frame limit is "16,384" bytes.
  sources/a.example/x-1.txt · spec, 2026 · matters

Ended because: answered
```

as `finds/opening/q.md`, a map that names `finds/opening/` with a date, and an answer that names the source: nothing wrong. Then change one thing at a time and see that this one thing, and nothing else, is reported: a figure in the quote; `[checked]` into `[found]`; the source's name in the find (reported twice, since the answer now rests on what no find brings); the source's name in the answer; the area's name in the map (reported twice where the map links it); the date taken out of the map; a link to a file that isn't there. With the whole find taken out it says `NOTHING TO CHECK`, and nowhere that nothing is wrong. Nothing in the folder has changed after a check.

**Saving**, from a small server of your own on 127.0.0.1 (keep the proxy away from it):

| The server answers | Must happen |
|---|---|
| a page of 400 characters with `&nbsp;`, a table and a script | saved; the text has the words and not the script |
| the same address again | not fetched |
| the same address, `saved:` set to an earlier day, page unchanged | nothing new written |
| the same, page changed | a second file; the first is byte for byte what it was |
| two calls for it at once | one new file |
| 403; an empty page; "Access Denied" with status 200; "접근 제한" with status 200; a redirect to a `file:` address | nothing kept, and the line says why |
| a page in EUC-KR | its letters are right |

**Compacting**, when it is made: a page with two claims, one with two uses and a link in its sentence, gives the two sentences without number, tag or address, and a file for each use; a second run changes nothing; `check` then has nothing to report.
