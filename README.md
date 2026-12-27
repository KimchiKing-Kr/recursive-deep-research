![Recursive Deep Research: for when you don't know what to ask](assets/banner.png)

# Recursive Deep Research

**Deep research for Claude Code, for when you don't know what to ask.** It maps the ground, sends out many cheap search agents in rounds, saves every page they read, and checks every quote against the saved page with a script. What one round finds changes how the next one searches. It ends in one short answer, or in a sourced knowledge base that keeps growing.

[![test](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml/badge.svg)](https://github.com/KimchiKing-Kr/recursive-deep-research/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-2f6f5e.svg)](LICENSE) · [한국어](README.ko.md)

## Install

In Claude Code (2.1.275 or later):

```
/plugin install recursive-deep-research --marketplace KimchiKing-Kr/recursive-deep-research
```

In an older version: `/plugin marketplace add KimchiKing-Kr/recursive-deep-research`, then `/plugin install recursive-deep-research@recursive-deep-research`.

Or with the [skills](https://github.com/vercel-labs/skills) command line:

```
npx skills add KimchiKing-Kr/recursive-deep-research -g
```

Then just say what you are after:

- *"I've searched this three different ways and it isn't there. What am I missing?"*
- *"We decide on Friday and I have a feeling there are options nobody has told us about."*
- *"I don't even know what to ask about this. Find out what I should be asking."*
- *"Build a sourced knowledge base on 19th-century railway signalling that my agents can look things up in."*

It starts by itself on requests like these. To call it by name: `/recursive-deep-research:recursive-deep-research`.

## When to use it, and when not

| Use it when | Use ordinary search or built-in deep research when |
|---|---|
| you looked, with other words too, and it isn't there | one fact is missing |
| the same approach keeps failing and the question itself may be wrong | you are choosing between options you already know |
| a decision is hard to undo and you can't tell whether all the options are in sight | you want an ordinary introduction to a subject |
| an AI will consult the result again and again | the answer is worth less than an hour and a few million tokens |

### Others that may suit you better

| You want | Take |
|---|---|
| a report on a clear question, in minutes | the deep research built into your assistant, or [claude-deep-research-skill](https://github.com/199-biotechnologies/claude-deep-research-skill), which writes Markdown, HTML and PDF |
| what people said about something in the last month, on Reddit, X or YouTube | [last30days](https://github.com/mvanhorn/last30days-skill) |
| a wiki that several agent tools read and add to | [llm-wiki](https://github.com/nvk/llm-wiki) |
| to find what you hadn't thought to look for, with every quote checked against its page | this one |

## A real run

The question was one this repository had itself:

> "I'm publishing a free plugin for an AI coding assistant on GitHub. I think the way to get stars now is that when people ask their AI to find them a plugin, the AI recommends mine. How should I set up the repository for that?"

1. **Before any search** the critic asked whether stars are what a recommendation brings, or what it takes to get one.
2. **Round 1** (9 finders) led to [a first answer](examples/getting-recommended-by-ai/answer-first-draft.md): an AI's recommendation "will not bring the first stars", because the tools that find skills look at popularity first.
3. **The checker** opened the pages behind it and named more than a dozen sentences that said more than their source. **The critic** asked what nobody had: doesn't the assistant have a plugin search *of its own*?
4. **Round 2** (2 finders, one of them kept away from the map) turned the answer round. Claude does have one. When we tried it, popularity didn't show. And one maker had counted 216 of his 820 installs as coming from Claude's own suggestions.
5. Checker and critic once more, a few more sentences corrected, stop. [The answer](examples/getting-recommended-by-ai/answer.md) is what this page was set up from, and [the whole folder](examples/getting-recommended-by-ai/) is here: map, 398 findings with their quotes, and what was turned down.

**It cost** about 30 minutes and 2.9 million tokens in 16 agents, 11 of them on the cheapest model.

**Was it worth it?** A single agent asked the same question the ordinary way took 2 minutes and 185,000 tokens, and its answer was good. Two readers, a Claude and a GPT model, got both answers without being told which was which, and split one to one. The long run had what nobody would have thought to look for, the assistant's own search and that maker's count. It had also skipped plain advice the short one gave, such as topics and a preview picture. With that added, two fresh readers both preferred the long one, with moderate confidence. So for an ordinary how-to question, ask the ordinary way. This is for when what you haven't thought of is what matters.

## How it works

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

- **It looks for the question first.** What you said is where it starts, not its limits. A critic that has seen nothing but your words asks whether this is the right thing to look for before anyone searches.
- **Each round searches better than the last.** Which words worked, which places know first, how the field really divides: that goes into the next round's briefs. Some finders get the map. Others don't, so that they don't all look where the map already points.
- **Quotes are checked by a program, meaning by a second model.** Cheap agents quote correctly and still misread. So `research.mjs check` finds quotes that aren't on the saved page, and a stronger model opens the page behind whatever the answer rests on and corrects the finding on the spot.
- **A critic stands in for a round limit.** It stops when a sweep without the map changes nothing and the critic can name nothing untried that would overturn the answer.
- **You can pick it up again.** `map.md` shows what was searched, with which words, on what date, and what is still open.

| Agent | Model | Does |
|---|---|---|
| finder | a cheap one (Haiku or similar) | searches one question, saves what it read, writes one file of findings |
| checker | a mid-size one (Sonnet or similar) | opens the source behind a finding and writes what it really says |
| refiner | a mid-size one (Sonnet or similar) | turns checked findings into pages of the knowledge base |
| critic | the one you are using | says whether the goal and the way are right, and what is missing |

In Claude Code the plugin picks Haiku and Sonnet by itself. In another tool, use the models of that size you have there.

## What you get

**Explore** (a question, once): `answer.md`, with what it rests on, what was turned down and why, and what is still open. Beside it the map, the findings and the saved pages.

**Accumulate** (a field, for years): an answer as well, and a base in three layers, so that an AI never has to read all of it.

| Layer | Holds | For |
|---|---|---|
| shortest | the claims alone, no dates, no sources | loading into another tool's context |
| pages | each claim with its quote and its source | looking something up |
| originals | every page as it was fetched | proving it |

In a field that changes by the month a base does harm, because whoever consults it gets the old answer and doesn't notice. The plugin says so, and explores instead.

## What it needs, and what it does on your machine

- Claude Code with web search, [Node.js](https://nodejs.org) 20 or later and `curl`. `pdftotext` (from poppler) if it is to read PDFs. No package to install, no API key, no server, no hook.
- **It runs one script**, `scripts/research.mjs`: `save` fetches a page with `curl` from your own machine and stores it in the research folder, `check` compares the quotes, `compact` writes the short layer of a base. It sends nothing anywhere else.
- **It writes only in the research folder** (`docs/research/<date>-<topic>/` or `knowledge/<topic>/`). Agents write their findings files themselves, so let file edits through (accept-edits or auto mode), or you will be asked for each one.
- Finders can use [Exa](https://exa.ai) search if you have that connector. Without it they use Claude's own web search.
- **It isn't cheap.** Each finder takes 140,000 to 240,000 tokens of the cheapest model. It tells you what it will cost before it starts by itself. There is no built-in cap: give it a limit in your request, or stop it whenever you like. The map is kept up to date, so nothing is lost.
- **What it can't save:** pages behind a login, and pages that show nothing without JavaScript. Findings from such pages are kept, marked as not saved, and the check counts them.

To let the script run without asking each time, add this to your permission rules: `Bash(node *recursive-deep-research*/scripts/research.mjs *)`.

**Updating:** Claude Code doesn't update plugins from other people's marketplaces by itself unless you turn that on in `/plugin`. By hand: `/plugin marketplace update recursive-deep-research`.

**The edition in [`directory/`](directory/)** is for Anthropic's plugin directory, which takes texts only from most publishers. It has no script. Claude makes the same program on your machine from a [description](directory/skills/recursive-deep-research/program.md) and tries it out first, which takes about ten minutes. Two programs made that way judged 300 real and deliberately broken quotes exactly as the script here does.

**Other tools:** the instructions are plain text and the script is plain Node, so Codex and others can read `SKILL.md` and run it. The four agents are for Claude Code; elsewhere their texts serve as briefs. That way hasn't been tested much.

## Tested how

- 21 tests of the script and of the plugin's own files, on Linux, macOS and Windows (one, about PDFs, is skipped on Windows): `node --test tests/research.test.mjs`.
- Six requests that should or shouldn't start it, three runs each: 18 of 18 right (`claude plugin eval .`, 27 December 2026). One of them, a beginner asking what to know before keeping bees, set off an earlier wording by mistake, so the wording was changed.
- Not tested: a base larger than a few hundred findings.

## Credits

Edited together from Matt Pocock's [`wayfinder` and `research`](https://github.com/mattpocock/skills), Vinta's [`blindspot`](https://github.com/vinta/hal-9000), Nous Research's [`llm-wiki`](https://github.com/NousResearch/hermes-agent) and rankinbc's [`RecursiveResearch`](https://github.com/rankinbc/RecursiveResearch), all MIT, and from the author's own way of working. Changes are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

If it found you something you hadn't known to ask for, a star helps the next person find it.

[MIT](LICENSE)
