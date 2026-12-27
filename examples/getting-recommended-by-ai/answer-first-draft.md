# Answer (draft)

**An AI's recommendation is worth preparing for, but it will not bring the first stars. The finding tools look at popularity before they look at you, so the first hundred have to come from people. What serves both is the same thing: say in the asker's own words what the plugin does, and make it checkable and installable in one line.**

## What holds in the idea, and what does not
- Holds: AIs do pick small projects from a precise description. Iki, a small open-source engine with a Claude Code plugin, went into a widely read spec that an AI wrote, because its docs said exactly what it takes in; twelve stars came on one day (sources/zeikar.dev/blog-iki-100-stars-7c481dc4.txt).
- Does not hold: that the recommendation comes first. The best-known "find a skill" instruction prefers 1,000 installs, is cautious under 100, and treats a repository under 100 stars with skepticism (sources/raw.githubusercontent.com/ercel-labs-skills-main-skills-find-skills-SKILL-md-d3a931eb.txt).
- Not shown by anyone: that a recommendation turns into a star. In the one table that counts them, AI assistants brought about 1% of views (sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt).

## What to put in the repository
1. The first line and the GitHub description say what it does in words people type, not what it is made of. Iki's stars went from nine in four months to nineteen new ones in a month after that rewrite (its author: "none of this proves cause").
2. A "Use when" line with the words users say. That moved a small Claude model from 25 to 35 of 40 calls; pushier wording added nothing.
3. Facts that can be checked instead of praise. Praise moved small OpenAI models by about 43 points but no single kind of it moved Claude (sources/arxiv.org/html-2605-23916v3-08529cd5.txt), and praise that is not true is against the rules of the directories.
4. One-line install, usage, licence, a contributing section, links and an image of a real result: READMEs with these have more stars, in studies that show correlation only (sources/enoei.github.io/papers-liu2022readme-c64d8665.txt).
5. The files the lists look for: `.claude-plugin/plugin.json`, a marketplace file of its own, a `SKILL.md` where `npx skills add` finds it. skills.sh lists a skill once someone installs it that way (sources/skills.sh/docs-faq-c22ddeb6.txt).
6. READMEs in the languages of the people who search. Iki's Chinese one gets about as many visits as the English one.

## What the owner has to do outside the repository
- Show it where people with that problem already are. The first stars come from there and from Google.
- Later: the list hesreallyhim/awesome-claude-code takes a project after 14 days of activity or with 100 stars, by a form a person fills in.

## Turned down
- Instructions to AIs hidden in the README: forbidden in Anthropic's directory (sources/support.claude.com/icles-13145358-anthropic-software-directory-policy-40b6158a.txt), and Microsoft names the companies' prompts it finds.
- Bought or traded stars: they help for less than two months and then harm (sources/arxiv.org/pdf-2412-13459-5aa76d8c.txt).
- `llms.txt` for a repository: made for documentation sites.

## Still open
- Nobody has measured how an AI picks among plugins or skills; everything measured is about databases, hosts and mail services.
- Nothing measured on GIFs, topics or the social preview picture.

## What would reopen this
- The finding tools changing what they check first, or a study that follows a recommendation to a star.
