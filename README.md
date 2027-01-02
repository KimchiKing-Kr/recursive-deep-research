<p align="center"><img src="assets/banner.png" alt="Recursive Deep Research: for when you don't know what to ask." width="820"></p>

> [!WARNING]
> **This shreds tokens. Only run it on work that is worth that much.** [How many?](#faq)

**Search answers the question you ask. This goes after the ones you didn't know to ask.**

Name a subject. Dozens of cheap agents search it in rounds, and every round is steered by what the last one dug up: a word the trade uses, a book its people keep citing, a name that won't go away. What you get is a knowledge base in which every claim carries its quote and its source, and a Claude that works from it like someone who knows the field.

**Blind-tested on escape-room plans: 85 of 96 pieces of evidence hit the exact point they were cited for. The same model on its own: 47.** [Numbers](#numbers)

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

## Before / after

An escape room opens with a sheet of paper that has to be folded just right. Claude reviews the plan and sees the risk: players could get stuck right there. What can it back that up with?

**On its own, from memory:**

> Nicholson's 2015 survey of 175 escape-room facilities separates sequential, open and path-based structures, and notes that open and path-based ones let more people work at once.

**With a knowledge base on escape rooms:**

> SCRAP's trial show, with about 400 people, had a final puzzle about where to fold a card that almost nobody could do. Ishii Masanobu, who designed the printed pieces, told 4Gamer in 2011 that it was judged too hard, and the card was changed to show where to fold. Yours comes first, where a stall costs more.

Somebody had already built nearly the same puzzle, seen it defeat almost everyone at a trial show, and said how they fixed it, in an interview in Japanese. Nobody asked Claude to look for that. It was in the base.

## Numbers

The same model did the same work with and without the base. The judges, two Claudes and two GPTs, weren't told which was which.

| | On its own | With the base |
|---|---|---|
| Evidence that fits the exact point it was cited for (escape-room plans) | 47 of 96 | **85 of 96** |
| Ranked first by blind judges, out of four ways of reviewing (unpublished fiction; on its own it could search the web) | 0 of 12 | **8 of 12** |

The base on escape rooms took 78 agents, three rounds and under two hours. Out came **992 claims on 105 pages**, drawn from 1,767 findings.

Method, full results and limits: [docs/benchmarks.md](docs/benchmarks.md).

## How it finds what you didn't ask for

- **A subject is enough.** No question, no outline, no list of subtopics. Working out what there is to ask is the first thing it does.
- **Every round picks the next.** Words nobody here knew, works the sources lean on, questions every finder came back empty-handed on. That is the recursion.
- **It leaves the subject on purpose.** Some agents follow a lead out into the crafts a field borrows from. The base on escape rooms ended up in research on how people remember an experience, and used it to correct advice the trade itself gives.
- **Every quote is looked up in its saved page, by a script.** Before it goes into the base, a stronger model opens that page to see whether it really says so.
- **A critic attacks the goal as well as the answer.** It asks whether this is the right thing to look for at all.
- **It never starts over.** `map.md` keeps what was searched, with which words, and what is still fog. Any later session goes on from there.
- **Your own notes are the seed.** A list, a draft, class notes: it grows them, and checks what they say.

## Once the base is there

You go on asking as before: "review this". One line in your `AGENTS.md` or `CLAUDE.md` tells Claude when to open it, and the base stays out of its context until then:

1. **A sheet for each kind of work**: the questions an expert would put to it, and how it looks when it is right and when it is wrong.
2. **A lookup.** Claude decides what it has to say, then looks up evidence for all of it in one go, and gets a few claims for each point, with who said it in what words.

So the base can grow far past what any model can read at once, and a review still reads only a sheet and a few claims. What Claude looked for and didn't find is where the next round begins: **the base grows where you use it.**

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
  B --> U[an AI at work<br>sheet, then lookup]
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
- **Google only if you say so.** The lookup goes by shared words, or by meaning with Google's models, which finds far better. That is off until you set both `GEMINI_API_KEY` and `RESEARCH_GOOGLE=yes` and run `embed` on the base once. Then Google gets the claims with their records and, at each lookup, the sentences about your work that Claude asks with, along with what it noted while working. It costs about three cents for a thousand claims, then about 0.05 cents per point looked up.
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
