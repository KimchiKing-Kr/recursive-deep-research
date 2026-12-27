# Recursive Deep Research

**Deep research for Claude Code, for when you don't know what to ask.** Cheap agents search in rounds, a critic asks what everybody missed, and that question starts the next round. Quotes are checked against the saved page, and what couldn't be saved is marked. A run has taken from half an hour and 3 million tokens to an hour and 6 million, mostly of the cheapest model.

![It finds the question nobody asked. An example. Asked: how to get AIs to recommend a plugin. First answer: a recommendation won't bring the first stars, because the tools that find skills look at popularity first. Then the critic asks: doesn't the assistant have a plugin search of its own? The answer turns round: it does, and it showed no star counts. One maker traced 216 of 820 installs to Claude's own suggestions. A real run: 16 agents, 398 findings, about 30 minutes.](assets/answer-turned-round.en.png)

[![test](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml/badge.svg)](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-2f6f5e.svg)](LICENSE) · [한국어](README.ko.md)

## Install

In Claude Code 2.1.275 or later, with [Node.js](https://nodejs.org) 20 or later on your machine:

```
/plugin install recursive-deep-research --marketplace KimchiKing-Kr/recursive-deep-research
```

Then say what you are after. It starts by itself on requests like these, and you can stop it whenever you like:

- *"I've searched this three different ways and it isn't there. What am I missing?"*
- *"We decide on Friday and I have a feeling there are options nobody has told us about."*
- *"I don't even know what to ask about this. Find out what I should be asking."*
- *"Build a sourced knowledge base on 19th-century railway signalling that my agents can look things up in."*

<details>
<summary>Other ways to install, calling it by name, updating</summary>

- With the [skills](https://github.com/vercel-labs/skills) command line: `npx skills add KimchiKing-Kr/recursive-deep-research -g`
- In an older Claude Code: `/plugin marketplace add KimchiKing-Kr/recursive-deep-research`, then `/plugin install recursive-deep-research@recursive-deep-research`
- By name: `/recursive-deep-research:recursive-deep-research`
- To update: `/plugin marketplace update recursive-deep-research`. Claude Code doesn't do it by itself for other people's marketplaces unless you turn that on in `/plugin`.
- **Codex and others:** the instructions are plain text and the script is plain Node, so they can read `SKILL.md` and run it. The four agents are for Claude Code; elsewhere their texts serve as briefs. That way hasn't been tested much.
- **[`directory/`](directory/)** is an edition for Anthropic's plugin directory, which takes texts only from most publishers. It holds the script as a [blueprint](directory/skills/recursive-deep-research/program.md), and Claude builds it on first use. Three scripts built that way judged 300 real and deliberately broken quotes exactly as the one here does.

</details>

## When to use it, and when not

| Use it when | Use ordinary search or built-in deep research when |
|---|---|
| you looked, with other words too, and it isn't there | one fact is missing |
| the same approach keeps failing and the question itself may be wrong | you are choosing between options you already know |
| a decision is hard to undo and you can't tell whether all the options are in sight | you want an ordinary introduction to a subject |
| an AI will consult the result again and again | the answer is worth less than an hour and a few million tokens |

**It isn't cheap.** The run in the picture took 2.9 million tokens. An ordinary question is better asked the ordinary way.

<details>
<summary>Others that may suit you better</summary>

| You want | Take |
|---|---|
| a report on a clear question, in minutes | the deep research built into your assistant, or [claude-deep-research-skill](https://github.com/199-biotechnologies/claude-deep-research-skill), which writes Markdown, HTML and PDF |
| what people said about something in the last month, on Reddit, X or YouTube | [last30days](https://github.com/mvanhorn/last30days-skill) |
| a wiki that several agent tools read and add to | [llm-wiki](https://github.com/nvk/llm-wiki) |
| to find what you hadn't thought to look for, with every quote checked against its page | this one |

</details>

## What happens when you ask

```mermaid
flowchart LR
  W([your words]) --> K0[critic:<br>is this the right question?]
  K0 --> M[(map.md<br>what is known,<br>what is still fog)]
  M --> F[many finders<br>cheap model, in parallel]
  F --> S[(every page saved,<br>every quote checked<br>by script)]
  S --> C[checker<br>does the source<br>really say that?]
  C --> K[critic<br>what would<br>overturn this?]
  K -- new questions,<br>better search words --> M
  K --> A([answer.md])
  K --> B([knowledge base])
```

1. **A critic reads your words before anyone searches** and asks whether this is the right thing to look for. What you said is where it starts, not its limits.
2. **Many cheap agents search at once.** Some get the map of what is known. Others don't, so that they don't all look where the map already points.
3. **A script looks up each quote in its saved page.** Then a stronger model opens the page behind whatever the answer rests on, because cheap agents quote correctly and still misread.
4. **The critic asks what would overturn the answer.** Its questions, and the words and places that worked, go into the next round.
5. **It stops** when a search without the map changes nothing and the critic can name nothing untried that would overturn the answer.

You get **`answer.md`**: the answer, what it rests on, what was turned down and why, what is still open. Beside it lie the findings, the saved pages and `map.md`, which shows what was searched, with which words and when, so you can go on months later.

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

<details>
<summary>Building a knowledge base that lasts for years</summary>

Ask for a base and you get an answer as well as three layers, so that an AI never has to read all of it.

| Layer | Holds | For |
|---|---|---|
| shortest | the claims alone, no dates, no sources | loading into another tool's context |
| pages | each claim with its quote and its source | looking something up |
| originals | every page as it was fetched | proving it |

In a field that changes by the month a base does harm, because whoever consults it gets the old answer and doesn't notice. The plugin says so, and gives you one answer instead.

</details>

## Was the run in the picture worth it?

The question was this repository's own, and this page is laid out by the answer. You can read [the first answer](examples/getting-recommended-by-ai/answer-first-draft.md), [the final one](examples/getting-recommended-by-ai/answer.md) and [the whole folder](examples/getting-recommended-by-ai/), with its map and 398 findings.

A single agent asked the same question took 2 minutes and 185,000 tokens, and its answer was good. Two AI readers, Claude and GPT, compared the two answers without being told which was which, and split one to one. The long run had found what the short one never looked for: the assistant's own search, and that maker's count. It had also skipped plain advice that the short one gave, which was then added.

That is one question, so take it as an example and not as proof. The long run earns its cost when what you haven't thought of is what matters.

## What it does on your machine

- **It needs** Claude Code with web search, [Node.js](https://nodejs.org) 20 or later and `curl`, and `pdftotext` (from poppler) if it is to read PDFs. No API key, no package, no server, no hook.
- **It runs one script**, `scripts/research.mjs`, which fetches pages with `curl`, compares quotes and writes the short layer of a base. It sends nothing anywhere else. Your search queries go to the web search Claude uses.
- **It writes only in the research folder**, `docs/research/<date>-<topic>/` or `knowledge/<topic>/`.
- **There is no built-in cap on tokens.** Each search agent takes 140,000 to 240,000. Give it a limit in your request. When you stop it, the map holds what was found, so you can go on later.

<details>
<summary>Permissions, Exa, pages it can't save</summary>

- Agents write their findings files themselves, so let file edits through (accept-edits or auto mode), or you will be asked for each one. To let the script run without asking each time, add this to your permission rules: `Bash(node *recursive-deep-research*/scripts/research.mjs *)`.
- Search agents can use [Exa](https://exa.ai) if you have that connector. Without it they use Claude's own web search.
- Pages behind a login, and pages that show nothing without JavaScript, can't be saved. Findings from them are kept, marked as not saved, and the check counts them.

</details>

## Tested how

- 24 tests of the script and of the plugin's own files, on Linux, macOS and Windows (one, about PDFs, is skipped on Windows): `node --test tests/*.test.mjs`.
- Six requests that should or shouldn't start it, three runs each: 18 of 18 right (`claude plugin eval .`, 27 December 2026).
- Not tested: a base larger than a few hundred findings.

## Credits

Edited together from Matt Pocock's [`wayfinder` and `research`](https://github.com/mattpocock/skills), Vinta's [`blindspot`](https://github.com/vinta/hal-9000), Nous Research's [`llm-wiki`](https://github.com/NousResearch/hermes-agent) and rankinbc's [`RecursiveResearch`](https://github.com/rankinbc/RecursiveResearch), all MIT, and from the author's own way of working. Changes are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

If it found you something you hadn't known to ask for, a star helps the next person find it.

[MIT](LICENSE)
