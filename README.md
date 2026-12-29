> [!WARNING]
> **This shreds tokens.** One knowledge base took 17 million, one answer 3 to 6 million, mostly of the cheapest models.

# Recursive Deep Research

**An AI that does your work should see what an expert in the field would look at, without being told to.** Name the field, and this Claude Code plugin builds a knowledge base for it: cheap agents search in rounds, and the words, works and people one round brings decide where the next one goes, also out of the subject. From then on, whichever AI reviews, plans or makes something in that field works from the base, and names who said, saw or measured what.

[![test](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml/badge.svg)](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-2f6f5e.svg)](LICENSE) · [한국어](README.ko.md)

## Install

In Claude Code 2.1.275 or later, with [Node.js](https://nodejs.org) 20 or later on your machine:

```
/plugin install recursive-deep-research --marketplace KimchiKing-Kr/recursive-deep-research
```

Then say what you are after:

- *"Build a knowledge base on museum labels. I want an AI to review ours, with grounds for every point."*
- *"Here are my notes on running a small bakery. Grow them into everything someone in that trade would know."*
- *"I don't even know what to ask about this. Find out what I should be asking."*
- *"I've searched this three different ways and it isn't there. What am I missing?"*

A subject is enough; you don't need a question. The first two leave a base. The last two leave one answer, made the same way in a temporary folder.

<details>
<summary>Other ways to install, calling it by name, updating</summary>

- With the [skills](https://github.com/vercel-labs/skills) command line: `npx skills add KimchiKing-Kr/recursive-deep-research -g`
- In an older Claude Code: `/plugin marketplace add KimchiKing-Kr/recursive-deep-research`, then `/plugin install recursive-deep-research@recursive-deep-research`
- By name: `/recursive-deep-research:recursive-deep-research`
- To update: `/plugin marketplace update recursive-deep-research`. Claude Code doesn't do it by itself for other people's marketplaces unless you turn that on in `/plugin`.
- **Codex and others:** the instructions are plain text and the script is plain Node, so they can read `SKILL.md` and run it. The four agents are for Claude Code; elsewhere their texts serve as briefs. That way hasn't been tested much.
- **[`directory/`](directory/)** is an edition for Anthropic's plugin directory, which takes texts only from most publishers. It holds the script as a [blueprint](directory/skills/recursive-deep-research/program.md), and Claude builds it on first use. Three scripts built that way judged 300 real and deliberately broken quotes exactly as the one here does. It is of the first version: it has the search and the pages, not yet the sheets and the lookup.

</details>

## What the AI at work does with it

The base grows past what any model can read at once, so it isn't read. Three small things stand in front of it:

1. **One line in your `AGENTS.md` or `CLAUDE.md`** says when to open it. You go on asking for the work as before: "review this".
2. **A sheet for each kind of work**: about fifteen questions an expert would put to such a work, with how it looks when it is right and when it is wrong. They are drawn out of the base and tried on real examples.
3. **A lookup.** The AI settles its points first, then asks for grounds for all of them at once, and gets a few claims for each, with who said it in what words. When the base has nothing, it says so, and the point stands as the AI's own view.

What was looked for in vain is noted, and what the AI had to find elsewhere is left in the base for checking. The next round of research begins with both.

## What we measured

A strong model reviewed six pieces of work it hadn't seen, asking for grounds with every point: on its own, and with a finished base. Four AI readers, two Claude and two GPT, judged the reviews of each piece without being told which was which.

| | on its own | with the base |
|---|---|---|
| **Escape rooms**, three plans; a field the model knows well | | |
| how good the review was, average place among four ways of reviewing | 2.25 | 2.25 |
| grounds that fit the very spot they were given for | 47 of 96 | **85 of 96** |
| tokens for one review | 56,000 to 62,000 | 92,000 to 107,000 |
| **A kind of fiction the model knows less well**, three unpublished pieces; on its own it could search the web, and did | | |
| how good the review was, average place among four ways of reviewing | 3.1 | **1.6** |
| grounds that speak of that very situation (three of the readers) | 40 of 72 | 45 of 72 |
| tokens for one review | 119,000 to 157,000 | 134,000 to 165,000 |

- **Where the model knows the field, the base gives it grounds; where it knows it less, the review as a whole was better too.** In the second field the review with the base came first in 8 of 12 judgements, the one without in none. The readers called most of the gaps slight.
- **The lookup is what makes it cheap.** The same reviewers, before they were allowed to use it, read their way through the base by hand: 2.2 instead of 1.6, and 175,000 to 182,000 tokens.
- **A question you can put into words is better searched for.** On sixteen such questions an ordinary web search did about as well as a finished base, for a fraction of the price.
- **Of the first four claims the lookup brings, 96% were of use when it looked by meaning**, 38% when it looked by shared words. In the field of fiction, where much is taste, readers found some 40 to 60% worth citing: the AI has to choose. Looking by meaning needs a Google key (below).

This was small: AI readers, one review each, six pieces, no reader from the trade; the base on fiction had been tried on another work of the same author before.

| Take it when | Use ordinary search or built-in deep research when |
|---|---|
| an AI will do the same kind of work again and again, and should do it as someone from that field would | one question needs an answer |
| you want a field laid out, including the parts you didn't know were part of it | you want an ordinary introduction to a subject |
| your own notes should grow into something larger, with sources | you are choosing between options you already know |
| you looked, with other words too, and it isn't there | the subject changes by the month: a base would give old answers |

<details>
<summary>Others that may suit you better</summary>

| You want | Take |
|---|---|
| a report on a clear question, in minutes | the deep research built into your assistant, or [claude-deep-research-skill](https://github.com/199-biotechnologies/claude-deep-research-skill), which writes Markdown, HTML and PDF |
| what people said about something in the last month, on Reddit, X or YouTube | [last30days](https://github.com/mvanhorn/last30days-skill) |
| a wiki that several agent tools read and add to | [llm-wiki](https://github.com/nvk/llm-wiki) |
| to find what you hadn't thought to look for, with every quote checked against its page | this one |

</details>

## How it goes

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

1. **It begins with the work.** A strong model does a real piece of it without any help. What it doesn't see, guesses at or can name no grounds for is dug first.
2. **The first round looks wide**: what this field consists of, what its own people call things, who teaches it and who argues. Some finders get the map of what is known and others don't, so that they don't all look where it already points.
3. **What came back chooses the next round**: words nobody here knew, works the sources refer to, gaps. A few finders each time follow a lead out of the subject, into the crafts it borrows from. In the base on escape rooms that led to research on how people remember an experience, which mended advice the trade itself gives.
4. **A script looks up each quote in its saved page.** Then a stronger model opens the page behind it, because cheap agents quote correctly and still misread.
5. **Checked findings become pages, and pages become sheets.** Each claim carries its quote and source.
6. **A critic asks what is missing** and whether this is the right thing to look for at all.
7. **A base rests, it doesn't end.** `map.md` shows what was searched, with which words and when, so any later session can go on.

It runs in a session of its own where it can, so that it doesn't fill up or block the one you are working in.

<details>
<summary>What a base looks like</summary>

| Part | Holds | For |
|---|---|---|
| `index.md` and the sheets | how to work from the base, what to look at | read at every such work |
| shortest | the claims alone, no dates, no sources, one list per occasion | loading into another tool, searching without the script |
| pages | each claim with its quote and its source | the lookup, and reading |
| originals | the pages as they were fetched | proving it |

The one on escape rooms took three rounds, 78 agents and somewhat under two hours: 1,767 findings, 992 claims on 105 pages in 23 areas. Of 36 claims held against their sources by hand, 31 said exactly what the source says and 5 shaded it. One fault was instructive: it passed on a wiring rule of the trade that makers of the part warn against. A rule like that is now held against what the maker says.

</details>

<details>
<summary>The four agents and their models</summary>

| Agent | Model | Does |
|---|---|---|
| finder | a cheap one (Haiku or similar) | searches one question, saves what it read, writes one file of findings |
| checker | a mid-size one (Sonnet or similar) | opens the source behind a finding and writes what it really says |
| refiner | a mid-size one (Sonnet or similar) | turns checked findings into pages of the knowledge base |
| critic | the one you are using | says whether the goal and the way are right, and what is missing |

In Claude Code the plugin picks Haiku and Sonnet by itself. In another tool, use the models of that size you have there.

</details>

## When it is one answer

![It finds the question nobody asked. An example. Asked: how to get AIs to recommend a plugin. First answer: a recommendation won't bring the first stars, because the tools that find skills look at popularity first. Then the critic asks: doesn't the assistant have a plugin search of its own? The answer turns round: it does, and it showed no star counts. One maker traced 216 of 820 installs to Claude's own suggestions. A real run: 16 agents, 398 findings, about 30 minutes.](assets/answer-turned-round.en.png)

You get **`answer.md`**: the answer, what it rests on, what was turned down and why, what is still open. The run in the picture asked about this very repository, with an earlier version of the plugin. You can read [the first answer](examples/getting-recommended-by-ai/answer-first-draft.md), [the final one](examples/getting-recommended-by-ai/answer.md) and [the whole folder](examples/getting-recommended-by-ai/).

A single agent asked the same thing took 2 minutes and 185,000 tokens, and its answer was good. Two AI readers who weren't told which was which split one to one. The long run had found what the short one never looked for: the assistant's own search, and that maker's count. It had also skipped plain advice, which was then added.

## What it does on your machine

- **It needs** Claude Code with web search, [Node.js](https://nodejs.org) 20 or later and `curl`, and `pdftotext` (from poppler) if it is to read PDFs. No package, no server, no hook.
- **It runs one script**, `scripts/research.mjs`, which fetches pages with `curl`, compares quotes, writes the short layer of a base and looks claims up. A copy of it lies in the base, so that whoever uses the base doesn't need the plugin. Your search queries go to the web search Claude uses.
- **Google only if you say so.** Looking up by meaning uses Google's models. It is off until you set both `GEMINI_API_KEY` and `RESEARCH_GOOGLE=yes`, and run `embed` on the base once. Then Google gets the claims with their records and, at each lookup, the sentences about your work that the AI asks with. It costs about three cents for a thousand claims, then a twentieth of a cent a spot. Without it the lookup goes by shared words.
- **It writes in the research folder**, `knowledge/<topic>/` for a base, and one line into your `AGENTS.md` or `CLAUDE.md`, which it tells you about. An answer is made in a temporary folder; the answer, its map and what was calculated for it go to `docs/research/<date>-<topic>/`.
- **The base remembers what it was asked**: `use.tsv` and `finds/_use/` hold sentences about your work. In a repository others can see, keep them out of git.
- **There is no built-in cap on tokens.** Each search agent takes 140,000 to 330,000. Give it a limit in your request. When you stop it, the map holds what was found, so you can go on later.

<details>
<summary>Permissions, Exa, pages it can't save</summary>

- Agents write their findings files themselves, so let file edits through (accept-edits or auto mode), or you will be asked for each one. To let the script run without asking each time, add this to your permission rules: `Bash(node *recursive-deep-research*/scripts/research.mjs *)`.
- Search agents can use [Exa](https://exa.ai) if you have that connector. Without it they use Claude's own web search.
- Pages behind a login, and pages that show nothing without JavaScript, can't be saved. Findings from them are kept, marked as not saved, and the check counts them.

</details>

## Tested how

- 44 tests of the script and of the plugin's own files, on Linux, macOS and Windows (one, about PDFs, is skipped on Windows): `node --test tests/*.mjs`.
- Two bases built from nothing, and the comparisons above.
- Not tested: a base beyond a few thousand findings, and leading it with tools other than Claude Code.

## Credits

Edited together from Matt Pocock's [`wayfinder` and `research`](https://github.com/mattpocock/skills), Vinta's [`blindspot`](https://github.com/vinta/hal-9000), Nous Research's [`llm-wiki`](https://github.com/NousResearch/hermes-agent) and rankinbc's [`RecursiveResearch`](https://github.com/rankinbc/RecursiveResearch), all MIT, and from the author's own way of working. Changes are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

If it found you something you hadn't known to ask for, a star helps the next person find it.

[MIT](LICENSE)
