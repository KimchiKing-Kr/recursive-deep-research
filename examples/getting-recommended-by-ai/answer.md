# How to set up the repository so that AIs recommend the plugin

**The idea holds, and it has two doors. In cloud sessions and the desktop app Claude has a plugin search of its own over the plugins in your claude.ai catalog; to be in it, submit the plugin to Anthropic's directory. In a terminal, and with other assistants, an AI that looks at all looks on the web, and reads what it finds: directories, then your README. Behind both doors, as far as we could see, the same things help: the problem in the words people use, what the plugin does stated so that it can be checked, an install that works at once. What a recommendation brings is installs. For stars, the makers we read about point to posts, curators and Google.**

This assumes a plugin for Claude Code. For Codex see the end.

## What holds in the idea, and what does not
- **Claude does recommend plugins, unasked too**, with an Add button (sources/code.claude.com/docs-en-tools-reference-md-de1c3dd3.txt, sources/code.claude.com/docs-en-claude-code-on-the-web-md-a66503cf.txt). One maker of a spreadsheet plugin, with next to no promotion, counted 216 of 820 installs in two weeks as coming from Claude's suggestions in chat (sources/linkedin.com/e-developertools-activity-7516538175960559616-QqwC-994723ea.txt). His own figures, one plugin, not one for coders. We looked for a second and found none.
- **Popularity did not show there.** We tried that search: small publishers and a plugin six days old stood beside Exa's, and no install or star count came back. The word we asked for stood in the display name of all ten (`calc/claude-plugin-search-tried.md`; one account, one day).
- **Elsewhere it does count.** Vercel's `find-skills`, an instruction for finding skills, is cautious under 100 installs and skeptical under 100 stars (sources/raw.githubusercontent.com/ercel-labs-skills-main-skills-find-skills-SKILL-md-d3a931eb.txt).
- **From a recommendation to stars we found one case.** An AI wrote a guide that named the small engine Iki; a person posted it, about 350,000 people saw it, and the repository went from 75 to 100 stars in three days, after two and a half weeks for the 25 before (sources/zeikar.dev/blog-iki-100-stars-7c481dc4.txt). For suggestions inside an assistant we found none.

## In the repository
1. **An install that works today.** Put a `.claude-plugin/marketplace.json` beside `plugin.json`: then anyone can add the repository and install from it, with no review (sources/code.claude.com/docs-en-plugins-publish-ea9443a7.txt). Try it from an empty account.
2. **Settle the name.** Changing it later loses those who installed the plugin, unless your marketplace file maps the old name to the new. Give it a `displayName` with the word people search for. No hook and no local MCP server, unless the organisation is Verified: the directory refuses both (same source).
3. **First line, GitHub description and `plugin.json`: what it does, in the words someone would type.** Iki had nine stars in four months; three days after its README was rewritten that way, with a GIF on top, it had ten, and nineteen new ones by the end of that month (its author: "none of this proves cause"). Another maker, whose most viewed repository is a set of Claude Code plugins, gets 78% of his attributable visits from Google (sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt).
4. **State exactly what goes in and what comes out.** The AI that named Iki gave its reason in one line: the tool takes the files as they were.
5. **No praise.** It does move some small models, towards tools that can do less (sources/arxiv.org/html-2605-23916v3-08529cd5.txt). Leave it out because it isn't true, not because it doesn't work.
6. **What Anthropic's directory asks for:** a README of at least 40 words that says everything the plugin runs, sends and fetches, and a licence (sources/claude.com/docs-plugins-pre-submission-checklist-md-000c567f.txt), and three working examples (sources/support.claude.com/icles-13145358-anthropic-software-directory-policy-40b6158a.txt).
7. **The well-known dressing**, all of it cheap, so do it whether or not somebody measured it:
   - **The README in this order:** one sentence on what it does, a picture or a short GIF of a real result, the install line, three things to say to it, when not to use it, how it compares, licence, contributing. Repositories with install, usage, licence and contributing sections, links and images have more stars in a study of older Java projects (sources/enoei.github.io/papers-liu2022readme-c64d8665.txt), which doesn't show that the one brings the other. On GIFs the studies disagree.
   - **Description and topics filled in.** GitHub's own search reads only the name, the description and the topics unless told otherwise, not the README (sources/docs.github.com/hub-searching-on-github-searching-for-repositories-2b999293.txt).
   - **A preview picture**, 1280 by 640, so that a shared link shows something (sources/docs.github.com/customizing-your-repositorys-social-media-preview-8b3fab8a.txt).
   - Two or three badges that say something true: tests, licence.
8. **A README in a second language** if people search in it. Iki's Chinese one gets about as many visits as the English one.
9. **One visible line that asks for a star.** Nobody measured it; it costs a line.

## Around it
1. **Submit to Anthropic's directory early**, at claude.ai/directory/manage, even while the repository is private. It needs a paid plan. Expect weeks: a site that collects reports puts the typical wait at 28 days, from about a dozen cases (sources/reviewtimes.fyi/claude-plugins-ccaff509.txt). Approved isn't live yet: the plugin's page there says who has to publish it, and it may be you.
2. **Don't tie the post to the listing.** Show it where people with the problem are, with a short video or one number you measured yourself. Makers of small plugins tell of single posts that carried them and of others that did nothing, in every channel (`finds/_sweep/2026-12-27-makers-of-small-plugins.md`). For Hacker News there is a study: 121 stars in a day on average, but over 138 projects that had 1,247 stars on average before (sources/arxiv.org/html-2511-04453v1-7659a183.txt); a new one should expect far less.
3. **Get into what a web search turns up**: ClaudePluginHub finds repositories with a `plugin.json` by itself, skills.sh lists a skill once someone has installed it with `npx skills add` (sources/skills.sh/docs-faq-c22ddeb6.txt), and hesreallyhim/awesome-claude-code can be asked, by a person, when the project is 14 days old and active or has 100 stars.
4. **Measure from the first day.** GitHub keeps visitors for 14 days only. Ask a few assistants "find me a plugin for ..." in fresh sessions, before and after, and note what they name.

## Turned down
- Instructions to AIs hidden in the text: Anthropic's directory forbids them in skills and plugins (same policy as above).
- Bought or traded stars: more attention for under two months and less afterwards (sources/arxiv.org/pdf-2412-13459-5aa76d8c.txt), and GitHub forbids them.
- `llms.txt`: agents opened the one on Cloudinary's documentation site in 3 of 4,762 runs (sources/dev.to/ents-opened-our-llmstxt-in-3-of-4762-test-runs-kbk-a05e4990.txt). For a repository nobody has tried it.

## Still open
- How Claude's plugin search ranks. Anthropic doesn't say, and our trial is too small to tell.
- Whether anyone who got a plugin through an AI comes back to star it. The owner's own figures will tell sooner than more searching.
- Codex: OpenAI has a directory shared with ChatGPT that takes Claude Code plugins after changes and asks for verification (sources/developers.openai.com/plugins-guides-submit-claude-plugin-md-d9c01918.txt). We found no sign that Codex searches it by itself.

## What would reopen this
Anthropic documenting or changing how its search ranks, or a second maker's figures that contradict the first.
