# From the makers of small AI-assistant plugins, skills and MCP servers published in 2026: what brought users, what brought nothing, and what they changed on the repo page
Partly answered: 35 finds from 17 saved first-hand accounts (mostly 2026). Single Reddit, Hacker News or marketplace moments brought the biggest numbers, and several authors report those spikes faded within days (LinkedIn in one case, a dev.to post in another). Repo-page edits were rarely measured. Channel numbers are self-reported, and clones and npm downloads are not users.

## Finds
- [checked] Shouvik Palit, tracking GitHub traffic spikes for his Go LLM proxy Trooper over 7 weeks: the two biggest were Reddit, and of about 7,000 views of his four simultaneous subreddit posts (views of the posts, not of the repo) nearly 4,000 were on r/ollama, the smallest of the four subreddits.
  > r/ollama alone drove nearly 4,000 of those views. Not r/LocalLLM. Not r/ClaudeCode. r/ollama, the smallest of the four communities.
  sources/dev.to/ce-llm-proxy-for-7-weeks-then-i-did-the-exact-39ln-632c2da7.txt · Shouvik Palit, 15 Jun 2026 · the strongest channel number in the set; the framing was a problem-first Reddit post, not a README change, and he states the lesson as "Precision beats reach".

- [checked] Shouvik Palit on LinkedIn for the same project: a LinkedIn post moved clones, but less than Reddit and only briefly.
  > It did move the needle, 34 more clones than the pre-post baseline, but the effect faded within 48 hours and the unique cloner ratio was lower than Reddit.
  > Lesson: LinkedIn is good for reach and credibility. It is not a clone driver.
  sources/dev.to/ce-llm-proxy-for-7-weeks-then-i-did-the-exact-39ln-632c2da7.txt · Shouvik Palit, 15 Jun 2026 · a failure-side number for a common channel; "clones" are GitHub clones, not installs.

- [checked] Shouvik Palit on what came after the May peak: his table marks 6, 7 and 9 June as organic (163 to 175 clones a day), and a second problem-first r/ollama post, about a new feature, brought 289 clones on 10 June. His line that ranks 3 and 4 had no posts is contradicted by his own table and later section, where they are that post and its decay.
  > Ranks #3 and #4 (the highest views since the May peak) happened with zero posts in the preceding two weeks. Pure organic discovery.
  > Lesson: the launch playbook isn't a one-time unlock. It's a template.
  sources/dev.to/ce-llm-proxy-for-7-weeks-then-i-did-the-exact-39ln-632c2da7.txt · Shouvik Palit, 15 Jun 2026 · the "after" evidence: late organic discovery, and a repeat launch he reports as a comparable result; one author's data.

- [found] Ali Sait Teke, six months after publishing Photoshop MCP (50 tools at first, for Cursor and Claude): GitHub stars went from almost nothing in April to about 567 by September, and npm pulled about 10,400 downloads a week.
  > GitHub stars went from almost nothing in April to about 567 now.
  > On npm it is pulling about 10,400 downloads a week.
  sources/alisait.com/blog-photoshop-mcp-update-b7775047.txt · Ali Sait Teke, 7 Sep 2026 · a long-tail install-command tool with numbers over six months; the author's own caveat is in the next find.

- [found] Ali Sait Teke on how he reads those numbers: directory scores and npm counts are discovery signals, and sessions from the server's own telemetry are what he trusts more.
  > Altitude is npm downloads per day on a log scale (weekly average; npm counts include CI and mirrors).
  > The number I care about more is who actually opens Photoshop with it — because leaderboards are easy to game, and sessions are not.
  sources/alisait.com/blog-photoshop-mcp-update-b7775047.txt · Ali Sait Teke, 7 Sep 2026 · shows why npm downloads overstate users; "about 1,200 people a day" is his anonymous telemetry, not checked by anyone else.

- [found] Ali Sait Teke on a product-surface change after the first version: he replaced a set of raw API tools with recipes and a state-first loop.
  > The first version exposed a lot of Photoshop as MCP tools and hoped the model would compose them. That is the demo that looks good in a README. It is also how you get brittle scripts, half-applied filters, and a document nobody wants to undo through.
  sources/alisait.com/blog-photoshop-mcp-update-b7775047.txt · Ali Sait Teke, 7 Sep 2026 · a product change he says he made; no before/after number is given for it.

- [checked] fujibee, on a ~500-line bash and SQLite tool that lets Claude Code and Codex message each other: GitHub stars went from 5 to 320 in about a week, with forks and outside pull requests, which he says came from a series of posts across channels, not from one big spike.
  > Instead it went 5 → 320 in a week, picked up forks, derivative projects, and pull requests from people I've never met.
  sources/dev.to/cli-agent-messaging-layer-320-stars-in-a-week-1b75-7affba6c.txt · fujibee, 4 Jun 2026 · a coding-assistant tool with the full first week's numbers (the same post gives forks 0 to 15).

- [checked] fujibee on the first post that got traction: a short video of the tool working, not an explanation of the architecture.
  > The first post that got traction wasn't a description of the architecture — it was a 23-second clip of two Claude Code instances autonomously playing tic-tac-toe over agmsg, with no human input.
  sources/dev.to/cli-agent-messaging-layer-320-stars-in-a-week-1b75-7affba6c.txt · fujibee, 4 Jun 2026 · what first got traction: a moving demo inside the post; he gives no stars per post.

- [checked] fujibee on what sank: a cold English article with no lead-in got almost nothing, and his first Show HN author comment was removed by the spam filter.
  > My first English post sank. The very first English writeup got ~3.6K impressions and basically no conversion.
  > my first author comment got auto-killed by the spam filter within seconds — too long, too promo-shaped.
  sources/dev.to/cli-agent-messaging-layer-320-stars-in-a-week-1b75-7affba6c.txt · fujibee, 4 Jun 2026 · failures on the same tool; he says Show HN went badly, and that deleting and reposting the comment is what gets the replacement marked dead.

- [checked] fujibee on Reddit: a new account could not post in the high-value subreddits.
  > Reddit was a non-starter. The high-value subreddits gate new accounts on age and karma, and mine had neither when I needed it.
  sources/dev.to/cli-agent-messaging-layer-320-stars-in-a-week-1b75-7affba6c.txt · fujibee, 4 Jun 2026 · a channel closed to him at launch; he suggests warming the account before launch.

- [checked] Mert Köseoğlu, after a Hacker News write-up on Context Mode (an MCP server for Claude Code, described as cutting context use by 98%): the post reached 565 points and the repo went from 228 stars to over 2,600 in six days.
  > I got 565 points, 107 comments, and the kind of feedback that makes you stay up until 4 AM shipping features.
  > In six days, the repo went from 228 stars to 2,600+.
  sources/mksg.lu/blog-context-mode-v1-release-769dd308.txt · Mert Köseoğlu, 7 Mar 2026 · the clearest Hacker News example with numbers; the star counts are his, and the post names the HN thread as the main reason for the next release.

- [checked] Julius Brussee, on a prompt he put on GitHub that makes Claude Code answer tersely: Reddit carried it first and Hacker News second, then YouTube, newsletters and tech outlets; the install was one line, and he says "The timing was the whole thing" (anger over usage limits).
  > Reddit caught it first. Then Hacker News.
  > The install was one line. Three intensity levels.
  sources/polder.substack.com/p-two-weeks-in-the-cave-dd98163a.txt · Julius Brussee, 19 Apr 2026 · the channel order for a joke-plus-benchmark repo; he reports 37,000 stars two weeks in and names no repo-page change.

- [checked] Julius Brussee on the saving he reports: it comes from a benchmark he ran himself, not a third-party one.
  > The result was around 65% fewer output tokens across ten real coding tasks, with no loss in accuracy.
  sources/polder.substack.com/p-two-weeks-in-the-cave-dd98163a.txt · Julius Brussee, 19 Apr 2026 · he says some readers arrived through a screenshot of a benchmark; the post gives no task list or variance.

- [checked] Rohit Purkait, in a dev.to post labelled "Fully Autonomous", DEV's tier for text generated primarily or entirely by AI, on his Claude Code design skill (tastemaker): the repo gained 49 stars the week after his July dev.to post, which the post calls "a launch pad, not a channel"; by December dev.to was not among the top ten referrers.
  > The week after it went out, the repo got 49 stars.
  > dev.to isn't in the top 10 at all. Not even with a post that has 44 comments on it.
  sources/dev.to/i-cant-tell-you-where-my-best-week-came-from-14lg-1d8e2095.txt · Rohit Purkait, 8 Dec 2026 · the smallest of three star bumps, then no measurable traffic five months later; the label's meaning is in sources/dev.to/dev-tools-for-nuance-clarity-and-better-feeds-34mk-091dad32.txt.

- [checked] Rohit Purkait (same AI-labelled, "Fully Autonomous" post): in the 14 days to 8 Dec, YouTube sent more visitors than the rest of the top ten referrers combined, from a video the post says he could not identify.
  > YouTube sent more visitors than everything else in the top 10 combined. 788 out of 1,423.
  sources/dev.to/i-cant-tell-you-where-my-best-week-came-from-14lg-1d8e2095.txt · Rohit Purkait, 8 Dec 2026 · visitors, not stars, and not the window of his biggest star jump.

- [checked] Rohit Purkait (same AI-labelled, "Fully Autonomous" post) on the measurement gap that left one spike unexplained: GitHub keeps traffic for 14 days only, and he had no record of where 159 stars in four days came from.
  > GitHub traffic data, meaning views, clones and referrers, only covers the last 14 days.
  > August 24 to 27: 159 stars in four days. 76 of them on August 25 alone.
  sources/dev.to/i-cant-tell-you-where-my-best-week-came-from-14lg-1d8e2095.txt · Rohit Purkait, 8 Dec 2026 · the reason to log traffic daily before the window closes; the cause of the August spike stays unknown.

- [checked] Rohit Purkait (same AI-labelled, "Fully Autonomous" post) on the README: it says the before/after example is what people share, as a reading, not a test.
  > The thing people share is the before/after. The README leads with one prompt built twice, once with the skill and once without. Both are live pages.
  sources/dev.to/i-cant-tell-you-where-my-best-week-came-from-14lg-1d8e2095.txt · Rohit Purkait, 8 Dec 2026 · no before/after star count is given for it.

- [checked] Rohit Purkait (same AI-labelled, "Fully Autonomous" post) on clones versus installs: unique cloners are nearly as many as unique visitors, which the post guesses is the plugin install, and labels a guess.
  > 1,584 unique cloners against 1,749 unique visitors. That's almost one to one. My guess is that's the Claude Code plugin install, which clones the repo.
  sources/dev.to/i-cant-tell-you-where-my-best-week-came-from-14lg-1d8e2095.txt · Rohit Purkait, 8 Dec 2026 · a warning that clones are not installs, with his own unverified inference.

- [checked] Eban Schachter, on his spreadsheet plugin in the Claude Marketplace, with what he calls zero marketing (no launch post, Product Hunt or ads in week one; his week-one LinkedIn post then linked to it): 820 installs at two weeks, up from 527 at one week.
  > No launch post, no Product Hunt, no ads. Just shipped it and let the directory do its thing.
  > → 820 installs (was 527)
  sources/linkedin.com/e-developertools-activity-7516538175960559616-QqwC-994723ea.txt · Eban Schachter, Oct 2026 · a marketplace-only channel with numbers; "zero marketing" is his own statement.

- [checked] Eban Schachter on Claude's chat suggestions as a channel: 80 of 527 installs at one week and 216 at two weeks, which he gives as 26% of all installs.
  > Claude is recommending my plugin on its own. Chat suggestions jumped from 80 to 216.
  > The wildest stat? 80 installs came from Claude itself recommending my plugin to users in chat.
  sources/linkedin.com/e-developertools-activity-7516538175960559616-QqwC-994723ea.txt · Eban Schachter, Oct 2026 (one-week and two-week posts) · the two posts agree (216 of 820 is 26%); his own figures for one plugin, in posts that also promote it.

- [found] Aamish Ahmed, building ctxpack (a repo packer for LLM context, with an MCP server) in public: nine outside contributors and 10 forks in a week, with zero stars.
  > Today it has 9 external contributors, 10 forks — and still 0 stars.
  > What actually brought contributors: not features. Good-first-issues that were real, small, and verifiable
  sources/dev.to/in-7-days-0-stars-building-ctxpack-in-public-252j-e8108f62.txt · Aamish Ahmed, 23 Dec 2026 · contributors came from labelled first issues; he says stars "follow distribution" but names no channel for them.

- [found] Tatsuya Shimomoto, after eight pull requests to a 57,000-star bundle repo for Claude Code skills were merged: a skill in that bundle reaches every user who installs it, because the marketplace add copies the whole repository.
  > All 8 PRs I submitted in February were merged.
  > I verified this myself. `marketplace add` copies the entire repository locally, and `plugin install` activates the skills.
  sources/dev.to/hip-my-claude-code-skills-to-57000-developers-4g43-35b3698f.txt · Tatsuya Shimomoto, 3 Mar 2026 · a distribution path outside one's own repo; the 57,000 stars belong to the bundle, not to his skills.

- [found] Sukin Shetty, on his Claude Code memory plugin (Nemp Memory) seven days after launch: 51 GitHub stars and 397 unique developers who installed it, after posts on LinkedIn, Reddit, HN and X.
  > → 397 unique developers installed it
  > 51 stars. 1,076 installs. 397 developers.
  sources/linkedin.com/ublic-claudecode-activity-7427240219961307136-jkVr-bf029fad.txt · Sukin Shetty, 11 Feb 2026 · a one-week count; his post uses "clones" and "installs" for the same 1,076, so treat the install figure with care.

- [found] Sukin Shetty on what sank in the same week: a subreddit downvoted the post and a Hashnode article got 7 views; he attributes the decline to repeating one angle.
  > r/opensource downvoted me.
  > Hashnode got 7 views.
  > Same angle to same audience = declining engagement.
  sources/linkedin.com/ublic-claudecode-activity-7427240219961307136-jkVr-bf029fad.txt · Sukin Shetty, 11 Feb 2026 · the failures he lists; no numbers are given for the subreddit.

- [found] Nahum Litvin, on prismantis (a Claude Code mod that draws tables and charts): 16 stars came in one day, and a bug report about copy buttons showed his README was wrong.
  > 16 stars in one day. The first forks showed up.
  > Two releases came out of it, including keyboard copy commands, because the report also showed my README was wrong.
  sources/catchkill9.dev/posts-prismantis-contributors-7126bc51.txt · Nahum Litvin, 9 Oct 2026 · a repo-page fix that came from a user report; the README wording itself is not quoted.

- [found] Nahum Litvin, on prismantis one week in: 60 stars and 10 forks, and three of six forks had work he had not been sent; he opened one issue per fork to reach the authors.
  > Seven days later it had 60 stars, 10 forks and PRs from people I've never met.
  > GitHub has no DMs and their forks had Issues turned off, so I opened one issue per fork on my repo and @mentioned the author.
  > So ask the forks. 3 of 6 had fixes nobody told me about.
  sources/catchkill9.dev/posts-prismantis-contributors-7126bc51.txt · Nahum Litvin, 9 Oct 2026 · a repo-side outreach step that produced pull requests; the stars and forks numbers are from one week.

- [found] Nahum Litvin, on prismantis over its first 40 days: 76 GitHub releases and 31 people besides him with code in it.
  > In its first 40 days it went from 0.1.0 to 0.45.4, with 76 GitHub releases, and 31 people besides me have code in it.
  sources/catchkill9.dev/posts-prismantis-d210ed94.txt · Nahum Litvin, 2 Oct 2026 (page updated with each release) · the release cadence and contributor count after launch; no star count is given in this post.

- [found] Ali Sait Teke, on his Photoshop MCP launch: he expected a handful of people who used both Cursor and Photoshop, and then "a lot of other people" tried it.
  > I thought a handful of people who already lived in both Cursor and Photoshop might try it.
  > They did. Then a lot of other people did too.
  sources/alisait.com/blog-photoshop-mcp-update-b7775047.txt · Ali Sait Teke, 7 Sep 2026 · the expectation against the result; no launch channel is named in the post.

- [found] wezzard (author of opencode-vision, a vision plugin for OpenCode): 1,300+ npm downloads in 24 hours, but the first Reddit post and X article did not link to the GitHub repository.
  > npmjs.com showed that this plugin hit 1,300+ downloads in the first 24 hours after the release.
  > my first Reddit post and X article did not mention the GitHub repository.
  sources/wezzard.com/post-2026-07-1300-downloads-in-24-hours-6668-b0675dd2.txt · wezzard, 3 Jul 2026 · the clearest repo-page failure in the set: the install command travelled, the repo link did not.

- [found] wezzard on what followed: the new standalone repo had zero stars after the npm spike, and a name collision let Google favour an older project.
  > the new standalone repository had zero stars even after the npm download spike.
  > Because the names collided, Google could prefer the older project.
  sources/wezzard.com/post-2026-07-1300-downloads-in-24-hours-6668-b0675dd2.txt · wezzard, 3 Jul 2026 · the failure after launch; the post gives no star count after the repo was moved out of the monorepo.

- [found] The Data Nerd, a VC deal-flow MCP server on npm: the Product Hunt launch got zero votes, while a single Discord message brought three installs.
  > Three free MCP installs from a single Discord message. Zero installable conversions from the broad PH push the same day.
  > 0 votes, 0 comments at T+8h.
  sources/dev.to/s-what-the-comments-taught-me-that-the-launch-1g9d-6cb888f3.txt · The Data Nerd, 4 May 2026 · the sample is three installs, and the product is not a coding tool; it is here because the Product Hunt zero is clear.

- [found] laguia, two MCP servers for trading agents: of the directories listed, Glama was the most impactful, because it checks that the server runs.
  > Glama was the most impactful. They verify your server actually works (Docker build, tool inspection) which gives you credibility.
  sources/dev.to/2-production-mcp-servers-heres-what-i-learned-1lc-420de0ca.txt · laguia, 9 Mar 2026 · a directory listing as the one outside channel he ranks; no install or star numbers are given.

- [found] Immanuel Gabriel, on FreshContext (an MCP server with a website, npm package and registry entry): once the surfaces were public, he made the tool count and version agree everywhere.
  > If the website says 21 tools, the registry should say 21 tools.
  > Do not publish or update public surfaces until the live path works.
  sources/dev.to/hipping-an-mcp-server-making-it-fail-honestly-26fl-fefa9858.txt · Immanuel Gabriel, 13 May 2026 · a repo and listing consistency rule; he reports no user or star counts.

- [found] Steven Jieli Wu, on the Claude Code Buddy launch: stars, a Reddit thread and Google pickup came in the first days, and a README comparison table then caused a community problem.
  > By Friday we had stars, a Reddit thread, and organic Google pickup. But a comparison table in the README almost caused a community problem
  sources/dev.to/rst-principles-architecture-and-the-token-tax-5g4p-e5a4c320.txt · Steven Jieli Wu, 20 Apr 2026 · the README change is named but not described in the saved post; the follow-up post was not found.

- [found] enso lab, on a profile README turned into a curated index of growth-hacking skills for Claude, ChatGPT and Manus: 835 repo stars in 12 days, against fewer than 5 new stars a week before, but contributions barely moved.
  > Before the rewrite, our repos averaged fewer than 5 new stars a week, most of them from people who had already met us.
  > Contributions barely moved.
  sources/enso.bot/blog-github-profile-readme-a602b298.txt · enso lab, 16 Aug 2026 · the best-documented profile-page change in the set; the baseline is their other repos, not a control, and the authors sell growth tooling.

## Met on the way
- Pragmatic Engineer piece on MCP servers (search summary only, not saved): reported that most public MCP servers have few to zero users, with most users inside companies; relevant to what counts as a user.
- Manufact / mcp-use, "The road to 10,000 stars" (saved, but 2025, outside the 2026 window): stars doubled and downloads tripled in six weeks after about ten launches during the YC batch; a LangChain shout-out in April 2025 preceded the 1,000-star mark, and a Show HN front-page post came in August 2025, after 5,000 stars. Relevant as the best-documented launch cadence account, though not 2026.
- Ry Walker, Claude Plugin Marketplace research (saved, June 2026, secondary): the official marketplace is pre-registered in every Claude Code install; approval is "at Anthropic's discretion"; the page lists 258K to 867K installs for the top five plugins. Relevant to whether to submit at all; not first-hand.
- "Anthropic plugin marketplace post-approval analytics" (search summary only, CryptoBriefing, not saved): said developers get usage analytics after approval; no developer reported the figures. Relevant as a measurement path.
- Emre Savas, a skill-only plugin with no backend (saved, May 2026): one SKILL.md and two install commands; no numbers. Relevant to the "no backend, no account" pattern.
- Basant Bhattarai, greenproof (saved, Nov 2026): a Claude Code, Codex and Cursor plugin with a MEASUREMENTS.md in the repo and commands to reproduce each number; no user counts. Relevant as a repo practice.
- Sarthak Rastogi, agent-engineer plugin (search summary only, Oct 2026): a blinded A/B test with 53% vs 34% of requirements met; no user numbers. Relevant to whether a repo can publish an effect size.
- Redocly, a docs plugin for Claude Code, Codex and Cursor (search summary only, Dec 2026): one repo, the plugin itself has no code. Relevant to shipping one repo to several assistants.
- newscatcher, "How To Present/Show Open-Source Projects" (saved, older Python package): a GIF demo and a one-line description credited with 500 stars in a day; a single anecdote, not 2026.
- dev.to "I Analyzed 10,000 GitHub READMEs" (saved, analysis): top repos more often include a GIF (89%) and a one-line install (94%) than repos under 10 stars (12% and 34%); a cross-section, not a before/after test.

## Searched
- "I published my Claude Code plugin on GitHub, what got stars and users, lessons after launch" (web): ECC and claude-mem aggregate pieces; no first-hand author account.
- "I released my Claude Code skill open source, here are the GitHub stars after launch and where the traffic came from" (web): surfaced the levelup 400-to-1,000 star post, which was blocked (see Blocked).
- "Show HN MCP server I built for Claude Code, results after posting, stars and installs" (web): no first-hand Show HN author post with numbers.
- "post-mortem launching my MCP server 2026 what worked what did not GitHub stars" (web): led to the dev.to launch posts saved above, and to BuyWhere, which was blocked.
- "Show HN: Claude Code plugin I built, what happened after the post, points and GitHub stars" (web): HN Showcase listings with 1 to 18 points; no author follow-up.
- "my Claude Code skill post on r/ClaudeAI was removed for self-promotion" (web): guides only; no first-hand Reddit account.
- "I added a demo GIF and a one-line install to the README of my Claude Code plugin..." (web): advice pages and a README analysis; no before/after by a plugin author.
- "news.ycombinator.com Show HN Claude Code skill open source" (web): aggregator listings only; no HN item pages came up.
- "I built an MCP server for Claude Code and posted it to Reddit and Hacker News..." (web): mcp-use milestone page (saved, 2025) and generic pieces.
- "Cursor rules or OpenCode plugin open source launch results two weeks..." (web): no post-mortem; opencode-rules is listed at about 120 stars on Trendshift, undated.
- "first-person retrospective of publishing an open source Claude Code plugin..." (Exa): surfaced the Nemp LinkedIn post, the tastemaker dev.to post, the Photoshop MCP post and the Trooper post.
- "I rewrote the README of my open source Claude Code skill and stars and clones changed..." (web, extended): no plugin author's before/after README numbers; found the enso lab case and a 2017 TOAST UI anecdote (not saved).
- "submitted my plugin to the official Anthropic Claude plugin marketplace, what happened to installs after approval" (web): no first-hand install numbers before and after approval; found the Ry Walker research (saved).
- "dashboard-design skill Claude Code 400 stars 1000 stars v2.1.0 release" (web): no page matched the levelup post; several same-named skills came up.
- "Claude Code Buddy part III comparison table in the README..." (web): the part III post was not found.
- "awesome-claude-code pull request merged my plugin got stars..." (web): list READMEs and trackers only.
- "reddit post by solo developer: I open sourced my Claude Code plugin..." (Exa): surfaced the ctxpack, Steven Jieli Wu and Eban Schachter posts; no Reddit page came up.

## Blocked
- https://levelup.gitconnected.com/my-claude-code-skill-went-from-400-stars-to-1-000-i-didnt-ship-anything-that-week-f54568d52129: 403 on save. The search summary (not a saved page, not quoted) describes a dashboard-design skill going from 400 to 1,000 stars after a v2.1.0 release; it could not be checked.
- https://medium.com/free-code-camp/what-i-learned-from-an-old-github-project-that-won-3-000-stars-in-a-week-628349a5ee14: 403 on save; also older than 2026.
- https://dev.to/buywhere/product-hunt-launch-day-retrospective-what-happened-what-we-learned-whats-next-for-buywhere-mcp-183p, https://dev.to/buywhere/we-launched-on-product-hunt-here-is-what-happened-3hnb and https://dev.to/buywhere/what-we-learned-from-launching-an-mcp-commerce-server-on-product-hunt-3nl3: 404 on save. A search for the same text found the same addresses and a copy on another domain, which I did not fetch. The search summary (not quoted) describes a rescheduled Product Hunt launch with conflicting later posts; not used as a find.
- Hacker News item pages (news.ycombinator.com): not reachable through search in this run.
- Reddit threads (r/ClaudeAI, r/ollama and others): not reachable through search in this run; Reddit numbers above are as the authors report them.

Ended because: stopped with this still untried: the Hacker News item pages and Reddit threads themselves (search returned only aggregators for both), and a second search for the Claude Code Buddy part III post on the README table.
