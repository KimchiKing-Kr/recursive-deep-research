---
name: recursive-deep-research
description: Grows a sourced knowledge base on a subject, round after round, to hold also what nobody would have thought to ask for. Many cheap search agents bring finds, and what they bring (the field's own words, the works and people it refers to, the gaps) decides where the next round goes. Every source is saved and every quote checked against it. The same way, kept only for a while, answers one question. Use when the user names a subject to map or to build a knowledge base on, when an AI will consult the result again and again, when something wanted was not found though other words were tried, when the same approach keeps failing, when the user asks what they are missing or does not know what to ask, for an important judgement where it is unknown whether all the options are in sight, and to go on with a map.md it left. Not for one missing fact, a choice between known options, or an ordinary introduction to a subject.
license: MIT
compatibility: Needs web search, Node.js 20 or later and curl; pdftotext (poppler) to read PDFs. Written for Claude Code, whose agents it brings along; other tools can use the texts.
allowed-tools: Bash(node "${CLAUDE_SKILL_DIR}/scripts/research.mjs" *) PowerShell(node "${CLAUDE_SKILL_DIR}/scripts/research.mjs" *)
---

# Recursive deep research

At the start nobody here knows the field, so nobody knows what to look for in it either. A first look brings its words, its people and its quarrels; those show what to look for next; and what comes back shows how to look better. Go round often enough and there is a base that knows more than whoever asked.

What it is after is **what nobody would have asked for**. A search answers its question, so it fails when the question was wrong and can't even begin when nobody knew there was something to ask. Here the finds choose the way, and the way leads out of the subject: begun on one narrow kind of work, a base ends up with what holds for all such work, and with crafts nobody would have connected with it. Some of these ways lead nowhere; that is what the others cost.

What it isn't: a way to answer an ordinary question better. In blind comparisons a strong model with an ordinary search did about as well as the same model with a finished base, at a small part of the price. So say what it costs before a base is begun, and keep it for what a search doesn't reach.

**The base is the point.** It grows by rounds, and whoever opens it has what was found, long after this session and also where nothing can be searched.

**An answer is the same thing, kept only for a while.** The finds are stacked the same way in a temporary folder, the answer is written out of them, and of the rest only the map stays. When someone wants to come back to it after all, move the folder and go on from `base.md`: its pages are made out of the finds that lie there.

Which of the two it is follows from what will happen to it. Someone or something will keep consulting it, or a subject was named and no question: a base. One question, one decision, a way out: an answer. In a field that changes by the month a base does harm, since whoever consults it gets the old answer and doesn't notice; answer there, and keep the map. Which areas there are, who knows first and which words find it age slowly.

Where the options are known, or one fact is missing, ordinary research is enough. When an ordinary look showed that the question itself was wrong, or an area nobody had named, start this yourself with one round, and tell the user in one line what it is for, where it will stop and what it costs (four rounds have taken about an hour, 26 finders and 6 million tokens). When the user names it, or says they don't know what to ask, just start. A project that has its own map, format or method for this keeps it: take from here only what it lacks.

## What must hold
1. **Start without knowing what is not known.** What the user said is the starter, not the scope: "it turns out this is needed too" is what a round is for. What they say about the subject is a lead to check, not a source.
2. **Depth and breadth both widen by themselves.** A round that comes back with more branches than it left with is normal. A list of areas fixed at the start closes the breadth.
3. **What is found says where to go next.** The words a field uses, the works its people refer to, the names that keep coming up: each is a door nobody here knew of. Where one leads out of the subject, go and look: whether it was beside the point can only be told afterwards. This is what makes it recursive, and it is the first thing to be dropped when a round is planned from your own head.
4. **The more is found, the better the criteria**: the words to search with, the places to trust, how the field divides, what counts as good there. Each round, write down what it showed about the way of searching, and put that into the next briefs.
5. **Step back a level** at the start, at the end, and in between when something is off. Climb the goal one level at a time until the reasons run out, and work at the highest level still open; the request's own wording is usually the lowest. Turn what the request takes as settled into questions. Restate the task as a verb, and look at the other fields whose work is that verb. Ask what already exists that does it, and take it apart. Stop climbing when the answer no longer changes what you do next.

There is no fixed number of rounds and no fixed order. You judge.

## Starting
**A subject is enough**, without any question. Then the first question is what there is: which areas, called what by those who work in it, taught and argued about by whom. Who it is for is then whoever works in that field, and what they come with (the troubles they have, the pieces they make and judge) is one of the first things to find. A narrow request ("collect what is known about X") is taken as it stands and as the door to what X is part of.

**What the user hands over** (notes, a list, somebody's sayings, a draft, their own way of dividing the subject) is seed. Save it (`save <folder> --file <path>`); each thing it says about the subject is a lead for a finder. What a named person teaches in it is that person's view and may be filed as such; what the user believes may not, or it comes back to them as knowledge. What they decided about their own work stands. When they have a division of the subject of their own, it is one of the two below.

**A base:** read `base.md` beside this file before the first round; it says also what to begin with.

**Folder.** A base: where the repository already keeps such knowledge, else `knowledge/<topic>/`. An answer: a folder in the system's temporary directory. Search the folders of earlier runs first; when a map of this subject exists, go on from it.

**A place of its own.** The rounds fill the lead's context and go on for hours. So in a session that has other work, or for a base, the leading is done elsewhere, and only the outcome comes back:
- a new session or thread for it, where the tool you run in can open one or the user can;
- or one agent, told to read this file and lead, where agents can start agents of their own (Claude Code lets them, three layers deep, unless that is turned off; an agent without the tool to start others can't lead).

Whoever leads knows nothing of this conversation: it gets the user's own words, whole, what it is for, the folder, and what was decided. Start it fresh rather than as a copy of this conversation, which would carry everything along. Where neither can be had, or for a round or two in a session with nothing else to do, lead here. Either way what matters is in the files, not in your memory: after a compaction, or on coming back, read `map.md` before anything else.

## You are the lead
You keep the goal, the map and the criteria, and choose what to dig. You don't search: hand it out, many at once, and read the replies and the first line of each find, going down to a quote or a source only when a choice hangs on it.

| Agent | Does |
|---|---|
| `recursive-deep-research:finder` (the cheapest model) | searches, saves what it read, writes one finds file |
| `recursive-deep-research:checker` | opens the saved source behind a find and writes on the find what it really says |
| `recursive-deep-research:refiner` | turns the checked finds of one area into pages, or draws the criteria for one occasion out of the pages and tries them on examples |
| `recursive-deep-research:critic` | says whether this is the right goal and way, and what is missing |

A finder has seen neither this skill nor the conversation. Its brief is all it knows:

```
Folder: <the effort's folder, absolute>
Write: finds/<area>/<question>.md   (without the map: finds/_sweep/<date>-<viewpoint>.md)
For: <who will use this, for what>
Find: <one question; or wide, "what does this field consist of, and what do its people call it?", from one named viewpoint; or the leads to follow, by name; or an example to bring, with what people said about it>
Known: <what the map already holds near this, and which of it nobody has checked; leave this line out for a finder sent without the map>
Criteria: <words that worked, places to trust or avoid, what counts as good here; leave out likewise>
```

A question for digging names what is missing and where it might be found; "look into this further" comes back as mush. A question that already holds its answer ("how do checks turn out to check nothing?") brings back that answer, so finders who agree after such questions confirm nothing, and neither do finders who all bring the same source (the check counts those); ask from the other end too. Where the tool you run in has no such agents, give its cheapest model the text of `agents/finder.md` with the brief, its paths written out in full; `checker.md`, `refiner.md` and `critic.md` lie beside it. Where no agent can be started at all, do their work yourself, one text after the other, a question at a time. A finder of another company's model (where one is at hand) sees past what the others are all blind to.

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
- **Let the last round choose.** The next questions come from what it brought, and from three places each time: the leads (the check lists the words, works, people and places its sources refer to and nobody has followed; one met once can be worth more than one everybody names; one that isn't worth it goes under "Out of scope", by its name, but never only because it lies outside the subject), the gaps (what every finder came back without, an area that stayed thin, what use could not find), and what a conclusion leans on that stands on one thin source. What you thought of by yourself comes after these. From the second round on, a few finders each time get a lead that leads out: a field, a craft or a discipline your sources borrow from, asked wide ("what is there, and what do its people know?"), not "what of it is of use to us?", which brings back only what you had thought of already. What they find that bears on nothing yet stands on the map as an area of its own, skimmed.
- **Fill the map.** Some finders get the map and what is open. Others get only what it is for, each from another place: another field, another language, the opposing side, someone who failed at it. The first round is all of this kind, and wide: its harvest is the field's own words and concepts. After it, an agent that hasn't seen your division of the subject (or the user's) divides it from the finds, and the two are compared: where they differ, somebody has missed something. Later rounds keep some of it, or the search closes on itself. What the project already holds is searched the same way.
- **Set the criteria** again from what came back. When a rule of searching or of filing turned out wrong, what was done under it is looked at again, not only what comes next. Put each find under an area that exists, or say what is new and why nothing existing fits; when the division itself was wrong, regroup.
- **Dig**: what would overturn the present answer, what use needs now, where advice conflicts. The first round mostly brings names and opinions; for a base the digging asks how: what somebody does, in which order, how much of it, what they do when it goes wrong. What someone at work could act on is what goes on a page; it doesn't choose where to look, or everything that seems beside the point is cut before anyone has seen it.
- **Look at the wider field** a base's subject is a part of, in the same way but apart from it; which field that is, the leads often know better than you. Where the two part is what the subject is really about, and each such place is one to dig.
- **Take examples apart** (`base.md`): finders bring finished work the subject is there to produce, and how people took it, praise and complaint alike; the refiner holds it against the criteria.
- **Check** whatever an answer, a page or the next direction rests on. What is said about the user's own place ("we don't have this") is a find like any other: searched under several names, with its file, and checked. Cheap finders quote correctly and still misread what the quote means.
- **Try what you put together yourself.** A rule or a number made by joining several finds stands in no source, so neither the check nor the checker can see that it is wrong. Work it through on a case or on made-up numbers first (keep that in `calc/`), and say that it is yours.
- **Criticise and step back**, then choose the next. When a premise fell, look again at every answer and page that rested on it.

**The way of one find is fixed; what to dig next is free.** A find is a line that begins with its state: `[found]`, then `[checked]` or `[wrong: what the source really says]`, and in a base `[filed <claim>]` or `[cut: why]`. Nobody keeps a separate log of it.

Run at the end of each round:

    node "${CLAUDE_SKILL_DIR}/scripts/research.mjs" check <folder>

(where that name stands unfilled, it is the folder of this file). It says how much it read, counts finds by state and area, lists the leads nobody followed (`leads` in place of `check` lists them all), and names quotes that are not in their saved source, finds the map doesn't name or that came in after it was written, an answer that rests on what nobody checked, dead links and files grown too long to open. It reports; you decide. Where Node is missing, say so to the user before the first round: then no source is saved and no quote is checked.

## The base
Checked finds become pages, words, criteria and a short version of it all: `base.md` beside this file says how. A question that came with the subject gets its answer in the reply as soon as the first pages carry one; a base is never handed over in its place.

## The answer
Dig what would overturn the present answer rather than what would support it, and check only what it rests on. Once, when an answer stands, ask in the past tense: "it's three months later and this failed: what broke?" What it names is dug up, or goes under what is still open.

`answer.md` is short, main point first, in the language of whoever will read it. Draft it as soon as an answer shows: the check then lists what it rests on that nobody has checked, and that list is the checker's brief. An answer written before the check says more than the finds do: read it again against them.

- the conclusion, and what it rests on, each with its words and its `sources/...` path;
- a line for every part of what was asked, also the part anyone would have told them: what was only skipped looks like what was found wanting;
- what turned up that nobody had asked about, and what it changes;
- the options turned down, each with why;
- what starting it takes, when the user is new to this: what has to be known first, where to begin;
- what is still open, and how far it was searched;
- what would reopen it.

Tell it to the user in the reply itself. After each round and at the end, put the map and the answer where they last:

    node "${CLAUDE_SKILL_DIR}/scripts/research.mjs" export <temporary folder> <docs/research/<date>-<topic>, or where the project keeps such notes>

It writes the web address and the day it was read in place of each saved source, since the stack itself goes with the temporary folder; so the answer has to make sense without it. The leads nobody followed go with the map, and the user's own words stay out of it. Say that in the reply, and that all of it can still be made a base while the folder is there (move it).

## The critic
Call it before the first round, given only what it is for: that costs less than one finder and makes the first briefs better. Call it with the folder after a round that changed the direction, after one that added nothing, and before stopping. Give it the user's own words each time, not your reading of them: critics given only the map's goal missed what those with the words found. Take its criticism of a find only where the source bears it out; fixes taken on a critic's word alone have cut away true things. That something is extreme, or can't be proven, is no fault in a field where nothing can. Change the way of searching yourself; a different goal goes to the user, with what you recommend.

## Going on, and resting
One round leads to the next without asking the user. They can stop it at any time; the map is already up to date.

**An answer** stops when a sweep by finders without the map changes nothing in what it concludes or tells to do (a sweep that really ran: not blocked, not the same sources again), and the critic names nothing untried that could overturn it and that searching can reach. What searching can't reach (a trial, someone's own records, a page behind a login) goes under what is still open. An answer whose conclusion changed gets another sweep; one only put right or narrowed gets its new sentences checked. With no answer yet, an empty sweep is no reason to stop until the words, the language and the field were changed. When rounds go in circles, ask the critic, then go to the user with what was tried.

**A base** doesn't end, it rests: when each area that matters for what it is for has been dug, the leads have been followed or ruled out, those that lead out of the subject among them, and a fresh session got real questions answered from it. Then say what it knows, what it doesn't, and what the next rounds would bring. It resumes from the map, first of all with what use didn't find in it.

**"Keep going"** means until the user says stop, or the limit they named is reached; without a limit, say once what a round costs. Then nothing rests while there are leads, open questions, areas only skimmed or a neighbouring field left; when they run out, look for what is new since the dates on the map. What was blocked isn't tried over and over, and a round that brings nothing anyone could use is a sign to step back, not to send more. Where the tool has a way to run something again and again, use it, so that the work doesn't stand still because a turn ended.

---
Edited from Matt Pocock's `wayfinder` and `research`, Vinta's `blindspot`, Hermes Agent's `llm-wiki` and rankinbc's `RecursiveResearch` (all MIT, see `LICENSE`), and from its author's own way of working.
