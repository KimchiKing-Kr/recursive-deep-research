# Where did the first stars of small new open-source projects come from in 2025 and 2026, and has anyone measured whether an AI recommendation or a one-command install leads to a star?
No study I found measures an AI recommendation or a one-command install turning into a star. The referrer tables I found for small projects show Google, Reddit and developer aggregators; AI assistants sent about 1% of views in the one table that has them, and one 2026 case ties an AI-written spec to visits.

## Finds
- [checked] Iki's author (Dec 14 2026) says the project got only four stars in three quiet months, then nineteen new ones in October after an Oct 3 README rewrite (a GIF and one line in words people search for, the same words also on the landing page, social preview and npm descriptions); Google clicks went from 23 to 73 between the two weeks before and after Nov 20, when the tagline changed and a one-click browser demo was added. He says none of this proves cause.
  > Then not much happened: four stars in three months.
  > Over the next two weeks Google sent 73 clicks to Iki’s pages, against 23 in the two weeks before
  sources/zeikar.dev/blog-iki-100-stars-7c481dc4.txt · Iki's author, Dec 14 2026 · A first-hand account of one project's first hundred stars by date (no count per source); the author ties the October and November jumps to wording and search, and the December surge to an AI-written spec during a Japanese X trend.

- [checked] Iki's author reports that a Japanese X article (about 350,000 views), posted by a person and noting that Meta's Muse wrote all of it, was mostly a spec for other AIs that named Iki as its engine, and that the "odd" l.meta.ai referrals came from there; GitHub views went from about 100 a day to 412 on Dec 11, with twelve stars that day, while other projects rode the same trend and a second wave from Vietnam had a source he never found.
  > Nobody pitched Iki to anyone. A model read a precise description of what it takes, saw that it matched what Nano Banana 3 hands back, and wrote it into a spec that other people’s AIs would then follow.
  > The odd l.meta.ai referrals in my analytics came from there.
  > The heading is louder than the evidence: none of this proves cause.
  sources/zeikar.dev/blog-iki-100-stars-7c481dc4.txt · Iki's author, Dec 14 2026 · The only first-hand case I found where an AI's pick is tied to visits and stars; it is one case. The third quote ("none of this proves cause") was said about the October and November description changes, not about this article.

- [checked] In a 14-day GitHub referrer table for 63 repositories (one account, Aug 2026), AI assistants account for a bit over one percent of the views GitHub could attribute to a source: 43 in total, 36 of them from three claude.ai visitors.
  > The assistants total 43 views once you add doubao.com, a bit over one percent.
  > Worth noting that 36 of those came from three unique visitors on claude.ai
  sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt · Will McGinnis, Aug 13 2026 · The only measured referrer split with AI sources in it; most of the repos are old, but about four fifths of the fortnight's views (3,137 of 3,853) went to one new one, python-skills; these are views, not stars, and the 14-day window is short.

- [checked] The same table puts Google at most of the attributed views, and the author says social media sent nothing worth counting.
  > Google is 78 percent of them
  > Nothing arrived from social media in a quantity worth printing.
  sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt · Will McGinnis, Aug 13 2026 · In this one account search is the main attributed source of views; the author concludes that the README is the landing page.

- [found] A new npm package with 6 GitHub stars after about two weeks had echojs.com as its top external referrer (36 views, 18 unique visitors), and dev.to sent it no visitors despite more than 300 article views.
  > Echo JS is the top external traffic source by unique visitors. Not dev.to. Not Hacker News. Not Reddit.
  > dev.to sent 0 visitors to github.com/ckmtools/textlens despite 300+ article views.
  sources/dev.to/w-i-got-6-github-stars-without-a-launch-event-4df0-9cf9c71a.txt · ckmtools (a dev.to author), Mar 16 2026 · A small new project with a real 14-day referrer table; the table lists no AI assistant among its referrers, and the package had 82 npm downloads that week.

- [found] FlowSkill, a new open-source tool, had 13 GitHub stars 11 days after its Product Hunt launch, and its author says distribution was near zero before the launch and stayed near zero through it.
  > First, distribution was near zero before launch, and it stayed near zero through launch.
  > I cannot attribute the stars. None of the four new stargazers said where they came from.
  sources/dev.to/owskill-what-a-quiet-launch-actually-measured-4abe-9005937d.txt · FlowSkill's developer, Nov 14 2026 · A near-zero case with every channel listed; its Show HN and X accounts were flagged or paused before launch, and the author cannot say where the four stars came from.

- [found] A developer whose Show HN scored 1 point reports no traction and no star bump, and says most Show HN posts get none.
  > It scored 1 point. No traction, no front page, no star bump.
  > Most Show HN posts simply don’t gain traction.
  sources/danfking.github.io/blog-2026-04-23-show-hn-by-the-numbers-eb0c9642.txt · Daniel King, Apr 23 2026 · A zero-outcome account from the same analysis; he counts himself among the 29% of posts that get no bump.

- [found] Among 188,085 Show HN posts, stars for the highest-scoring repos spike on day one and the effect has a half-life of about 24 hours.
  > The half-life of a Show HN bump is almost exactly 24 hours. After 48 hours, 92% of the star-getting is over.
  > The dataset is biased toward high-scoring posts for the star analysis, since I couldn’t practically fetch star histories for all 51k repos.
  sources/danfking.github.io/blog-2026-04-23-show-hn-by-the-numbers-eb0c9642.txt · Daniel King, Apr 23 2026 · The closest measured link from HN traffic to stars, but the star sample is only the top 491 repos by HN score (258+ points), so it says nothing about a typical small plugin.

- [checked] A preprint on 138 AI and LLM repositories launched on Hacker News in 2024 and 2025 reports average star gains of 121 in 24 hours and 289 in a week, but its repositories had a mean of 1,247 stars before launch.
  > repositories gain an average of 121 stars within 24 hours, 189 stars within 48 hours, and 289 stars within a week of HN exposure.
  > Mean baseline stars | 1,247 |
  sources/arxiv.org/html-2511-04453v1-7659a183.txt · Obada Kraishan, arXiv 2511.04453 (submitted 6 Nov 2025) · This is the known study, and it checks out: the sample is established repos, the sample was built from HN posts found by keyword ("LLM," "transformers," "RAG," "agents"), and it has no referrer data, so it cannot show who starred.

- [found] The same preprint finds that the "Show HN" tag gives no statistical advantage once other factors are controlled, and its authors say the design cannot show cause.
  > the “Show HN” tag shows no statistical advantage after controlling for other factors
  > First, our observational design does not allow us to establish causation.
  sources/arxiv.org/html-2511-04453v1-7659a183.txt · Obada Kraishan, arXiv 2511.04453 (6 Nov 2025) · Matters for a launch plan that assumes a Show HN label helps; the table row behind it is Show HN vs Others (48h) at -119.2 with p = 0.39.

- [found] A study of Claude Code's tool picks (2,430 prompts, February 2026 models) says its recommendations reflect training data, not an evaluation of tool quality, and that building custom code was its most common pick.
  > This is not developer consensus. Claude Code's recommendations reflect its training data, RLHF tuning, and system prompt, not independent evaluation of tool quality.
  > The biggest finding: agents build, not buy.
  sources/amplifying.ai/research-claude-code-picks-report-41b479f6.txt · Amplifying (Edwin Ong and Alex Vikati), Feb 2026 · The closest measurement of what an AI recommends; a new repo can only be picked if it is already in the model's knowledge. The page links a newer "December 2026 update" that I could not retrieve. My inference, not theirs: a new repo is picked only if the model already knows it.

- [found] In a vendor-run study of Claude Code (Opus 5.5, runs Nov 23 to 28 2026), the agent went online in 3% of runs and recommended from memory, and a repeat of the same prompt gave the same top pick in 98% of recommending runs.
  > The web plays a small role. The agent went online in 3% of runs, usually to check pricing or documentation for a product it had already named.
  > When we ran the same prompt in the same project again, 98% of the runs that recommended a product included that prompt's usual top pick.
  sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt · Profound (a company that sells AI-visibility tracking), 2026 · Suggests a repo has to be in the model's memory to be recommended at all; the author sells tracking for this, so treat it as a vendor measurement.

- [found] In a crawl of Claude Code plugin directories (Aug 2026), 86.7% of marketplaces hold exactly one plugin, and stars on a plugin page belong to its source repository, which can be a different project.
  > 86.7% of all 1,463 marketplaces never grow past that single entry.
  > GitHub star counts belong to the plugin's source repo
  sources/claudemarket.ai/blog-claude-code-plugin-ecosystem-data-2026-3f63c64f.txt · Claude Market (a commercial directory), 6 Aug 2026 · Stars on a plugin are a poor measure of that plugin; the same page notes the official plugin repo has one star while the repo it sits beside has 134,364.

- [checked] The skills.sh directory ranks skills by anonymous install counts from the skills CLI, and Vercel's find-skills skill tells an agent to check that install leaderboard before searching.
  > We index every public skill that ships through the open skills CLI and rank them by anonymous install telemetry.
  > The leaderboard ranks skills by total installs, surfacing the most popular and battle-tested options.
  sources/skills.sh/about-c9efaa32.txt · skills.sh (Vercel), undated; find-skills SKILL.md in sources/raw.githubusercontent.com/ercel-labs-skills-main-skills-find-skills-SKILL-md-d3a931eb.txt · An AI following find-skills reads an install ranking first (the same file later has it check GitHub stars too); the counts come from telemetry that the about page calls opt-in and the FAQ says can be disabled.

- [checked] In a preregistered study, adding four kinds of praise together to a tool's description raised how often two small OpenAI models picked it, by about 43 percentage points, when each chose between two tools.
  > In a preregistered study, stacked praise (four kinds) raised a tool’s pick rate by about 43 percentage points, matching or beating a verifiable specification.
  sources/arxiv.org/html-2605-23916v3-08529cd5.txt · Advertising to Agents preprint (arXiv 2605.23916v3, 16 Oct 2026) · The only measurement I found of a listing's wording moving an AI's pick; it is a lab setup with two tools (the preregistered part on OpenAI models, an exploratory part on five including Claude), not GitHub, and it measures no stars. Its author argues the fix belongs to the registry.

- [found] A Trooper (open-source LLM proxy) developer reports that the two largest traffic peaks were Reddit posts, and that a LinkedIn post drove fewer clones than Reddit or HN.
  > The #1 and #2 peaks were both Reddit-driven.
  > LinkedIn is good for reach and credibility. It is not a clone driver.
  sources/dev.to/ce-llm-proxy-for-7-weeks-then-i-did-the-exact-39ln-632c2da7.txt · Shouvik Palit, Jun 15 2026 · A first-hand GitHub referrer log for a new open-source tool; no AI assistant appears among its referrers, and its one "Claude Code integration chat" spike (May 25) drove 76 clones.

## Met on the way
- Skill Roulette (arXiv 2611.23266): measures whether an installed skill is actually invoked by the agent; saved text has only the pre-registered plan (20,400 trials), no results. Relevant because an install is not a use. Source: sources/arxiv.org/html-2611-23266-d2e9dc70.txt
- Appsmith's 2021 stargazer analysis (sources/dev.to/appsmith-on-github-what-do-we-know-about-them-53pj-e6cf8432.txt): says its Reddit post and Hacker News showcase "got us a lot of traffic"; too old for the 2025-2026 window, but it names channels by hand.
- Cockroach Labs stars post (sources/cockroachlabs.com/blog-what-can-we-learn-from-our-github-stars-671bd368.txt): press mentions (Hacker News, Wired) lined up with star jumps; undated and about a large company.
- Fake-star research, arXiv 2412.13459 ("Six Million (Suspected) Fake Stars on GitHub"): appeared in search results, not saved; it means raw star counts can be inflated, which weakens any attribution from stars.
- Higoodie 2026 AI referral report (sources/higoodie.com/blog-ai-search-traffic-report-2026-308052d4.txt): AI referral shares for websites, not repositories; not used for numbers.
- The "Get Mentioned by AI" offers on Claude Market and Profound are sales pitches; the two vendor measurements above should be read with that in mind.

## Searched
- "arXiv 2511.04453 Hacker News launches AI repositories GitHub stars" (web): found the preprint and its abstract.
- "where do GitHub stars come from Hacker News referral traffic open source launch study" (web): no study that splits stars by referrer.
- "I launched my open source project on Hacker News and GitHub stars referrer traffic breakdown 2025" (web): no 2025 referrer breakdown; an unsaved analytics write-up (skyvern.com) surfaced as a lead.
- "first 100 GitHub stars where did they come from postmortem referrers Reddit Hacker News Twitter breakdown" (web, extended): the Iki postmortem; the rest were advice pages.
- "Claude Code plugin marketplace GitHub stars growth developer experience launched plugin got zero stars" (web): the Claude Market crawl; no zero-star plugin account.
- "Show HN launch got 2 points no stars postmortem open source tool 2026 traffic numbers" (web): the Show HN analysis and the FlowSkill and Burnish cases.
- "launched open source AI agent skill plugin results: installs vs GitHub stars numbers after one month honest postmortem" (web, extended): no postmortem; install leaderboards only.
- "GitHub repository traffic referrals from ChatGPT Claude Perplexity AI assistants recommended my open source project stars measured" (web, extended): no direct measurement; the McGinnis table.
- "npx one-command install open source tool stars correlation measured study developer tools adoption install command" (web): no study linking install commands to stars; a 2020 CMU npm adoption paper is about badges, not installs.
- "my library started getting traffic after Claude or ChatGPT started recommending it, GitHub stars growth from LLM recommendations anecdote 2026" (web, extended): nothing attributed to an AI recommendation.
- "Reddit post brought GitHub stars referrer data open source project 2025 breakdown of where stars came from" (web): the Trooper post and AFFiNE's self-reported Reddit numbers (not saved).
- "GitHub traffic referrers table after Show HN launch: news.ycombinator.com unique visitors clones stars, open source CLI 2026 postmortem" (web, extended): nothing new; the Indie Hackers front-page postmortem was blocked.
- "How Codex and Claude Code changed their tool picks December 2026 update amplifying" (web): no December 2026 edition found.

## Blocked
- https://www.indiehackers.com/post/front-page-of-hn-the-full-postmortem-traffic-lessons-surprises-cbe9e0a7f6: the site answered 403 to the save tool; a search snippet says the post reports about 6k page views and 500+ unique visitors directly from HN, not used as a find.
- https://medium.com/@federicoterzi/the-journey-to-my-first-100-github-stars-aef05d796a18: the site answered 403.

Ended because: the last searches added nothing new. Still untried: the Amplifying December 2026 edition of the tool-picks study, and Claude Code plugin install counts set against star counts for the same plugins.
