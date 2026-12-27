---
name: recursive-deep-research
description: Deep research for when even the question is not known. Maps the ground, sends out many cheap search agents, saves every source, checks each quote against it, and lets what one round found change how the next one searches. Always ends in an answer, and can grow a sourced knowledge base as well. Use when something wanted was not found though other words were tried, when the same approach keeps failing, when the user asks what they are missing or does not know what to ask, for an important judgement where it is unknown whether all the options are in sight, to build a base an AI will consult again and again, and to go on with a map.md it left. Not for one missing fact, a choice between known options, or an ordinary introduction to a subject.
license: MIT
compatibility: Needs web search, Node.js 20 or later and curl; pdftotext (poppler) to read PDFs. Written for Claude Code, whose agents it brings along; other tools can use the texts.
---

# Recursive deep research

A loose idea has arrived, wrapped in fog: what has to be known about it isn't visible yet. This skill charts the ground as a **map**, digs where it matters, and does so again with what it learned.

Where the options are known, or one fact is missing, ordinary research is enough, and "research this thoroughly" alone doesn't call for this. When an ordinary look showed that the question itself was wrong, or an area nobody had named, start it yourself with one round, and tell the user in one line what it is for, where it will stop and what it costs (four rounds have taken about an hour, 26 finders and 6 million tokens). When the user names it, or says they don't know what to ask, just start.

## Two modes
| | Explore | Accumulate |
|---|---|---|
| For | an answer, a way out, a judgement, a beginning; used once | a base that will be consulted again and again, in a field models know badly and that stays true for years |
| Leaves | the answer, and the map and finds it came from | the answer, and the base: refined pages, their short version, the originals |
| Then read | `explore.md` beside this file | `accumulate.md` beside this file, and `explore.md` for the answer |

Either way the question that set it going gets its answer, told to the user in the reply itself: a map or a base is never handed over in its place.

In a field that changes by the month a base does harm: whoever consults it instead of searching gets the old answer and doesn't notice. Explore there, and keep the map. Which areas there are, who knows first, which words find it and what turned out false age slowly; the answers are fetched anew each time, from the map.

What explore found goes on in accumulate, on the same map, once someone or something is known that will keep consulting it. A project that already has its own map, format or method for this keeps it: use those, and take from here only what they lack.

## What must hold
1. **Start without knowing what is not known.** What the user said is the starter, not the scope: "it turns out this is needed too" is what a round is for. What they say about the subject is a lead to check, not a source.
2. **Depth and breadth both widen by themselves.** A round that comes back with more branches than it left with is normal. A list of areas fixed at the start closes the breadth.
3. **The more is found, the better the criteria**: the words to search with, the places to trust, how the field divides, what counts as good there. Each round, write down what it showed about the way of searching, and put that into the next briefs. This is the recursion; a round that changes nothing in the way of searching says why.
4. **Step back a level** at the start, at the end, and in between when something is off. Climb the goal one level at a time until the reasons run out, and work at the highest level still open; the request's own wording is usually the lowest. Turn what the request takes as settled into questions. Restate the task as a verb, and look at the other fields whose work is that verb. Ask what already exists that does it, and what we just learned that we had not known to look for. Stop climbing when the answer no longer changes what you do next.

There is no fixed number of rounds and no fixed order. You judge.

## You are the lead
You keep the goal, the map and the criteria, and choose what to dig. That takes a session that can start agents; an agent itself usually can't. You don't search: hand it out, many at once, and read the replies and the first line of each find, going down to a quote or a source only when a choice hangs on it.

| Agent | Does |
|---|---|
| `recursive-deep-research:finder` (the cheapest model) | searches, saves what it read, writes one finds file |
| `recursive-deep-research:checker` | opens the saved source behind a find and writes on the find what it really says |
| `recursive-deep-research:refiner` | turns the checked finds of one area into pages (accumulate) |
| `recursive-deep-research:critic` | says whether this is the right goal and way, and what is missing |

A finder has seen neither this skill nor the conversation. Its brief is all it knows:

```
Folder: <the effort's folder, absolute>
Write: finds/<area>/<question>.md   (without the map: finds/_sweep/<date>-<viewpoint>.md)
For: <who will use this, for what>
Find: <one question; or, wide, "what does someone who does this well have on their list?", from one named viewpoint>
Known: <what the map already holds near this, and which of it nobody has checked; leave this line out for a finder sent without the map>
Criteria: <words that worked, places to trust or avoid, what counts as good here; leave out likewise>
```

A question for digging names what is missing and where it might be found; "look into this further" comes back as mush. A question that already holds its answer ("how do checks turn out to check nothing?") brings back that answer, so finders who agree after such questions confirm nothing, and neither do finders who all bring the same source (the check counts those); ask from the other end too. Where the tool you run in has no such agents, give its cheapest model the text of `agents/finder.md` with the brief, its paths written out in full; `checker.md`, `refiner.md` and `critic.md` lie beside it (`agents/` is two folders above this file). Where no agent can be started at all, do their work yourself, one text after the other, a question at a time. A finder of another company's model (where one is at hand) sees past what the others are all blind to.

## The program
Pages are saved and quotes checked by a program, and this plugin doesn't hold one: it holds its description, `program.md` beside this file. Before the first finder goes out, have it made from that page as `<folder>/research.mjs` and put through the trial there. Give the page to an agent on a mid-size model, with the folder; what you need back is the result of the trial. Tell the user in one line that a program is being made in the research folder and what it does. Don't send finders before it has passed: a check that lets wrong quotes through is worse than none.

## The map
`map.md` is an index, not a store: a find lives in its file, and the map only gists it and links. A later session sees from it alone how far the ground is known.

```markdown
# <topic>
Goal: <what reaching the end looks like: who will use it, for what>
In the user's words: <what they said about this, and what they want or fear in general that bears on it; word for word>
Settled: <what the user or a round has decided>

| Area | State | Date | Searched (where, with what words) | Open questions | Finds |
|---|---|---|---|---|---|
| [name](finds/name/) | digging | 2026-01-31 | ... | the next few, sharp enough to hand out | one-line gist |

## Not yet nameable
<the suspected question, the ground you can tell is there but can't yet put into a question>

## Out of scope
<ruled out, each with why>

## Way of searching
<the present criteria, rewritten; a line per round on what changed in them and why, with links to its sweeps' files>
```

State is one of: not visited, skimmed, digging, nothing found, blocked (by what), enough for now. Blocked never counts as nothing found, and neither does a finder that came back with little and stopped before it had tried other words. An area isn't enough for now while a record of the project's own that belongs to it was read only in part.

**Question or fog?** The test is whether you can state the question precisely now, not whether you can answer it now. Don't cut the fog into question-sized pieces.

Write the map before finders go out and after they come back. Whoever resumes runs the check first: it names finds the map doesn't know.

## A round
- **Fill the map.** Some finders get the map and what is open. Others get only what it is for, each from another place: another field, another language, the opposing side, someone who failed at it. What the project already holds is searched the same way. Names and areas they met on the way go on the map.
- **Set the criteria** again from what came back. Put each find under an area that exists, or say what is new and why nothing existing fits; when the division itself was wrong, regroup.
- **Dig**: what would overturn the present answer, what use needs now, where advice conflicts.
- **Check** whatever an answer or the next direction rests on. What is said about the user's own place ("we don't have this") is a find like any other: searched under several names, with its file, and checked. Cheap finders quote correctly and still misread what the quote means, and an answer written before the check says more than the finds do: read it again against them.
- **Try what you put together yourself.** A rule or a number made by joining several finds stands in no source, so neither the check nor the checker can see that it is wrong. Work it through on a case or on made-up numbers before it goes into the answer (keep that in `calc/`), and say there that it is yours.
- **Criticise and step back**, then choose the next. When a premise fell, look again at every answer and page that rested on it.

**The way of one find is fixed; what to dig next is free.** A find is a line that begins with its state: `[found]`, then `[checked]` or `[wrong: what the source really says]`, and in accumulate mode `[filed <claim>]` or `[cut: why]`. Nobody keeps a separate log of it.

Run at the end of each round:

    node "<folder>/research.mjs" check <folder>

It says how much it read, counts finds by state and area, and names quotes that are not in their saved source, finds the map doesn't name or that came in after it was written, an answer that rests on what nobody checked, dead links and files grown too long to open. It reports; you decide. Where Node is missing, say so to the user before the first round: then no source is saved and no quote is checked.

## The critic
Call it before the first round, given only what it is for: that costs less than one finder and makes the first briefs better. Call it with the folder after a round that changed the direction, after one that added nothing, and before stopping. Give it the user's own words each time, not your reading of them: critics given only the map's goal missed what those with the words found. It stands in for a limit on rounds. Take its criticism of a find only where the source bears it out; fixes taken on a critic's word alone have cut away true things. Change the way of searching yourself; a different goal goes to the user, with what you recommend.

---
Edited from Matt Pocock's `wayfinder` and `research`, Vinta's `blindspot`, Hermes Agent's `llm-wiki` and rankinbc's `RecursiveResearch` (all MIT, see `LICENSE`), and from its author's own way of working.
