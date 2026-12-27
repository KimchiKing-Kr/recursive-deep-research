# Recursive Deep Research

**Deep research for when you don't know what to ask.** It maps the ground, sends out many cheap search agents in rounds, saves every page they read, and checks every quote against the saved page. What one round finds changes how the next one searches. It ends in one short answer, or in a sourced knowledge base that keeps growing.

## Two editions: this one comes with a blueprint

| | Its program | Where |
|---|---|---|
| **This edition**, from Claude's plugin directory | a blueprint, [program.md](skills/recursive-deep-research/program.md): Claude makes the program from it on first use and tries it out, in about ten minutes | you are looking at it |
| **The full edition** | ready made and tested | [the GitHub repository](https://github.com/KimchiKing-Kr/recursive-deep-research) |

The method is the same in both, and one of them is enough. The program saves the pages and checks the quotes.

## Say what you are after

- *"I've searched this three different ways and it isn't there. What am I missing?"*
- *"We decide on Friday and I have a feeling there are options nobody has told us about."*
- *"I don't even know what to ask about this. Find out what I should be asking."*
- *"Build a sourced knowledge base on 19th-century railway signalling that my agents can look things up in."*

It starts by itself on requests like these.

## When to use it, and when not

| Use it when | Use ordinary search or built-in deep research when |
|---|---|
| you looked, with other words too, and it isn't there | one fact is missing |
| the same approach keeps failing and the question itself may be wrong | you are choosing between options you already know |
| a decision is hard to undo and you can't tell whether all the options are in sight | you want an ordinary introduction to a subject |
| an AI will consult the result again and again | the answer is worth less than an hour and a few million tokens |

## How it works

1. A critic that has seen nothing but your words asks whether this is the right thing to look for.
2. Many finders search at once. Some get the map of what is known, others don't, so that they don't all look in the same place.
3. Every page is saved, and a program looks up every quote in its saved page.
4. A stronger model opens the page behind whatever the answer rests on and corrects what says more than its source.
5. The critic asks what would overturn the answer. New questions and better search words go into the next round.

You get `answer.md`, with what it rests on, what was turned down and why, and what is still open. Beside it lie the map, the findings and the saved pages. [A whole run to look through](https://github.com/KimchiKing-Kr/recursive-deep-research/tree/main/examples/getting-recommended-by-ai).

## What it does on your machine

- **It holds texts only: one skill and four agents.** No script, no server, no hook, nothing to install.
- **Claude writes one small program for it, in your research folder**, from the blueprint in [program.md](skills/recursive-deep-research/program.md), and tries it out before using it. The first time that takes about ten minutes and 150,000 tokens of a mid-size model; the next research folder can copy it. The program, `research.mjs`, fetches the pages the finders name with your machine's `curl`, looks up quotes in the saved pages, and makes the short version of a knowledge base. You can read it before it runs, and Claude asks for permission as it does for any command.
- **What leaves your machine:** search queries, to the web search Claude uses, and requests for the pages it reads. Nothing goes to the author of this plugin. Nothing is collected.
- **What stays:** only what is in the research folder (`docs/research/<date>-<topic>/` or `knowledge/<topic>/`). Delete the folder and it is gone.
- **It isn't cheap.** Each finder takes 140,000 to 240,000 tokens of a cheap model, and a run of several rounds a few million. It tells you what it will cost when it starts by itself. Give it a limit in your request, or stop it whenever you like.

It needs web search, Node.js 20 or later and `curl`, and `pdftotext` if it is to read PDFs. Without Node.js no page is saved and no quote is checked, and it says so. Pages behind a login, and pages that show nothing without JavaScript, can't be saved.

## Questions, faults, security

[Open an issue](https://github.com/KimchiKing-Kr/recursive-deep-research/issues), with what you asked and what came back.

Edited together from work by Matt Pocock, Vinta, Nous Research and rankinbc, all MIT: see [LICENSE](LICENSE).
