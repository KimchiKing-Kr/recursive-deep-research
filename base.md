# The base

It keeps growing, past what any model can read at once. In the `AGENTS.md` or `CLAUDE.md` of the repository it lies in, one line points to its `index.md`.

## Three layers
| Layer | Where | What |
|---|---|---|
| Original | `sources/`, `finds/` | nothing taken out, nothing retyped |
| Refined | `pages/<area>/<subject>.md`, listed in `index.md` | only what is useful, each claim with its full record |
| Shortest | `brief/` | one line a claim, nothing of its record: no dates, no sources, no claim numbers. Made by the script, never edited |

The program that checks (its call is in `SKILL.md`), called with `compact <folder>`, makes the shortest from the refined: every page as `brief/<area>/<subject>.md` (the page's own name, which is the way back), the whole base in one file, `brief/all.md`, and the claims gathered by use, `brief/by-use/<use>.md`. What three people or more say on their own stands first there: common knowledge of the field, which isn't the same as true, or as important.

Beside them:
- `index.md`: index -> area -> page, a line on each. Over about 50 lines, and as soon as several refiners work at once, an area gets its own `pages/<area>/index.md`. Under `## Occasions`, a line each: `- <use>: <who comes, with what>`.
- `terms.md`: a row a meaning: the word, its other names (other languages too), what it means, where it is used so, the pages that treat it. One word with two meanings gets two rows. Finders take their search words from it, and a consulting AI looks up its own word here first.
- `criteria/<occasion>.md`: what good work is judged by (below).
- `cut.md`: what was thrown out, with why; a claim's line begins with its number.

Folders are named by subject, never by round or batch. `sources/` holds whole pages of others and grows by tens of megabytes a round. Keep it in a private repository or, where that is too heavy for it, in storage that lasts, and say in `map.md` where; never where it can be lost, since a claim whose source is gone can't be used. The finds go in git (a public repository shows everyone what was asked and why: ask first), and with them `finds/addresses.txt`, in which the program notes the address of every page it saved.

## Where to begin
Have a few real cases the base is for answered twice by fresh agents of a strong model, once without anything and once with an ordinary search, and look at both. A strong model knows much of any field in general: in both trials so far it had half of what a finished base says, and an ordinary search did as well on questions somebody could ask. So tell the user before building what those answers were worth and where they fell short. A base earns its cost by what is written nowhere in one place: how one house, one device, one trade really does it; the user's own material; what nobody would have asked; and where whoever consults it can't search. If none of that is wanted, an answer is enough.

What those answers got wrong, guessed at or left vague is dug first. What they said that the finds then don't have is a lead like any other, to be checked.

**Occasions.** Before the first refiner goes out, write down in `index.md` what people will come to the base with, in one short list: what is made, judged, mended or decided in this field, and the troubles people have, named as they would name them. The first finds tell. Mostly ten to twenty are enough. The claims are tagged from this list and the criteria are drawn by it, so that what several refiners write comes together; a new one is added when a claim that matters fits none.

## The wider field, apart
What holds in the whole field the subject is a part of, and what holds only in the subject, are easily taken for each other. The wider field gets areas of its own, `pages/<wider field>-<area>/`, researched the same way. A page `pages/<subject>/how-it-differs.md` says where the two part, what holds in both and what nobody has tried here: there the subject shows what it is. Its lines are claims like any others (only claims reach `brief/`); where one puts several together, its record names them, `[^<area>-<n>]: put together from <area>-<n>, <area>-<n>`, instead of quoting anyone.

Fields the leads led to, away from the subject, get areas of their own too, marked "(another field)" in `index.md`. A claim there says what holds in that field; where the bearing on the subject is yours and not a source's, it says "our reading". Then the refiner holds them against what the base already says: people repeat to each other what another field has tested and found weaker, or otherwise. Those claims are mended, the new source goes into their record, and the refiner names each one. In one trial that was the best such a round brought.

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

`<use>` is one of the occasions listed in `index.md` ("contract-review"), not a topic. Go through the whole list for each claim, not only to the first that fits: it is written once and may serve several, and one that lacks a use is not found by whoever comes with that. A claim's number never changes and is never used again, also when the claim moves or goes. Who found it, the figures, the sample and the date go in the record. In the sentence stays only what it would be untrue without: a version, a size, "in one project", and the person when it is a person's view. A claim that holds everywhere names no condition, one that holds only somewhere says where, and one whose reach nobody states says what it was said of, so that none is taken for another. The sentence must do its work without the record beside it, since that is how it reads in `brief/`:

- not: "X's authors found that agent A lost to agent B on set C (66.7 to 75.3 against 74.0 to 76.0%) but beat it on set D with two of three models"
- but: "An agent that walks a table of contents mostly finds less than one that searches the text; it can't get out of a wrongly chosen document"

One find is mostly one claim; what only explains or qualifies it goes in its record. When several say the same, it stays one claim, and each who says it on their own gets a line in its record, the same person always under the same name, without a comma in it (the one who was asked, not the paper that printed it), and those without a name told apart ("an owner in Leeds"); whoever only repeats another gets none. Advice that points the other way is a claim of its own, linked, however few say it.

A rule that a trade passes on about a thing somebody makes (a device, a platform, a contract form) is held against what its maker says before it becomes a claim: in one trial a way of wiring that the trade passes on went into the base, though makers of the part warn against it, and answers built on the base repeated it.

What changes soon (a price, a rule, a version) isn't written as a claim to trust: the page says where to look it up, and the record has what it was on which day.

## Refining
After a round's finds are checked, one `recursive-deep-research:refiner` an area, told which finds of `finds/_sweep/`, and which that another refiner left for this area, belong there. It alone writes that area's pages. Then run `compact`, and `check`: it names every checked find that is in no page yet.

**What is news.** Half of a base repeats what a strong model would say anyway, and in the crowd nobody sees the other half. So once an area's pages stand, an agent of the strongest model at hand gets its claims (`brief/<area>/`), says of each whether it would have advised the same, and the refiner puts `#news` beside the uses of those it would not have, or has otherwise: a fact of one place or product, a limit, a number, a case where the usual advice fails. The mark is no use of its own; `compact` gathers the marked in `brief/by-use/news.md`.

An area of more than about 20 pages is two areas: split it on the map, move the pages, keep the claims' numbers. When several refiners worked at once, one more goes over what they share: the same claim in two areas, one word explained twice, a new page that belongs elsewhere, an occasion that several of them missed. What they saw in saved sources that no find has goes to a checker, who adds it as finds.

Thin evidence is no reason to hold a find back: say who said it, about what. In a field that can't be proven (craft, taste) nobody grades trust. What a judgement rests on is checked.

## Criteria
An AI works far better when it knows what to compare with, and by what. So as soon as there is a real occasion and there are some claims for it, a refiner, given only that occasion, draws out of them what work is judged by there. A short sheet that gets tried is worth more than a full one that waits for the base to be complete.

```markdown
# <occasion>
<what is judged here, and when to use this>

- **<the question to put to the work>** Good: <how it shows when it is right>. Weak: <how it shows when it isn't>. <Where it doesn't apply.> Beside it: <an example that shows it>. [<page>](../pages/<area>/<page>.md) <area>-<n>, <area>-<n>
```

Then they are tried on examples: finished work, known to be good or bad, and what people said about it. Where the work itself can't be had, what its makers and users wrote stands in, and shows what they thought of it, not what it is. A finder brings one example: it saves the work, or what is written about it, like any source, and its finds are what the work does and what people praised, complained of or never got over, in their words. A finder judges nothing. Then the refiner puts the sheet's questions to it and notes, under `## Tried on` at the end of the sheet, a line an example, with a link to its finds file: which questions told good from bad, which didn't, and what people spoke of that no question asks about. That mends the questions, and what is missing is dug next. Do two or three examples and look at what came of it before sending out many. An example that shows nothing about a question doesn't speak against it: the question stays, marked untried with what kind of example would show it, before the claims' numbers, which stand last. One that several works could have borne out and didn't goes back to being a claim.

Where the user has an opinion on an example, it outweighs the criteria: they are for the user's work.

## Whoever consults it
They know nothing of this skill, so `index.md` begins:

    <what this base is for>. It holds what was found and checked up to <date>, not all there is to know, and you know much of this yourself. So draft your answer first, from the case itself. Then read `brief/by-use/news.md` from top to bottom: what those who know the field mostly don't have, or have otherwise. Take what bears on the case, leave the rest. Then look up what your draft leaves open or leans on: read down the list of the occasion that fits (`brief/by-use/`), and search `brief/all.md` for your words and their other names from `terms.md`. Let what you find mend the draft and add to it, not take its place.
    Search the web too, where you can: for what is particular to this case (a named event, product, office or person), for what the base has nothing on, and for whether a rule, a price or a version it gives still holds. The base knows what to look for; it doesn't know today.
    Where a line contradicts what you know, open its page and see who says it, about what: either may be wrong. A line holds only for what it was said of. To judge or make something, open the occasion in `criteria/`. When the base had nothing, or was wrong, say so and write it in `map.md`.

After the first rounds, a fresh session gets a few real questions, and the base. Where it didn't help, change the pages rather than adding more: a base that grows ahead of its use is sorted for nobody. What it had no answer for is dug next. A list of open questions is not a list to empty.
