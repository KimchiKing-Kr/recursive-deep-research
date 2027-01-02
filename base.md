# The base

It keeps growing, past what any model can read at once, and it is for work: whoever reviews, plans, makes or mends something in the field works better for it. They pay each time for what they read, so three things stand between them and the pages: one line, one sheet, and a program that brings the few claims for a spot.

## What lies where
| Layer | Where | What |
|---|---|---|
| Original | `sources/`, `finds/` | nothing taken out, nothing retyped |
| Refined | `pages/<area>/<subject>.md` | only what is useful, each claim with its full record |
| Shortest | `brief/` | one line a claim, nothing of its record: no dates, no sources, no claim numbers. Made by the script, never edited |

The program (its call is in `SKILL.md`), called with `compact <folder>`, makes the shortest from the refined: the whole base in one file, `brief/all.md`, each claim under its page's name, which is the way back; and the claims of each occasion, `brief/by-use/<occasion>.md`. It also puts a copy of itself into the base, since whoever consults it may not have this plugin.

Beside them:
- `index.md`: how to work from the base (below), then `## Occasions`, each with its sheet. It is read each time, so nothing else goes in.
- `pages/index.md`: the areas and their pages, a line on each. Over about 50 lines, and as soon as several refiners work at once, an area gets its own `pages/<area>/index.md`.
- `criteria/<occasion>.md`: the sheet for one kind of work (below).
- `terms.md`: a row a meaning: the word, its other names (other languages too), what it means, where it is used so, the pages that treat it. One word with two meanings gets two rows. Finders take their search words from it.
- `cut.md`: what was thrown out, with why; a claim's line begins with its number.
- `use.tsv`: made by the program: what was looked for in which work, and what of it was not there. It and `finds/_use/` hold sentences about the user's own work: where others can see the repository, keep both out of git (`.gitignore`).

Folders are named by subject, never by round or batch. `sources/` holds whole pages of others and grows by tens of megabytes a round. Keep it in a private repository or, where that is too heavy for it, in storage that lasts, and say in `map.md` where; never where it can be lost, since a claim whose source is gone can't be used. The finds go in git (a public repository shows everyone what was asked and why: ask first), and with them `finds/addresses.txt`, in which the program notes the address of every page it saved.

## Where to begin
Take one or two real pieces of the work the base is for, and let a fresh agent of a strong model do it with nothing but the request ("review this"). It knows much of any field, so what it says anyway needs no base. What it doesn't see, guesses at, leaves vague or can name no grounds for is dug first, and what it said that the finds then don't have is a lead like any other. Keep its work, to hold the next against.

**Occasions.** Before the first refiner goes out, write down in `index.md` under `## Occasions`, a line each, what people will come with: `- <occasion>: <who comes, with what>`, and once it has one, ` ([sheet](criteria/<occasion>.md))`. That is the kinds of work done in this field (reviewing a finished plan, planning, mending) and the troubles people have, named as they would name them; where the field has kinds whose rules differ, those too. The first finds tell. Mostly ten to twenty are enough. The claims are tagged from this list and the sheets are drawn by it, so that what several refiners write comes together; a new one is added when a claim that matters fits none.

**The first sheet** is made as soon as the first round's finds are on pages, for the work that comes most often, and tried at once: the same piece, a fresh agent, the base. Hold what it makes against the one made without a base: what came in, what was lost, where a claim led it wrong and what it had to do without says more about the next round than anything thought up beforehand. Every round after that mends the sheets.

## The wider field, apart
What holds in the whole field the subject is a part of, and what holds only in the subject, are easily taken for each other. The wider field gets areas of its own, `pages/<wider field>-<area>/`, researched the same way. A page `pages/<subject>/how-it-differs.md` says where the two part, what holds in both and what nobody has tried here: there the subject shows what it is. Its lines are claims like any others (only claims reach `brief/`); where one puts several together, its record names them, `[^<area>-<n>]: put together from <area>-<n>, <area>-<n>`, instead of quoting anyone.

Fields the leads led to, away from the subject, get areas of their own too, marked "(another field)" in `pages/index.md`, right behind the link. A claim there says what holds in that field; where the bearing on the subject is yours and not a source's, it says "our reading". Then the refiner holds them against what the base already says: people repeat to each other what another field has tested and found weaker, or otherwise. Those claims are mended, the new source goes into their record, and the refiner names each one. In one trial that was the best such a round brought.

## A page
One subject, up to about 200 lines.

```markdown
# <subject>
<one line: what this page answers>

- <the claim, one short sentence: what holds and when, as someone at work needs it> #<use> #<use> [^<area>-<n>]

## Related
- [<page>](../<area>/<page>.md): <why; say so when it conflicts>

[^<area>-<n>]: "<their exact words>" · <who says it>, <what, when> · sources/<host>/<file>.txt · finds/<area>/<question>.md
  "<another's words who says the same>" · <who>, <what, when> · sources/<host>/<file>.txt · finds/<area>/<question>.md
```

`<use>` is one of the occasions listed in `index.md` ("contract-review"), not a topic: those on which the claim would change what is done, seldom more than three; and advice that points the other way gets the same ones as what it contradicts. Claims are written in the language of those who will work from them, the trade's words as the trade writes them. A claim's number never changes and is never used again, also when the claim moves or goes. Who found it, the figures, the sample and the date go in the record. In the sentence stays only what it would be untrue without: a version, a size, "in one project", and the person when it is a person's view. A claim that holds everywhere names no condition, one that holds only somewhere says where, and one whose reach nobody states says what it was said of, so that none is taken for another. A claim says no more than its record shows, figures and speaker included. It must do its work without the record beside it, and without the line above it, since that is how it is met:

- not: "X's authors found that agent A lost to agent B on set C (66.7 to 75.3 against 74.0 to 76.0%) but beat it on set D with two of three models"
- but: "An agent that walks a table of contents can't get out of a wrongly chosen document; it found less than one that searches the text on one test set and more on another"

One find is mostly one claim; what only explains or qualifies it goes in its record. When several say the same, it stays one claim, and each who says it on their own gets a line in its record, the same person always under the same name, without a comma in it (the one who was asked, not the paper that printed it), and those without a name told apart ("an owner in Leeds"); whoever only repeats another gets none. Advice that points the other way is a claim of its own, linked, however few say it.

A rule that a trade passes on about a thing somebody makes (a device, a platform, a contract form) is held against what its maker says before it becomes a claim: in one trial a way of wiring that the trade passes on went into the base, though makers of the part warn against it, and answers built on the base repeated it.

**How the thing works.** For the two or three things the field is about, claims side by side don't yet explain anything. The page on such a thing opens with four lines put together out of its claims, each a claim itself (its record: `put together from ...`): what it is, what brings it about, what spoils it, how it shows in the work.

What changes soon (a price, a rule, a version) isn't written as a claim to trust: the page says where to look it up, and the record has what it was on which day.

## Refining
After a round's finds are checked (two rounds can be refined together, which costs less), one `recursive-deep-research:refiner` an area, told which finds of `finds/_sweep/`, and which that another refiner left for this area, belong there. It alone writes that area's pages. Then run `compact`, and `check`: it names every checked find that is in no page yet.

The refiner had the source open and easily writes more than it says. So one `recursive-deep-research:checker` an area reads back about ten claims, those the check names first (a figure the record doesn't show, a line that leans on another), then the sheets and the claims they rest on: against record and source, for who says it, how much, and of what. Never whoever wrote them: a sheet its writer had found faithful said more than its records in five places.

**What came in from work.** Whoever works from the base leaves there what they had to look up elsewhere (`finds/_use/`, by `note`): the page saved, the words held against it, checked by nobody. The next round begins with it: a checker over those finds, then the refiners. `find` shows them meanwhile, marked as unchecked. And what they looked for in vain is dug; afterwards `find <folder> --missing` asks for all of it again.

An area of more than about 20 pages is two areas: split it on the map, move the pages, keep the claims' numbers. When several refiners worked at once, one more goes over what they share: the same claim in two areas, one word explained twice, a new page that belongs elsewhere, an occasion that several of them missed. What they saw in saved sources that no find has goes to a checker, who adds it as finds.

Thin evidence is no reason to hold a find back: say who said it, about what. In a field that can't be proven (craft, taste) nobody grades trust. What a judgement rests on is checked.

## The sheet
An AI works far better when it knows what to look at. A sheet is read whole every time that work is done, for as long as the base is used, so it is the most looked-after text in it: about fifteen questions, under 6,000 tokens (some 20,000 characters of English, 8,000 of Korean or Chinese), written by the strongest model at hand. A refiner, given only that occasion, draws it out of the claims.

```markdown
# <the work, in the words it is asked for with>
Judged here: <what>. Look at the work itself first: <what to take in>. Read the questions; when the lookup is back, go through them, weightiest first. Report only what this work really shows, quoting the spot; most questions will find little, and what the work leaves out is worth saying when a question turns on it. What no question asks may matter as much.

1. **<the question to put to the work>**
   Right: <how it shows when it is right>. Wrong: <how it shows when it isn't>.
   Why: <what makes it so>. So not where: <the reason is absent, what is then no fault; where those who know disagree, and on what it turns>.
   Grounds: <who, of what: what they saw, said or measured>. ([<page>](../pages/<area>/<page>.md)) <area>-<n>, <area>-<n>
```

Then it is tried on examples: finished work, known to be good or bad, and what people said about it. Where the work itself can't be had, what its makers and users wrote stands in, and shows what they thought of it, not what it is. A finder brings one example: it saves the work, or what is written about it, like any source, and its finds are what the work does and what people praised, complained of or never got over, in their words. A finder judges nothing. Then the refiner puts the sheet's questions to it and notes in `criteria/tried/<occasion>.md`, a line an example, with a link to its finds file: which questions told good from bad, which didn't, and what people spoke of that no question asks about. That mends the questions, and what is missing is dug next. What a trial with the base showed (below) goes there too; that line is the lead's. Do two or three examples and look at what came of it before sending out many. An example that shows nothing about a question doesn't speak against it: the question stays, marked untried there with what kind of example would show it. One that several works could have borne out and didn't goes back to being a claim.

A sheet grows towards the piece it is tried on. So nothing that only that piece has stands in it, and a question made from a trial counts as untried until another piece has borne it out.

Where the user has an opinion on an example, it outweighs the criteria: they are for the user's work.

## Whoever works from it
They know nothing of this skill, and told only "review this" they won't think of a base. So as soon as the first sheet stands, put one line into the `AGENTS.md` or `CLAUDE.md` of the repository the work is done in (tell the user; the check names a base that has none):

    Before you review, plan, make or mend <the kinds of work, as people ask for them>, also when nobody mentions this: open <path>/index.md and work as it says.

It is read in every session there, so it stays one line, however many sheets there are. `index.md` begins:

    <what this base is for>, found and checked up to <date>.
    1. Take in the work itself, all of it; where it is still to be made, what is asked for and what is settled. Take in its circumstances too: who it is for, how many, how long, where, with what means. Settle nothing yet. Then read the sheet for what you are doing (below).
    2. Still before you judge, draw from the base. <Only where `RESEARCH_GOOGLE=whole` was agreed to:> First let it speak, where the work is there as a text: `node <path>/research.mjs find <path> --for "<name of the work>" --work <file>` holds every claim against the whole of it and brings those that speak to something in it, also what you wouldn't have thought to ask about.
       Ask it once, for everything together: each part of the work (or each decision to be made) in a sentence of its own, one thing a sentence, as it stands in the work, with its figures (how many, how far apart, how long) and in what circumstances: `node <path>/research.mjs find <path> --for "<name of the work>" "<spot>" "<spot>"`. It brings a few claims for each, with who says it in what words, which is all you need to name them; it writes nothing but a line on each spot into its own `use.tsv` (where you may only read, add `--no-log`: it then leaves nothing behind), and sends nothing out unless `RESEARCH_GOOGLE` is set<, which <who> agreed to on <date>, for <what is sent>>.
       Then look at what stands beside it: `node <path>/research.mjs walk <path> --for "<name of the work>"` shows every area with the titles of its pages and how much of each you have been given. Open up to six, those that may change what is done here or settle whether a part is right as it is: the same with `<area>/<page>.md ...` behind it, all in one call; it is about half as long as the files themselves, whose records serve whoever builds the base. Where it names only areas, open an area first.
    3. Now judge, part by part. Hold against one another what speaks for it, what speaks against it, and what says when either holds; look which of those circumstances this work has, and say what follows here, also where no source says it. A rule holds as far as its reason does: where the reason is absent, what breaks the rule stays. What one part's judgement changes in another is part of it. What you see that neither sheet nor claims name counts as much. With each point, say who saw, said or measured what, and of what, and what made you follow it or set it aside here. Take only what fits; nothing fits: the point stands as your own view, and you say so. What is marked as another field's holds there; that it holds here is your reading.
    4. What this work needs and the base lacks, and whatever may have changed since (a rule, a price, a version, a named thing), look up elsewhere. What you then used, leave here, unless you may only read: `node <path>/research.mjs note <path> --for "<name of the work>" "<what it says>" "<their exact words>" <address> "<who, when>"`.
    A single question needs no sheet, only `find`. Where a claim contradicts what you know, open its page: either may be wrong. Without Node, search `brief/all.md` for your words and their other names from `terms.md`. Nothing else in this folder is for the work: `map.md`, `finds/` and the rest serve whoever builds the base.

**By meaning, or by words.** On its own `find` goes by shared words and brings much that doesn't fit: in one trial, 14 spots against a thousand claims, 38% of the first four were of use. By meaning it was 96%, and it says when the base has nothing. In a field of taste, against 860 claims, whoever worked with it could use some 60 to 70% even so: it always takes a choice. For that it needs Google's models: a key in `GEMINI_API_KEY`, `RESEARCH_GOOGLE=yes` beside it, and `embed <folder>`, run once. That sends Google every claim with the beginning of its record, and from then on each spot somebody asks about (with `--missing` the earlier ones too), a sentence about the user's work, along with what was found while working. So ask the user first, and say what it costs: about three cents for a thousand claims, then a twentieth of a cent a spot (December 2026). Whoever else uses the base decides that for themselves: without `RESEARCH_GOOGLE=yes` of their own nothing of theirs is sent, and `find` goes by words. Put the user's yes into step 2 of `index.md`, with its date: an AI at work that doesn't find it there reads the whole program to see what it sends, or goes by words. `compact` keeps it up to date.

**What nobody asks about.** An AI at work asks about what it noticed. `RESEARCH_GOOGLE=whole` in place of `yes` also allows `find --work <file>`: Google's decision model holds every claim against the whole text of the work. In a trial on escape rooms, an agent that had read all 992 claims named the 15 that matter most to a plan. Asking had missed 5 to 7 of them on most plans; the next 20 claims this way held 10 of the 36 missed. With it, and with one thing a sentence, reviews decided rightly at 23 of 24 places where a rule turns with the circumstances, against 20; as a whole they were about as useful. It costs about a cent for a work of two pages against a thousand claims, more the longer the work; past 60,000 characters the work goes in parts, each looked at by itself. And it sends the whole text, so it takes a yes of its own: ask for it apart from the other.

**From the titles.** `walk` shows the base from its root: the areas, the titles under them, and where the work has been already. Whoever works with it goes on from there by themselves, as far as it promises something, and nothing is sent anywhere. In the same trial six readers each opened up to six of 105 pages by title and line: those held 12 of the 36 claims that asking had missed, where pages drawn by lot would have held 3. Together with `--work` it was 19, for the two find different things. Titles alone did as well as titles with a line each, at half the length, so a page's title has to say what is on it. It costs some 2,500 tokens for the titles and about as much again for the pages.

**Try it as it will be used**, after the first round and before resting: a real piece that no round has used yet, a fresh session in the folder where the work is done, and only the request for the work, without a word about the base. Did it open the base by itself? Which points did it make that the one without the base didn't, which of them hold, and do the grounds fit the spot? What it got wrong with the base's help counts double. Mend the line, the sheet and the claims by that rather than adding more: a base that grows ahead of its use is sorted for nobody.
