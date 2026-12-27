# Accumulate mode

A base that keeps growing, past what any model can read at once. Folder: where the repository already keeps such knowledge, else `knowledge/<topic>/`, with a line in that repository's `AGENTS.md` or `CLAUDE.md` that points to its `index.md`.

## Three layers
| Layer | Where | What |
|---|---|---|
| Original | `sources/`, `finds/` | nothing taken out, nothing retyped |
| Refined | `pages/<area>/<subject>.md`, listed in `index.md` | only what is useful, each claim with its full record |
| Shortest | `brief/` | one line a claim: no dates, sources or numbers. Made by the script, never edited |

The program that checks, called with `compact <folder>` (`program.md` describes it; have that part made now if it was left out), makes the shortest from the refined, as `brief/<area>/<subject>.md` (the page's own name, which is the way back) and gathered by use, `brief/by-use/<use>.md`, split by area when it gets too long to open.

Beside them:
- `answer.md`: the answer to the question that set it going, in the form `explore.md` gives, resting on the pages. It is due once the first pages stand, not when the base is full, and is written again when they change what it says.
- `index.md`: index -> area -> page, a line on each. Over about 50 lines, an area gets its own `pages/<area>/index.md`. Whoever consults the base knows nothing of this skill, so it begins:

      <what this base is for>. To use it: search `terms.md` for your words and take their other names, search `brief/` for all of them, or open the occasion that fits in `brief/by-use/`. Open the page of the same name in `pages/` before you rely on a line, and its source only to check. Nothing that fits is an answer too: look elsewhere, and add the question to `map.md`.

- `terms.md`: a row a meaning: the word, its other names (other languages too), what it means, where it is used so. One word with two meanings gets two rows. Finders take their search words from it, and a consulting AI looks up its own word here first.
- `cut.md`: what was thrown out, with why.

Folders are named by subject, never by round or batch. `sources/` holds whole pages of others and grows by tens of megabytes a round. Keep it in a private repository or, where that is too heavy for it, in storage that lasts, and say in `map.md` where; never where it can be lost, since a claim whose source is gone can't be used.

## A page
One subject, up to about 200 lines.

```markdown
# <subject>
<one line: what this page answers>

- <the claim, one short sentence: what holds and when, as someone at work needs it> #<use> #<use> [^<area>-<n>]

## Related
- [<page>](../<area>/<page>.md): <why; say so when it conflicts>

[^<area>-<n>]: "<their exact words>" · <who, what, when> · sources/<host>/<file>.txt · finds/<area>/<question>.md
```

`<use>` is an occasion someone will come with ("contract-review"), not a topic; a claim is written once and may serve several. A claim's number never changes and is never used again, also when the claim moves or goes. Who found it, the figures, the sample and the date go in the record. In the sentence stays only what it would be untrue without: a version, a size, "in one project", and the person when it is a person's view. The sentence must do its work without the record beside it, since that is how it reads in `brief/`:

- not: "X's authors found that agent A lost to agent B on set C (66.7 to 75.3 against 74.0 to 76.0%) but beat it on set D with two of three models"
- but: "An agent that walks a table of contents mostly finds less than one that searches the text; it can't get out of a wrongly chosen document"

One find is mostly one claim; what only explains or qualifies it goes in its record.

## Refining
After a round's finds are checked, one `recursive-deep-research:refiner` an area, told which finds of `finds/_sweep/` belong there. It alone writes that area's pages. Then run `compact`, and `check`: it names every checked find that is in no page yet. An area of more than about 20 pages is two areas: split it on the map, move the pages, keep the claims' numbers.

Thin evidence is no reason to hold a find back: say who said it, about what. In a field that can't be proven (craft, taste) nobody grades trust. What a judgement rests on is checked.

## It rests, it doesn't end
Dig what use needs now, what use could not answer, and where advice conflicts; a list of open questions is not a list to empty. It rests when what use needs is answered, and resumes from the map where use finds no answer.

After the first rounds, a fresh session answers a few real questions from the pages alone. Where they did not help, change them rather than adding more.
