<p align="center"><img src="assets/banner.png" alt="Recursive Deep Research: for when you don't know what to ask." width="820"></p>

> [!WARNING]
> **This shreds tokens. Only run it on work that is worth that much.** [How many?](#faq)

**Put an expert in your workflow.**

Name a field, and Claude becomes an expert in it, including the parts you would never think to ask about. After that you just say "review this", and it tells you who has tried this before, where it went wrong and what they did about it.

Shown a plan for an escape room that opens with a sheet of paper to fold, it said:

> SCRAP's trial show, with about 400 people, had a final puzzle about where to fold a card that almost nobody could do. Ishii Masanobu, who designed the printed pieces, told 4Gamer in 2011 that it was judged too hard, and the card was changed to show where to fold. Yours comes first, where a stall costs more.

SCRAP is the Japanese company known for its live escape games. Its designer had already built nearly the same puzzle and told an interviewer, in Japanese, how they fixed it. Nobody asked Claude to look for that. Without studying first, it saw the same risk but could cite only a general survey of escape rooms.

[![test](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml/badge.svg)](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-2f6f5e.svg)](LICENSE) · [한국어](README.ko.md)

## Install

In Claude Code, with [Node.js](https://nodejs.org) 20 or later on your machine:

```
/plugin install recursive-deep-research --marketplace KimchiKing-Kr/recursive-deep-research
```

Then say what you are after:

- *"Build a knowledge base on museum labels. I want an AI to review ours, with evidence for every point."*
- *"Here are my notes on running a small bakery. Grow them into everything someone in that trade would know."*
- *"I don't even know what to ask about this. Find out what I should be asking."*
- *"I've searched this three different ways and it isn't there. What am I missing?"*

The first two leave a base, the last two one answer.

<details>
<summary>Requirements, other ways to install, updating</summary>

- The one-line install needs Claude Code 2.1.275 or later. The plugin needs web search, Node.js and `curl`. To read PDFs, `pdftotext` (from poppler) too.
- With the [skills](https://github.com/vercel-labs/skills) command line: `npx skills add KimchiKing-Kr/recursive-deep-research -g`
- In an older Claude Code: `/plugin marketplace add KimchiKing-Kr/recursive-deep-research`, then `/plugin install recursive-deep-research@recursive-deep-research`
- By name: `/recursive-deep-research:recursive-deep-research`
- To update: `/plugin marketplace update recursive-deep-research`, or turn on auto-update for it in `/plugin`
- **Codex and others** can read `SKILL.md` and run the script, which is plain Node. The texts in `agents/` then serve as briefs.
- [`directory/`](directory/) is a text-only edition for Anthropic's plugin directory, based on the first version.

</details>

## What an expert has that a search doesn't

- **They know who has done it before.** Who built what, where it failed and how it was fixed, in the words of the person who said it, with the source.
- **They know what to look at.** For each kind of work there is one sheet: the questions to put to it, and how it looks when it is right and when it is wrong. The sheets are tried on real, finished examples.
- **They know where the trade disagrees.** Where advice conflicts, both sides stay, each with who says it.
- **They know the field next door.** Studying escape rooms led to research on how people remember an experience, and that corrected advice the trade itself gives.
- **They tell you when it is only their opinion.** Where nothing fits, Claude is told to say so, and the gap is where the next round of study begins.

Judged blind, the reviews of unpublished fiction written with such a base came **first in 8 of 12 rankings** of four ways of reviewing. Claude on its own, free to search the web, came first in none. On escape-room plans, 85 of 96 pieces of evidence hit the exact point they were cited for, against 47 without. [Method, all results, limits](docs/benchmarks.md)

## How it studies a field

- **A subject is enough.** No question, no outline, no list of subtopics. Working out what there is to ask is the first thing it does.
- **Every round picks the next.** Words that were new to it, works the sources lean on, questions every finder came back empty-handed on. That is the recursion.
- **It leaves the subject on purpose.** Some agents follow a lead out into the crafts a field borrows from.
- **A script looks up every quote in its saved page,** and marks the ones whose page could not be saved. Before it goes into the base, a stronger model opens that page to see whether it really says so.
- **A critic attacks the goal as well as the answer.** It asks whether this is the right thing to look for at all.
- **It covers a lot of ground in two hours.** The base on escape rooms took 78 agents and three rounds: 992 claims on 105 pages, drawn from 1,767 findings.
- **It never starts over.** `map.md` keeps what was searched, with which words, and what is still fog. Any later session goes on from there.
- **Your own notes are the seed.** A list, a draft, class notes: it grows them, and checks what they say.

## How it works for you afterwards

What it learned is kept as a knowledge base in which every claim carries its quote and its source. You go on asking as before: "review this". One line in your `AGENTS.md` or `CLAUDE.md` tells Claude when to open it, and the base stays out of its context until then:

1. **The sheet** for that kind of work. Claude takes in the work, then reads on one sheet what those who know look at, and where they disagree.
2. **A lookup.** For every part of the work at once, it gets the few claims that bear on it, with who said it in what words.
3. **What it didn't think to ask about.** Claude sees the whole base as a tree, areas and the titles under them, with what it was given marked, and goes on into the branches that matter for this work. In a trial this brought [four times](docs/benchmarks.md#what-nobody-asked-about) what opening pages by chance would have. If you allow it, the base speaks first: every claim is held against your whole text, and those that have something to say about it come by themselves.
4. **Then it judges.** It weighs what speaks for and against, and when each holds, by the circumstances of this very work. Knowledge first, judgement after: on seven escape-room descriptions, blind judges put this above the way it worked before, points first and evidence after, in [19 of 20 rankings](docs/benchmarks.md#knowledge-first-judgement-after).

So the base can grow far past what any model can read at once, and a review still reads only a sheet, a list of titles and the claims that matter. What Claude looked for and didn't find is where the next round begins: **the base grows where you use it.**

## Or just one answer

![It finds the question nobody asked. An example. Asked: how to get AIs to recommend a plugin. First answer: a recommendation won't bring the first stars, because the tools that find skills look at popularity first. Then the critic asks: doesn't the assistant have a plugin search of its own? The answer turns round: it does, and it showed no star counts. One maker traced 216 of 820 installs to Claude's own suggestions. A real run: 16 agents, 398 findings, about 30 minutes.](assets/answer-turned-round.en.png)

The same rounds, kept in a temporary folder, end in one `answer.md`: the answer, what it rests on, what was turned down and why. That run asked about this very repository, with an earlier version of the plugin. Look through it: [the first answer](examples/getting-recommended-by-ai/answer-first-draft.md), [the final one](examples/getting-recommended-by-ai/answer.md), [the whole folder](examples/getting-recommended-by-ai/).

## How it works

```mermaid
flowchart LR
  W([a subject,<br>your notes]) --> F[many finders<br>cheap model, in parallel]
  F --> S[(pages saved,<br>quotes held against them<br>by script)]
  S --> C[checker<br>does the source<br>really say that?]
  C --> M[(map.md<br>what is known,<br>what is still fog)]
  M -- words, works, people, gaps:<br>where to look next --> F
  C --> R[refiner<br>pages, words,<br>sheets]
  R --> B([knowledge base])
  B --> U[an AI at work<br>sheet, lookup, then judgement]
  U -- what was missing --> M
  C --> A([answer.md])
```

| Agent | Model | Does |
|---|---|---|
| finder | a cheap one (Haiku or similar) | searches one question, saves what it read, writes down what it found |
| checker | a mid-size one (Sonnet or similar) | opens the source behind a finding and writes what it really says |
| refiner | a mid-size one (Sonnet or similar) | turns checked findings into pages and sheets |
| critic | the one you are using | says whether the goal and the way are right, and what is missing |

## FAQ

**How many tokens, exactly?**
A base of about a thousand claims took 17 million, an answer 3 to 6 million, mostly Haiku's. Each finder takes 140,000 to 330,000. There is no built-in cap, so give it a limit in your request, or stop it whenever you like: what was found stays, and it goes on from there.

**Do I need it for every question?**
No. For a quick fact, just ask Claude. This is for a field you want your AI to know, and for the times when you can't tell what to ask.

**What about a subject that changes every month?**
Ask it for an answer instead of a base. The map it leaves stays useful; the answers are fetched fresh.

**Will it block the session I'm working in?**
Where it can, it runs in a session of its own and brings back only the outcome.

<details>
<summary><b>What does it run, and what leaves my machine?</b></summary>

- **One script**, `scripts/research.mjs`. It fetches pages with `curl`, compares quotes, builds the condensed version of a base and looks claims up. No package, no server, no hook. A copy is kept in the base, so whoever uses the base doesn't need the plugin.
- **What leaves:** search queries, to the web search Claude uses (or [Exa](https://exa.ai), if you have that connector), and requests for the pages it reads. Nothing goes to the author of this plugin.
- **Google only if you say so.** The lookup goes by shared words, or by meaning with Google's models, which finds far better. That is off until you set both `GEMINI_API_KEY` and `RESEARCH_GOOGLE=yes` and run `embed` on the base once. Then Google gets the claims with their records and, at each lookup, the sentences about your work that Claude asks with, along with what it noted while working. It costs about three cents for a thousand claims, then about 0.05 cents per point looked up. Letting every claim look at your whole text takes a yes of its own, `RESEARCH_GOOGLE=whole`: then the full text goes to Google too, for about a cent per two-page work.
- **It writes in the research folder**, `knowledge/<topic>/` for a base, and one line into your `AGENTS.md` or `CLAUDE.md`, which it tells you about. An answer, its map and what was calculated for it go to `docs/research/<date>-<topic>/`.
- **The base remembers what it was asked.** `use.tsv` and `finds/_use/` hold sentences about your work: in a repository others can see, keep them out of git. `sources/` holds whole pages of others: keep that private too.
- **Permissions.** Agents write their findings files themselves, so let file edits through (accept-edits or auto mode). To let the script run without asking: `Bash(node *recursive-deep-research*/scripts/research.mjs *)`.
- Pages behind a login, and pages that show nothing without JavaScript, can't be saved. Findings from them are kept and marked.

</details>

<details>
<summary><b>What does a base look like?</b></summary>

| Part | Holds | For |
|---|---|---|
| `index.md` and the sheets | how to work from the base, what to look at | read at every such work |
| pages | each claim with its quote and its source | the lookup, and reading |
| shortest | the claims alone, one list per occasion | loading into another tool |
| originals | the pages as they were fetched | proving it |

One claim, as it stands on its page, with its record:

```markdown
- SCRAP's debug show, about 400 people, exposed a last puzzle (where to fold a card) that almost nobody
  could do; the card was redesigned before opening to show where to fold. #players-get-stuck [^testing-47]

[^testing-47]: "そこで最後の問題の難度が高すぎるという話になりまして。" · Ishii Masanobu, designer of the show's
  printed pieces, 4Gamer, 22 Dec 2011 · sources/4gamer.net/... · finds/_sweep/2026-12-28-japan-china.md
```

</details>

## Credits

Edited together from Matt Pocock's [`wayfinder` and `research`](https://github.com/mattpocock/skills), Vinta's [`blindspot`](https://github.com/vinta/hal-9000), Nous Research's [`llm-wiki`](https://github.com/NousResearch/hermes-agent) and rankinbc's [`RecursiveResearch`](https://github.com/rankinbc/RecursiveResearch), all MIT, and from the author's own way of working. Changes are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

Star ⭐ if it found you something you hadn't known to ask for.

[MIT](LICENSE)
