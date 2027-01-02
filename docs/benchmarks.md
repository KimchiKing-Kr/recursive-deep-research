# What was measured, and how

December 2026 and January 2027. [한국어](benchmarks.ko.md)

## Reviews with and without a base

A strong model reviewed six pieces of work it hadn't seen and was asked for grounds with every point: on its own, and with a finished base and its lookup. Four AI readers, two Claude and two GPT, ranked the reviews of each piece without being told which was which.

| | on its own | with the base |
|---|---|---|
| **Escape rooms**, three plans; a field the model knows well | | |
| how good the review was, average place among four ways of reviewing (lower is better) | 2.25 | 2.25 |
| grounds that fit the very spot they were given for | 47 of 96 | **85 of 96** |
| tokens for one review | 56,000 to 62,000 | 92,000 to 107,000 |
| **A kind of fiction the model knows less well**, three unpublished pieces; on its own it could search the web, and did | | |
| how good the review was, average place among four ways of reviewing (lower is better) | 3.1 | **1.6** |
| first places in twelve rankings | 0 | **8** |
| grounds that speak of that very situation (three of the readers) | 40 of 72 | 45 of 72 |
| tokens for one review | 119,000 to 157,000 | 134,000 to 165,000 |

- Where the model knows the field, the base gives it grounds; where it knows it less, the review as a whole was better too.
- In the fiction reviews the other two ways were the same base read by hand (first three times, average place 2.2, 175,000 to 182,000 tokens) and an older, larger base on the same subject (first once, average place 3.2).
- The readers called most of the gaps slight.

## Knowledge first, judgement after

The reviews above were made the older way: the AI settled its points, then read the sheet and looked up evidence. In January 2027 that was held against reading sheet and claims first and judging after, by weighing what speaks for and against in the circumstances of that very work. The same base on escape rooms, seven descriptions of rooms (three real ones, and two invented plans in two versions each), one review per way. AI readers ranked them without being told which was which: one Claude and one GPT the four invented ones, two of each the three real ones, which makes 20 rankings. Order and weighing were changed together; which of the two did it was not tested apart.

| | points first, evidence after | knowledge first, judgement after |
|---|---|---|
| ranked above the other, of 20 comparisons | 1 | **19** |
| tokens for one review, the whole agent | 100,000 and 106,000 | 109,000 and 110,000 |

- The clearest case: five test teams had got stuck because they took decorative dots for a clue. Points first told the maker to keep the artwork; knowledge first told them to remove the dots.
- The invented plans held twelve places where one small fact turns the right advice round. There both ways got 8 to 9 right, and so did the model on its own. Those were single runs: knowledge first, run again, got 11.
- A document that ties claims together by decision (what it turns on, why, for, against, what went wrong) came out about level in place of the sheet: above it in 9 of 20 rankings. Most gaps were called slight.

## New plans, with and without the base

To see whether that holds elsewhere, two more plans were invented, again in two versions each, with 24 such places in all. Each was reviewed twice without a base and twice with it (knowledge first), and ranked by one Claude and one GPT that didn't know which was which.

| | without a base | with the base |
|---|---|---|
| ranked above the other, of 32 comparisons | 4 | **28** |
| places decided rightly, of 24 | 17 (GPT's count), 19 (Claude's) | **20** |

## From nothing, in another field

Museum labels and wall texts, January 2027: one round, 14 agents, about 40 minutes, 3.4 million tokens. 307 findings became 256 claims on 22 pages, with one line in `AGENTS.md` and one sheet. Then a fresh session was asked only to review the draft texts of an invented museum room. It opened the base by itself and worked through it as the line says.

Two such reviews were held against one made without a base, each pair by one Claude and one GPT that didn't know which was which: the one with the base was put first 3 times out of 4, every gap slight. The large faults were found either way. What the base added was grounds a curator can look up; the review without it noticed more of the draft's own gaps. A review took 168,000 tokens with the base and 82,000 without.

## What nobody asked about

An AI at work asks about what it noticed. To see what that leaves out, agents read all 992 claims beside a plan and named the 15 that matter most. Asking had missed 5 to 7 of them on most plans, 36 in six reviews. Two ways were tried to bring those:

| | of the 36 missed | what it costs |
|---|---|---|
| going on from the titles (`walk`): up to 6 of 105 pages opened | 12 | some 5,000 tokens, nothing sent anywhere |
| the claims look at the work (`find --work`): the next 20 | 10 | about a cent, the whole text goes to Google |
| both, with the next 25 by the second way | **19** | |
| six pages drawn by lot | 3 | |

- One reader per review chose the pages. With titles alone, four readers found as much (8 of 24) as with a line on each page, at half the length.
- On the two new plans, reviews that began with `find --work` and asked one thing a sentence decided 23 of 24 places rightly, against 20 before. As a whole they ranked level: above the earlier way in 15 of 32 comparisons, for 113,000 tokens against 108,000. What `walk` does to a finished review was not measured.

## The lookup

- In escape rooms (14 spots, 992 claims), 96% of the first four claims it brought were of use when it looked by meaning, 38% when it looked by shared words.
- In fiction, where much is taste, readers found some 40 to 60% worth citing: the AI has to choose.

## Questions you can already put into words

On sixteen such questions an ordinary web search did about as well as a finished base, for a fraction of the price. A base is for work, not for single questions.

## One answer against a single agent

The question in the README's picture, asked of a single agent, with an earlier version on the other side, took 2 minutes and 185,000 tokens, and its answer was good. Two AI readers who weren't told which was which split one to one. The long run had found what the short one never looked for: the assistant's own plugin search, and a maker's count of installs. It had also skipped plain advice, which was then added.

## Are the claims true to their sources?

Of 36 claims from the base on escape rooms, held against their sources, 31 said exactly what the source says and 5 shaded it. Of 36 from the one on fiction, 31 were exact, 3 shaded, 1 wrong, and 1 could not be traced. One fault was instructive: the first base passed on a wiring rule of the trade that makers of the part warn against. A rule like that is now held against what the maker says.

## The script

44 tests of the script and of the plugin's own files, on Linux, macOS and Windows (one, about PDFs, is skipped on Windows): `node --test tests/*.mjs`.

## What the base on escape rooms took

78 agents in three rounds, under two hours, 17 million tokens, mostly Haiku's. 1,767 findings became 992 claims on 105 pages.

## Limits

These were small trials: AI readers, one or two reviews per way and piece, fifteen pieces in all (the three real rooms served in two comparisons), no reader from the trade. Apart from the museum labels, everything since January rests on one base, the one on escape rooms. The base on fiction had been steered by another work of the same author before. Between the lookup and the base read by hand, chance plays a part too. Not tested: a base beyond a few thousand findings, and leading the research with tools other than Claude Code.
