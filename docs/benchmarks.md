# What was measured, and how

December 2026. [한국어](benchmarks.ko.md)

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

These were small trials: AI readers, one review per way and piece, six pieces, no reader from the trade. The base on fiction had been steered by another work of the same author before. Between the lookup and the base read by hand, chance plays a part too. Not tested: a base beyond a few thousand findings, and leading the research with tools other than Claude Code.
