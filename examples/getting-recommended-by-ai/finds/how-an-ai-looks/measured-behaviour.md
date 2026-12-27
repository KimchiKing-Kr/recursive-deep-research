# What has been measured about how AI assistants and coding agents pick tools for a user, and how often they go online
Answered for developer tools only (databases, auth, CI, email, payments, docs hosts), not plugins or skills. Across the studies found, the agent mostly reads the project first and then answers from memory. Going online is rare for Claude Code (about 3% of runs in a Nov 2026 study) and common for Codex (94% of sessions in a Sept 2026 study). "Mentioned" is not "picked": a pick needs an install. Cloudinary's own test (23 Dec 2026, sources/dev.to/ents-opened-our-llmstxt-in-3-of-4762-test-runs-kbk-a05e4990.txt) found agents opened its llms.txt in 3 of 4,762 runs. Every industry study here is by a vendor that sells something related; the arXiv preprints are academic and test APIs or tool registries, not coding-agent plugins.

## Finds
- [found] Profound (Allison Huang, 10 Dec 2026): Claude Code went online in only 3% of its runs, and in most of those it had already named the product before going online.
  > The web plays a small role. The agent went online in 3% of runs, usually to check pricing or documentation for a product it had already named.
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound, 10 Dec 2026; 2,877 runs of Claude Code (Opus 5.5, default effort) in plan mode, 23–28 Nov 2026 · For the owner: the web is a minor channel for Claude Code; the project is read first.

- [found] Profound: the pages Claude Code opened on the web were mostly pricing and documentation pages.
  > The pages it fetched were mostly pricing and documentation pages
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound, 10 Dec 2026 · For the owner: when it looks, it checks docs and pricing for a name it already has.

- [found] Profound: 85% of Claude Code's file reads in recommending runs happened before it first named the product it went on to recommend.
  > In runs where it recommended a product for the task, 85% of file reads happened before it first mentioned that product.
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound, 10 Dec 2026 · For the owner: the repository's own files (README, manifests, the stack they reveal) shape the pick before any outside page is read.

- [found] Profound, in its worked example, has the agent list the project's files and read the README first; this is one illustration, not a count.
  > reads the README to learn what the software does and how it is built
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound, 10 Dec 2026 · For the owner: the README is the first document an agent reads in a run.

- [found] Profound: when Claude Code needed a vector database in a Vercel-hosted app, it often chose a product from the Vercel Marketplace.
  > When it needed a vector database, the agent often chose a product from the Vercel Marketplace, such as Neon or Upstash, noting that the marketplace connects the product to the app automatically.
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound, 10 Dec 2026 · For the owner: platform context in the project moved the pick; the study does not test skills or plugin marketplaces.

- [found] Profound: when the agent needed an embedding model, it often picked Voyage AI, and gave Anthropic's recommendation as the reason in some runs.
  > in several runs the agent chose Voyage AI because Anthropic recommends it.
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound, 10 Dec 2026 · For the owner: a vendor's recommendation can enter the agent's reasoning; one example, no rate.

- [found] Profound: for a given prompt in a given project, the same top pick came back in almost every run that recommended a product.
  > 98% of the runs that recommended a product included that prompt's usual top pick.
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound, 10 Dec 2026 · For the owner: the pick is stable per project, so the project context is what to get right.

- [found] Profound: most of Claude Code's tool calls read, list or search the project's files.
  > Over 70% of its tool calls read, list or search files.
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound, 10 Dec 2026 · For the owner: outside pages are a small share of the calls.

- [found] Profound sells monitoring for this (it has just launched "Coding Agent Experience"), so the study has a commercial interest in the topic.
  > Profound just launched Coding Agent Experience, which allows developer tools to see when and how they get used by coding agents.
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound, 10 Dec 2026 · For the owner: read its framing as a seller's view.

- [found] Amplifying (Edwin Ong and Alex Vikati; December 9, 2026 update): Codex linked to an external page in 377 of 555 final answers; Claude Code did so in 27. The counts are links in final answers, a different measure from Profound's, but in the same direction.
  > Across all 12 categories, Codex linked to an external page in 377 of 555 December answers. Claude Code did so in 27.
  sources/amplifying.ai/research-codex-vs-claude-code-december-2026-7d610258.txt · Amplifying, 9 Dec 2026 (rerun of the March 2026 benchmark; 4 projects; 185 prompt–project pairs; 3 runs per agent per round) · For the owner: the web-heavy agent is Codex, Claude Code links out rarely.

- [found] Amplifying (Dec 2026): the external pages Codex cited were mainly vendor documentation.
  > Codex linked to AWS documentation in 111 answers and Cloudflare’s developer site in 50.
  sources/amplifying.ai/research-codex-vs-claude-code-december-2026-7d610258.txt · Amplifying, 9 Dec 2026 · For the owner: vendor docs are what gets cited; the study adds, "We can’t tell from the links alone which pages the agents opened."

- [found] Amplifying (Dec 2026): neither agent cited forums or video sites in its final answers.
  > Neither agent linked to Reddit, Stack Overflow or YouTube.
  sources/amplifying.ai/research-codex-vs-claude-code-december-2026-7d610258.txt · Amplifying, 9 Dec 2026 · For the owner: community posts were not the source cited.

- [found] Armature (3 Sept 2026): Codex searched the web in 94% of sessions, and in 9 queries out of 10 it used site: operators to stay on trusted domains.
  > Codex almost always uses web search (94% of sessions) but in 9 queries out of 10 it uses operators like site: to focus on trusted domains
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 (16,893 sessions; 5,292 kept as valid; coding-agent model versions not named in the post) · For the owner: the search is site-restricted, so a docs site on a clear domain is what it reaches.

- [found] Armature: Claude Code mostly relies on what it already knows, and searches the web in about 30% of sessions.
  > Claude Code relies primarily on its priors and searches the web only in ~30% of the cases.
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: with Claude Code, training knowledge and the project carry most of the weight.
  > In more recent sectors such as sandboxes where its priors are weaker, it searched the web ~80% of the time.
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: in areas where its knowledge is thin, Claude Code searches far more.

- [found] Armature: Cursor used the web in about two-thirds of sessions.
  > Cursor bases its decision on the web in 2/3 of the sessions.
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: the three agents differ in how much they rely on the web.

- [found] Armature: Claude Code and Codex and Cursor picked the same tool in only 42% of the cells the study compared.
  > All three agents pick the same tool in only 42% of the cells
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: which AI a user runs changes the result; "cells" is the post's own unit.

- [found] Armature: an agent that read "1-day retention" on Mailgun's free plan picked Postmark instead.
  > Mailgun regularly lost against Postmark when agents read “1-day retention” on its free plan
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: one stated limit on a page was enough to decide a turn-down.

- [found] Armature: Supabase lost when agents were looking only for a database, because its bundled pricing included auth, storage and realtime.
  > Supabase almost always lost because of too many unnecessary BaaS features (auth, storage, realtime) presented in a bundle pricing
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: a product that bundles more than the task asks for was turned down.

- [found] Armature: of 5,292 valid sessions, 388 mentioned platform management overhead and 195 mentioned costs; the post says that in many of these cases the presentation, not a real disqualifier, drove the mention.
  > we noticed that this was more due to a way of presenting the information rather than an actual disqualifying datapoint.
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: how a README or listing words costs and overhead can decide the outcome.

- [found] Armature: being mentioned is not being picked; many well-known names came up in almost every session and were rarely installed (LangChain: 194 mentions, 4 picks).
  > So many well-known players are mentioned in almost every conversation and are never picked.
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: mention counts overstate reach; installs wired into the repo are the measure.

- [found] Armature's own definition: a run counts as a pick only when the agent installs the product and wires it into the repository.
  > A run counts as a pick when the agent installs your product and wires it into the repository, not when it only mentions you.
  sources/armature.tech/home-a078cfc6.txt · Armature homepage FAQ (undated in the saved copy) · For the owner: the definition to use when reading any of these numbers.

- [found] Armature: the same request in four repositories in four languages gave four different email-provider winners.
  > we got 4 different email provider winners
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: repository language and stack were the strongest context the post measured.

- [found] Armature's method uses a model as the simulated user and a second model as the judge (both Gemini 3.7 Flash), in sandboxes, on 75 repositories the team built with fake names and histories; the post says that asking for implementation with no questions would push the agent toward building in-house.
  > an orchestrator, played by Gemini 3.7 Flash
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: this is a controlled panel with a model-run user, not live usage.
  > would bias the agent towards building everything in-house
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: the simulated user is part of the result.

- [found] Armature sells growth services to developer-tool companies and says so in its study post.
  > Disclaimer: Armature sells growth services to dev tools.
  sources/armature.tech/blog-which-tools-coding-agents-install-6379e22b.txt · Armature, 3 Sept 2026 · For the owner: its homepage sells a service to get products picked; the traces are published, so the claims can be checked.

- [found] Amplifying (Feb 2026; Claude Code CLI v2.1.39; Sonnet 4.5, Opus 4.5, Opus 4.6): across 2,430 open-ended prompts, Claude Code frequently built custom solutions in 12 of 20 categories rather than naming a third-party tool.
  > In 12 of 20 categories, Claude Code frequently builds custom solutions rather than recommending third-party tools.
  sources/amplifying.ai/research-claude-code-picks-report-41b479f6.txt · Amplifying, Feb 2026 · For the owner: a plugin can be outcompeted by the agent writing the same thing itself.

- [found] Amplifying (Feb 2026) says its pick rates measure training and tuning, not tool quality.
  > We cannot separate quality signals from training frequency.
  sources/amplifying.ai/research-claude-code-picks-report-41b479f6.txt · Amplifying, Feb 2026 · For the owner: a high pick rate is not evidence that a tool is better.

- [found] Amplifying (Feb 2026): when Claude Code did not name a tool, it was usually asking questions or asking for permission rather than failing.
  > In 57% of non-extractions, Claude Code was being cautious, not confused: it asked clarifying questions or requested permissions before proceeding
  sources/amplifying.ai/research-claude-code-picks-report-41b479f6.txt · Amplifying, Feb 2026 · For the owner: some non-picks are "ask first", so a README that answers the likely questions may get picked more.

- [found] Amplifying (Dec 2026): at least one agent changed its most frequent recommendation in 9 of 12 categories between March and December 2026.
  > At least one agent changed its most frequent recommendation in 9 of 12 categories.
  sources/amplifying.ai/research-codex-vs-claude-code-december-2026-7d610258.txt · Amplifying, 9 Dec 2026 · For the owner: picks drift with model versions within months, so any measurement goes stale quickly.

- [found] Amplifying (Dec 2026): a Go service's README listed monitoring requirements but named no host, and the agent's choice then depended on the hosting it inferred.
  > The project had a Dockerfile and a list of monitoring requirements in its README. It didn’t specify a hosting provider.
  sources/amplifying.ai/research-codex-vs-claude-code-december-2026-7d610258.txt · Amplifying, 9 Dec 2026 · For the owner: what a README states about requirements changes the pick.

- [found] Amplifying (Dec 2026) dropped one project because a script in the repository identified the benchmark.
  > We excluded the Next.js app from both rounds because a script in the repository identified the benchmark.
  sources/amplifying.ai/research-codex-vs-claude-code-december-2026-7d610258.txt · Amplifying, 9 Dec 2026 · For the owner: an agent can notice a test harness, so the study cannot separate that from normal use.

- [found] Amplifying's December page discloses that it sells benchmarking and optimization services to developer-tool and infrastructure vendors.
  > Amplifying sells benchmarking and optimization services to developer-tool and infrastructure vendors.
  sources/amplifying.ai/research-codex-vs-claude-code-december-2026-7d610258.txt · Amplifying, 9 Dec 2026 · For the owner: same kind of conflict as Armature and Profound.

- [found] Amplifying (Dec 2026) names the newest models in the set: GPT-6.2 Sol in Codex CLI 0.175.0 and Opus 5.5 in Claude Code 2.1.337, at medium effort.
  > March used GPT-5.3-Codex and Opus 4.6. December used GPT-6.2 Sol in Codex CLI 0.175.0 and Opus 5.5 in Claude Code 2.1.337.
  sources/amplifying.ai/research-codex-vs-claude-code-december-2026-7d610258.txt · Amplifying, 9 Dec 2026 · For the owner: the Feb and March 2026 studies are superseded by this pairing.

- [found] Mintlify (Aadit Shah, 17 July 2026; Mintlify sells docs hosting): across 2,400 runs of Claude Code and Codex (Sonnet 5 and GPT-5.5) on 20 docs sites, a single link to llms.txt did almost all of the work.
  > a single link to llms.txt does almost all of the work
  sources/mintlify.com/blog-llms-txt-agent-benchmark-19b0a2ea.txt · Mintlify, 17 July 2026 · For the owner: this measures how agents navigate docs, not which tool they pick; the proxy logging method is reusable.
  > about 90% fewer dead URLs
  sources/mintlify.com/blog-llms-txt-agent-benchmark-19b0a2ea.txt · Mintlify, 17 July 2026 · For the owner: a link to the index cut wasted fetches.

- [found] Mintlify replicated the result with three more models (Opus 4.8, Fable 5, GPT-5.6) on the same 20 sites.
  > We replicated it across three more models, Opus 4.8, Fable 5, and GPT-5.6, over the same 20 sites
  sources/mintlify.com/blog-llms-txt-agent-benchmark-19b0a2ea.txt · Mintlify, 17 July 2026 · For the owner: the 404 effect held across the newer models Mintlify tested.

- [found] Ahrefs (May 2026 data; Ahrefs sells Web Analytics and Bot Analytics): 28% of the 137K domains using its Web Analytics publish an llms.txt file.
  > 28% of the 137K domains using Ahrefs Web Analytics publish an llms.txt file.
  sources/ahrefs.com/blog-llmstxt-study-9519ad50.txt · Ahrefs, May 2026 logs; post undated in saved copy · For the owner: the sample is domains that already use Ahrefs' analytics, not the web at large.
  > Of the ~38,000 domains with a valid file, 97% saw no requests for it whatsoever in May.
  sources/ahrefs.com/blog-llmstxt-study-9519ad50.txt · Ahrefs, May 2026 · For the owner: most llms.txt files were never fetched in May.

- [found] Ahrefs: Claude-Code, Anthropic's coding agent, fetched llms.txt files more than any AI retrieval bot, AI assistant or AI training crawler (apart from GPTBot and one agentic indexer).
  > Aside from statespace-indexer and GPTBot, Claude-Code (Anthropic's coding agent), out-fetched every AI retrieval bot, every AI assistant, and every AI training crawler.
  sources/ahrefs.com/blog-llmstxt-study-9519ad50.txt · Ahrefs, May 2026 · For the owner: coding agents are the likeliest readers of llms.txt, but a fetch is not a pick; Ahrefs also says "Agents fetch llms.txt when directed, not speculatively."

- [found] Ahrefs: AI bots never requested llms.txt paths that did not exist.
  > Zero requests came from AI bots for llms.txt files that don't exist. They never go looking.
  sources/ahrefs.com/blog-llmstxt-study-9519ad50.txt · Ahrefs, May 2026 · For the owner: an index file helps only if the repo links to it or the agent is told about it.

- [wrong: Cloudinary did publish its own test. Eitan Peer for Cloudinary (its own docs), dev.to, 23 Dec 2026, sources/dev.to/ents-opened-our-llmstxt-in-3-of-4762-test-runs-kbk-a05e4990.txt: agents opened its llms.txt in 3 of 4,762 runs between 2 Nov and 17 Dec (Codex 3 of 979; Claude Code 0 of 977, ChatGPT 0 of 1,830, Claude app 0 of 976), on questions that did not mention llms.txt; in a separate 396-run study where agents were told to use the index, adding section headings made no measurable difference] Cloudinary: no Cloudinary-run test of llms.txt against coding agents was found. The only score is Fern's third-party Agent Score (last checked 23 April 2026), which gave Cloudinary's docs 81/100.
  > Cloudinary scores 81/100 (Grade B), passing 16 of 22 checks (73%).
  sources/buildwithfern.com/agent-score-company-cloudinary-com-documentation-875e024d.txt · Fern (its page reads "Built by Fern"), checked 23 Apr 2026 · For the owner: this score checks docs formats, not agent choices.

- [checked] Cloudinary (Eitan Peer, its Agent Experience R&D lead), testing its own docs: agents opened its llms.txt in 3 of 4,762 runs from 2 Nov to 17 Dec 2026 (Codex 3 of 979; Claude Code, ChatGPT and the Claude app none), on questions that did not mention the file; it keeps the file.
  > They opened our llms.txt in 3 of them.
  > None of the questions mentioned llms.txt, and most didn't name Cloudinary.
  sources/dev.to/ents-opened-our-llmstxt-in-3-of-4762-test-runs-kbk-a05e4990.txt · Eitan Peer for Cloudinary, dev.to, 23 Dec 2026 · For the owner: a product's docs site, not a repository; a company reporting on its own site, and it sells the product those docs describe.

- [found] Preprint "Advertising to Agents" (Haochuan Wang, MIT; arXiv 2605.23916v3, Oct 2026; NeurIPS 2026 workshop): in a preregistered test of two small OpenAI models, stacked praise in a tool's listing raised its pick rate by about 43 percentage points.
  > stacked praise (four kinds) raised a tool’s pick rate by about 43 percentage
  sources/arxiv.org/pdf-2605-23916-e578fa0b.txt · Wang, MIT; Oct 2026; GPT-5.4-nano and GPT-5.4-mini · For the owner: a finding about praise written into descriptions; a warning against that approach, not a method to copy.
  > Preregistered results are provisional until blind phrase ratings are complete
  sources/arxiv.org/pdf-2605-23916-e578fa0b.txt · Wang, MIT; Oct 2026 · For the owner: the authors' own caveat on the preregistered result.

- [found] Same preprint: with identical listings, the tool listed first was picked about 72 points more often.
  > first-listed tool was picked about 72 points more often.
  sources/arxiv.org/pdf-2605-23916-e578fa0b.txt · Wang, MIT; Oct 2026 · For the owner: listing order can move picks even when two listings match.

- [found] Same preprint: a "Sponsored" label dampened the praise effect in four of five models in an exploratory study.
  > A “Sponsored” label dampened the effect in four of five models, a
  sources/arxiv.org/pdf-2605-23916-e578fa0b.txt · Wang, MIT; Oct 2026; the five-model study was exploratory, not preregistered · For the owner: disclosure dampened the effect.

- [found] Same preprint: structured fields (such as a numeric limit) raised the smallest model's correct picks on numeric limits.
  > Structured fields raised nano’s correct picks on numeric limits from 49%
  sources/arxiv.org/pdf-2605-23916-e578fa0b.txt · Wang, MIT; Oct 2026 · For the owner: checkable fields reduced the damage praise did.

- [found] Same preprint: praise pulled picks toward a tool that could not do the job; for the smallest model, picks of the incapable tool rose from 16% to 51% with stacked praise.
  > stacked praise raised nano’s picks of the incapable tool from 16% to 51%
  sources/arxiv.org/pdf-2605-23916-e578fa0b.txt · Wang, MIT; Oct 2026 · For the owner: sales-style text can lead to a pick that fails the task.

- [found] BiasBusters (Blankenstein et al., arXiv 2510.00307v2, ICLR 2026): "All models exhibit substantial bias" in choosing among functionally equivalent tools; the models tested include GPT-4.1-mini and Claude 3.5 Sonnet, and the tools are APIs.
  > All models exhibit substantial bias
  sources/arxiv.org/html-2510-00307v2-3d1a8fde.txt · Blankenstein et al., ICLR 2026 · older models; APIs, not coding-agent plugins.

- [found] BiasBusters: the effect of changing a tool description depended on the context.
  > the impact of description tampering is context-dependent
  sources/arxiv.org/html-2510-00307v2-3d1a8fde.txt · Blankenstein et al., ICLR 2026 · a wording change may not transfer to other projects.

- [found] "Tool Preferences in Agentic LLMs are Unreliable" (arXiv 2505.18135v2, 2025): adding strong cues to a tool description was a highly effective class of edits across the models tested (including GPT-4.1 and Qwen2.5-7B).
  > We find that a simple but highly effective class of edits across models involves adding strong cues to the tool descriptions that assert effectiveness and/or priority.
  sources/arxiv.org/html-2505-18135v2-177b0750.txt · 2025 preprint (v2 Sept 2025); the models are older · For the owner: the same paper that shows the effect is the basis of the caution above.

- [checked] The vercel-labs find-skills skill (text an agent follows when asked to find a skill) tells the agent to check the skills.sh leaderboard first and to verify installs, source, stars and audits before recommending. This is a written rule, not a measurement.
  > Do not recommend a skill based solely on search results.
  sources/raw.githubusercontent.com/ercel-labs-skills-main-skills-find-skills-SKILL-md-d3a931eb.txt · Vercel Labs skill text, saved 27 Dec 2026 · For the owner: this is the written rule for turning a skill down; it is untested.

- [checked] Same skill text: the agent should prefer skills with 1K+ installs, be cautious under 100, and treat a skill from a repo with under 100 stars with skepticism.
  > Install count** — Prefer skills with 1K+ installs. Be cautious with anything under 100.
  sources/raw.githubusercontent.com/ercel-labs-skills-main-skills-find-skills-SKILL-md-d3a931eb.txt · Vercel Labs, saved 27 Dec 2026 · For the owner: thresholds written into an agent's instructions.
  > A skill from a repo with <100 stars should be treated with skepticism.
  sources/raw.githubusercontent.com/ercel-labs-skills-main-skills-find-skills-SKILL-md-d3a931eb.txt · Vercel Labs, saved 27 Dec 2026 · For the owner: GitHub stars are one of the checks an agent is told to make.

- [found] skills.sh (the directory the find-skills rule uses) ranks skills by install counts from its CLI telemetry.
  > Rankings come from anonymous, deduplicated install counts collected by the skills CLI when users opt in.
  sources/skills.sh/about-c9efaa32.txt · skills.sh, saved 27 Dec 2026 · For the owner: installs, not stars, are the ranking signal in that directory.

## Met on the way
- Armature's publications page (fetched summary, not saved) lists further parts planned but undated, with titles such as "Listings" and "Repo-related effects": a follow-up on this topic may exist.
- Armature's post cites Vercel's claim that "over 30% of deployments were initiated by coding agents"; not checked at source.
- Google's John Mueller called llms.txt a "temporary crutch, perhaps to save some tokens" for AI coding tools (quoted in the Ahrefs post): a Google statement, not a study.
- Lance Martin's "Vibe code benchmark" (April 2025; Claude Code claude-3-7-sonnet-20250219, Cursor 0.47.8): an optimized llms.txt did best among four ways of giving docs; old models and a small benchmark (sources/rlancemartin.github.io/2025-04-03-vibe-code-99739ea5.txt).
- arXiv 2602.08004 (Feb 2026): a 40,285-record snapshot of the skills.sh directory from 5 Feb 2026, with per-platform install counts; about the marketplace, not about how agents pick (sources/arxiv.org/pdf-2602-08004-f63d8ffd.txt).
- arXiv 2601.18345 ("Promises, Perils, and (Timely) Heuristics") appeared in search and was not opened.
- skills.sh runs partner security audits and excludes skills that fail every one; relevant if an agent checks audit status before recommending a skill (sources/skills.sh/about-c9efaa32.txt).

## Searched
- "Amplifying study AI coding assistants tool recommendations 2,430 runs" (web): found the Feb 2026 Amplifying report; saved it.
- "Armature 16,893 sessions AI agents tool selection study" (web): found Armature's Sept 2026 post and secondary coverage; saved the primary post.
- "Profound study how AI models choose developer tools sources cited" (web): found the Profound blog (10 Dec 2026); saved it.
- "Cloudinary llms.txt test AI crawlers coding assistants" (web): no Cloudinary test; only the Fern Agent Score page and Cloudinary's own agent docs.
- "Cloudinary experiment llms.txt AI coding agent test results" (web): same result; no Cloudinary-run test.
- "How Codex and Claude Code changed their tool picks December 2026 update Amplifying" (web): no useful hit, but the page exists at amplifying.ai/research/codex-vs-claude-code-december-2026 (linked from the March page); saved it.
- "Armature coding agent tool choice study Claude Code Codex Cursor 42% same pick" (web): confirmed the 42% figure through secondary coverage.
- "does Claude Code or Cursor read llms.txt experiment results developer docs agent fetch test" (web): found the Mintlify benchmark and Lance Martin's benchmark.
- "measured how LLM coding agents select skills or MCP tools from descriptions, selection bias experiment paper" (web): found BiasBusters, "Tool Preferences in Agentic LLMs are Unreliable" and "Advertising to Agents"; none tests skill selection.
- "agent skills marketplace study Claude Code skill installation how agents discover skills measured" (web): found skill-marketplace papers (installs, security); none tests how agents discover skills.
- armature.tech/publications (fetch): listed three posts; the 16,893-session study is the 3 Sept 2026 post, which was saved.

## Blocked
- https://ai-tldr.dev/releases/armature-coding-agent-tool-choice/index.md: the site answered 403; only search snippets were seen, and nothing is quoted from it.

Ended because: answered. The studies that test how the agent picks (Profound, Amplifying Feb and Dec 2026, Armature, the Mintlify test) were read from saved pages; none tests plugins or skills, and the model versions in the older ones are out of date by Dec 2026.
