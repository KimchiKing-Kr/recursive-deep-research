# Recursive Deep Research

> [!WARNING]
> **This shreds tokens.** One knowledge base took 17 million, one answer 3 to 6 million, mostly of the cheapest models.

**Name a subject, and Claude Code builds a knowledge base on it that reaches past what you would have asked for.** Cheap agents search in rounds. The words, works and people one round brings decide where the next one goes, also out of the subject. Every source is saved, and every quote is checked against it. An AI, or you, can look things up in the result long afterwards, also where nothing can be searched.

[![test](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml/badge.svg)](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-2f6f5e.svg)](LICENSE) · [한국어](README.ko.md)

## Install

In Claude Code 2.1.275 or later, with [Node.js](https://nodejs.org) 20 or later on your machine:

```
/plugin install recursive-deep-research --marketplace KimchiKing-Kr/recursive-deep-research
```

Then say what you are after:

- *"Build a knowledge base on 19th-century railway signalling that my agents can look things up in."*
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
- **[`directory/`](directory/)** is an edition for Anthropic's plugin directory, which takes texts only from most publishers. It holds the script as a [blueprint](directory/skills/recursive-deep-research/program.md), and Claude builds it on first use. Three scripts built that way judged 300 real and deliberately broken quotes exactly as the one here does.

</details>

## Is it worth it?

Often not, so look here first. We had a strong model answer real questions in three ways: on its own, with an ordinary web search, and with a finished base. Two AI readers, Claude and GPT, ranked the answers without being told which was which. The numbers are the average place out of three, so lower is better.

| | on its own | ordinary search | with the base |
|---|---|---|---|
| Escape rooms, 8 concrete problems | 2.2 | 2.0 | **1.8** |
| A second field, 8 concrete problems | 2.7 | **1.6** | 1.75 |
| The second field, "tell me what I don't know to ask" (one question) | **1.5** | 2.0 | 2.5 |

- **On a question you can put into words, a good model with a search does about as well**, for a fraction of the price.
- **A strong model already knew about half of what each base said.** So the base now marks what is news to it, and tells whoever consults it to draft an answer first and let the base mend it. Reading the base first made the answers worse.
- **We couldn't show that it is better at what nobody asks.** On the open question the two readers disagreed, and each of the three answers had useful points the others lacked.

This was small: AI readers, one answer per question, two fields. We didn't measure what a person learns by reading a base, or what it gives an AI that can't search.

| Take it when | Use ordinary search or built-in deep research when |
|---|---|
| something will consult the result again and again, above all where it can't search | one question needs an answer |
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
  F --> S[(every page saved,<br>every quote checked<br>by script)]
  S --> C[checker<br>does the source<br>really say that?]
  C --> M[(map.md<br>what is known,<br>what is still fog)]
  M -- words, works, people, gaps:<br>where to look next --> F
  C --> R[refiner<br>pages, words,<br>criteria]
  R --> B([knowledge base])
  C --> A([answer.md])
```

1. **The first round looks wide**: what this field consists of, what its own people call things, who teaches it and who argues. Some finders get the map of what is known and others don't, so that they don't all look where it already points.
2. **What came back chooses the next round**: words nobody here knew, works the sources refer to, gaps. A few finders each time follow a lead out of the subject, into the crafts it borrows from. In the base on escape rooms that led to research on how people remember an experience, which mended advice the trade itself gives.
3. **A script looks up each quote in its saved page.** Then a stronger model opens the page behind it, because cheap agents quote correctly and still misread.
4. **Checked findings become pages.** Each claim carries its quote and source, and is tagged with the occasions someone would come with. Out of these the plugin draws questions to judge finished work by, and tries them on real examples.
5. **A critic asks what is missing** and whether this is the right thing to look for at all.
6. **A base rests, it doesn't end.** `map.md` shows what was searched, with which words and when, so any later session can go on.

It runs in a session of its own where it can, so that it doesn't fill up or block the one you are working in.

<details>
<summary>What a base looks like</summary>

| Layer | Holds | For |
|---|---|---|
| shortest | the claims alone, no dates, no sources; one list per occasion, and one of what is news | reading, or loading into another tool |
| pages | each claim with its quote and its source | looking something up |
| originals | every page as it was fetched | proving it |

The one on escape rooms took three rounds, 78 agents and somewhat under two hours: 1,767 findings, 992 claims on 105 pages in 23 areas. Its faults were instructive too: it passed on a wiring rule of the trade that makers of the part warn against. A rule like that is now held against what the maker says.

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

You get **`answer.md`**: the answer, what it rests on, what was turned down and why, what is still open. The run in the picture asked about this very repository. You can read [the first answer](examples/getting-recommended-by-ai/answer-first-draft.md), [the final one](examples/getting-recommended-by-ai/answer.md) and [the whole folder](examples/getting-recommended-by-ai/).

A single agent asked the same thing took 2 minutes and 185,000 tokens, and its answer was good. Two AI readers who weren't told which was which split one to one. The long run had found what the short one never looked for: the assistant's own search, and that maker's count. It had also skipped plain advice, which was then added.

## What it does on your machine

- **It needs** Claude Code with web search, [Node.js](https://nodejs.org) 20 or later and `curl`, and `pdftotext` (from poppler) if it is to read PDFs. No API key, no package, no server, no hook.
- **It runs one script**, `scripts/research.mjs`, which fetches pages with `curl`, compares quotes and writes the short layer of a base. It sends nothing anywhere else. Your search queries go to the web search Claude uses.
- **It writes only in the research folder**, `knowledge/<topic>/` for a base; an answer is made in a temporary folder, and only the answer and its map go to `docs/research/<date>-<topic>/`.
- **There is no built-in cap on tokens.** Each search agent takes 140,000 to 330,000. Give it a limit in your request. When you stop it, the map holds what was found, so you can go on later.

<details>
<summary>Permissions, Exa, pages it can't save</summary>

- Agents write their findings files themselves, so let file edits through (accept-edits or auto mode), or you will be asked for each one. To let the script run without asking each time, add this to your permission rules: `Bash(node *recursive-deep-research*/scripts/research.mjs *)`.
- Search agents can use [Exa](https://exa.ai) if you have that connector. Without it they use Claude's own web search.
- Pages behind a login, and pages that show nothing without JavaScript, can't be saved. Findings from them are kept, marked as not saved, and the check counts them.

</details>

## Tested how

- 35 tests of the script and of the plugin's own files, on Linux, macOS and Windows (one, about PDFs, is skipped on Windows): `node --test tests/*.test.mjs`.
- One base built from nothing, and the comparisons above.
- Not tested: a base beyond a few thousand findings, and leading it with tools other than Claude Code.

## Credits

Edited together from Matt Pocock's [`wayfinder` and `research`](https://github.com/mattpocock/skills), Vinta's [`blindspot`](https://github.com/vinta/hal-9000), Nous Research's [`llm-wiki`](https://github.com/NousResearch/hermes-agent) and rankinbc's [`RecursiveResearch`](https://github.com/rankinbc/RecursiveResearch), all MIT, and from the author's own way of working. Changes are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

If it found you something you hadn't known to ask for, a star helps the next person find it.

[MIT](LICENSE)
