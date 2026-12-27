# Which registries, directories and awesome lists take a Claude Code plugin or agent skill in December 2026, and how does each one take it?
Free ways in: a public GitHub repo with a SKILL.md or .claude-plugin/plugin.json, which skills.sh indexes from installs (no form) and ClaudePluginHub crawls (it also takes a submitted URL); plus free forms (mcp.directory, SkillMD) and pull requests or issues on the awesome lists, which have star or age thresholds. Costs money or is closed to a free account: Anthropic's directory (needs a paid Claude plan), ClaudeMarketplaces listings (paid). The claude-community marketplace is deprecated, so it is not a route. In three test web searches, skills.sh and marketplace pages showed up more often than any awesome list.

## Finds
- [found] Anthropic's own plugin directory takes submissions only from paid Claude accounts, and Anthropic says it checks each one before listing.
  > Anyone on a paid Claude plan can submit, there's no partner program to apply to first, and Anthropic checks each submission before it's listed.
  sources/claude.com/docs-directory-publish-md-5d1d4a15.txt · Anthropic developer docs, undated, fetched 2026-12-27 · Cost: a free account cannot list here at all, so this route is not free.

- [found] Anthropic's directory is entered through a developer portal, one plugin folder per submission, from a GitHub repo that may stay private until validation and submission.
  > The repository can stay private while you validate and submit, and must be public before the listing goes live.
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic developer docs (submit page), undated, fetched 2026-12-27 · Route: the developer portal at claude.ai/directory/manage, not a pull request; the repo must be public before it goes live.

- [found] The directory submission page says each plugin folder is its own submission, so a repo with several plugins needs one submission for each.
  > Each plugin folder is its own submission in the developer portal at [claude.ai/directory/manage](https://claude.ai/directory/manage), so a repository that holds several plugins needs one submission for each.
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic developer docs, undated, fetched 2026-12-27 · Matters for a plugin repo that holds more than one plugin folder.

- [found] Anthropic's directory refuses plugins with certain components (such as a hook or a local MCP server) unless the publishing organization is Verified.
  > If your organization isn’t Verified, the directory refuses a plugin that includes certain components, such as a hook or a local MCP server.
  sources/code.claude.com/docs-en-plugins-publish-ea9443a7.txt · Claude Code docs (publish guide), undated, fetched 2026-12-27 · A plugin with hooks cannot go into that directory without Verified status; check the plugin's components before choosing this route.

- [found] Anthropic's official marketplace repo says not to open pull requests there, because they are not monitored.
  > Do not open a pull request here: pull requests are not monitored
  sources/raw.githubusercontent.com/anthropics-claude-plugins-official-main-README-md-0385bb7e.txt · README of Anthropic's official marketplace repo, undated, fetched 2026-12-27 · Same README, in the line before, says to submit at claude.ai/directory/manage, so the pull-request route is not the one to use.

- [found] Anthropic's Claude Code docs say the official marketplace does not take directory-portal submissions.
  > Anthropic’s official marketplace, claude-plugins-official, doesn’t take submissions through the directory portal.
  sources/code.claude.com/docs-en-plugins-publish-ea9443a7.txt · Claude Code docs (publish guide), undated, fetched 2026-12-27 · Confirms the official marketplace is a separate, closed list; the portal is the directory route.

- [found] The claude-community marketplace repo is deprecated; its README says it will be archived and then deleted.
  > This repository is deprecated.
  > It will be archived and then deleted.
  sources/raw.githubusercontent.com/anthropics-claude-plugins-community-main-README-md-028853f6.txt · README of Anthropic's claude-plugins-community repo, undated, fetched 2026-12-27 · Settles the "deprecated" question left open by the brief: the repo's own README says so.

- [found] The same deprecated community repo closes pull requests opened against it automatically.
  > Pull requests opened directly against this repo are closed automatically
  sources/raw.githubusercontent.com/anthropics-claude-plugins-community-main-README-md-028853f6.txt · README of the community repo, undated, fetched 2026-12-27 · A PR to this list would be closed without review.

- [found] skills.sh (run by Vercel) says it indexes every public skill that ships through the open skills CLI and ranks them by anonymous install telemetry.
  > We index every public skill that ships through the open skills CLI and rank them by anonymous install telemetry.
  sources/skills.sh/about-c9efaa32.txt · skills.sh About page, undated, fetched 2026-12-27 · Free and crawled; no submission form appears on this page or in the FAQ.

- [found] The skills.sh FAQ says a skill gets onto the leaderboard once users run the install command for its owner/repo.
  > Skills appear on the leaderboard automatically through anonymous telemetry when users run npx skills add <owner/repo>.
  sources/skills.sh/docs-faq-0578cba6.txt · skills.sh FAQ, undated, fetched 2026-12-27 · So a skill is listed through installs, not a form; the first real install is what triggers listing.

- [found] skills.sh excludes skills that fail every partner security audit.
  > Skills that fail every partner audit are excluded from the directory entirely.
  sources/skills.sh/about-c9efaa32.txt · skills.sh About page, undated, fetched 2026-12-27 · A repo that fails the audits is not listed; audit results show on each skill page.

- [found] The skills CLI looks for skills in the repo root (if it has a SKILL.md) and in skills/ folders, walking up to three levels deep.
  > `skills` walks each container directory below up to 3 levels deep
  sources/raw.githubusercontent.com/vercel-labs-skills-main-docs-creating-skills-md-48eccc9e.txt · vercel-labs/skills docs (creating skills), undated, fetched 2026-12-27 · This layout decides whether the CLI finds the skill at all; the same file lists "Root directory (if it contains `SKILL.md`)" among the places it searches.

- [found] The skills CLI reports install telemetry only for GitHub repos that GitHub confirms are public.
  > `skills` sends repository and skill identifiers only for GitHub repositories that GitHub confirms are public.
  sources/raw.githubusercontent.com/vercel-labs-skills-main-docs-troubleshooting-md-cfd90538.txt · vercel-labs/skills docs (troubleshooting), undated, fetched 2026-12-27 · A private repo does not count toward skills.sh installs; a public one is needed.

- [found] Stacktree, a third-party blog, says skills.sh has no submission form and discovers skills from public GitHub repos.
  > No. There is no submission form; the index discovers skills from public GitHub repos.
  sources/stacktr.ee/blog-skills-sh-indexing-explained-5730bbe3.txt · Stacktree blog, third party, date not shown in the saved text · Secondary; it agrees with the skills.sh About page, which says it indexes skills that ship through the CLI.

- [found] ClaudePluginHub (third-party directory) lists plugins that have a .claude-plugin/plugin.json in a public GitHub repo, and says a submitted URL is the fastest route to indexing.
  > Create a GitHub repository with a ".claude-plugin/plugin.json" manifest and submit the URL for the fastest route to indexing.
  > Auto-discovery also scans GitHub regularly, but new repositories may take days to appear in GitHub's search index.
  sources/claudepluginhub.com/home-d4cba57e.txt · ClaudePluginHub home page, undated, fetched 2026-12-27 · Third-party directory; the page says the submitted URL is the faster route and the crawl can take days.

- [found] ClaudeMarketplaces (third-party directory) says crawlers discover listings and refresh install counts and GitHub stars on a schedule.
  > Crawlers discover listings and refresh install counts and GitHub stars on a schedule
  > Yes, the directory is completely free and open.
  sources/claudemarketplaces.com/home-833065ab.txt · ClaudeMarketplaces home page, undated, fetched 2026-12-27 · Crawl-based and free to browse; its paid submit page is the next find.

- [found] ClaudeMarketplaces' submit page charges for a listing, after which a person reviews it by hand; the page shows a $9 normal option.
  > Pick a package and pay, then submit your listing.
  > $9
  sources/claudemarketplaces.com/submit-95d828b2.txt · ClaudeMarketplaces submit page, undated, fetched 2026-12-27 · Paid. The home page says crawlers find listings, so a paid listing may not be required for inclusion; the submit page does not say so, and that is unresolved.

- [found] mcp.directory (MCP and agent-skill directory) takes a link to a skill file through a form, then fetches and parses it.
  > Link to your skill file — GitHub, Gist, or any public URL
  > We'll fetch and parse your skill file
  sources/mcp.directory/submit-skill-5c408552.txt · mcp.directory submit page, undated, fetched 2026-12-27 · Form route ("Submit for Review"); the page states no fee, so it is free as far as the page shows.

- [found] SkillMD says searching, saving, installing and publishing skills all cost nothing, and that every public skill passes an automated safety review before it is listed.
  > No. SkillMD is 100% free: searching, saving, installing, and publishing skills all cost nothing, and skills remain under their authors' original licenses.
  > Every public skill passes an automated safety review before it is listed.
  sources/skillmd.com/home-b9ff2a0f.txt · SkillMD home page and FAQ, undated, fetched 2026-12-27 · Free to publish; the review it describes is automated.

- [found] Tessl (docs) imports a skill from a GitHub repo, generates plugin.json, and publishes it publicly or privately.
  > Once imported, you will publish the plugin to make it available, publicly or privately, to your teams.
  sources/docs.tessl.io/stribute-promote-or-claim-a-skill-you-have-created-e5ed7e0e.txt · Tessl docs (promote or claim a skill), undated, fetched 2026-12-27 · The page lists the Tessl CLI and a Tessl login as prerequisites, so this is not a web form; cost is not stated on this page.

- [found] ClawHub (OpenClaw's skill registry) takes skills by CLI publish, and its docs say receiving a release is not the same as passing review.
  > A submission receipt means ClawHub received the release, not that it has passed review or is publicly available.
  sources/docs.openclaw.ai/clawhub-publishing-a9cf1ae5.txt · ClawHub publishing docs, undated, fetched 2026-12-27 · Route is the CLI (`clawhub skill publish ./my-skill`); price is not stated in the text I read.

- [checked] The hesreallyhim/awesome-claude-code list takes recommendations only through its web issue form, made by a person, not pull requests; a resource must be at least 14 days old (since its first commit) with active development, or have at least 100 stars, and meeting that does not get it listed (the list is selective and promises no review).
  > Be at least 14 days old (14 days since first commit on default branch) AND show signs of active development
  > Have at least 100 stars.
  sources/raw.githubusercontent.com/reallyhim-awesome-claude-code-main-CONTRIBUTING-md-d884ac0b.txt · awesome-claude-code CONTRIBUTING file, undated, fetched 2026-12-27 · Free, but gated by age or stars; the same file says resources that fail these criteria are closed automatically.

- [found] The same list says not to open a PR and that the gh CLI cannot submit a recommendation.
  > Do not open a PR. Just fill out the form.
  > It is **not** possible to submit a resource recommendation using the `gh` CLI.
  sources/raw.githubusercontent.com/reallyhim-awesome-claude-code-main-CONTRIBUTING-md-d884ac0b.txt · awesome-claude-code CONTRIBUTING file, undated, fetched 2026-12-27 · Route is only the issue form; a pull request is not accepted.

- [found] The same list requires that recommendations be made by people, even if the resource itself was written by a coding agent.
  > Although resources themselves may be partially or entirely written by a coding agent, resource recommendations must be created by human beings.
  sources/raw.githubusercontent.com/reallyhim-awesome-claude-code-main-CONTRIBUTING-md-d884ac0b.txt · awesome-claude-code CONTRIBUTING file, undated, fetched 2026-12-27 · The owner must file the form personally; an AI filing it does not count.

- [found] travisvn/awesome-claude-skills closes a skill pull request automatically unless the skill has a basic 10 stars.
  > if your skill hasn't acquired a basic 10 stars, it will be closed automatically.
  sources/raw.githubusercontent.com/ravisvn-awesome-claude-skills-main-CONTRIBUTING-md-da0d3420.txt · travisvn/awesome-claude-skills CONTRIBUTING file, undated, fetched 2026-12-27 · Pull request route; the star floor applies to a brand-new plugin.

- [found] The same list requires that a pull request not be explicitly generated or submitted with AI assistance, and closes PRs without comment otherwise.
  > the PR not be explicitly generated / submitted with AI-assistance.
  > PRs will be closed without comment if the submitter has failed to acknowledge this or adhere by its basic tenets in order to weed out the low-effort submissions.
  sources/raw.githubusercontent.com/ravisvn-awesome-claude-skills-main-CONTRIBUTING-md-da0d3420.txt · travisvn/awesome-claude-skills CONTRIBUTING file, undated, fetched 2026-12-27 · Direct conflict for a plugin written with AI help; this list is closed to that route.

- [found] ComposioHQ/awesome-claude-plugins takes plugins by pull request, adding a plugin folder and a README entry.
  > Add your plugin folder with the standard structure
  > Update this README with your plugin details
  sources/raw.githubusercontent.com/ComposioHQ-awesome-claude-plugins-master-README-md-1ebe7609.txt · ComposioHQ/awesome-claude-plugins README (master branch), undated, fetched 2026-12-27 · Free, by pull request; the same README lists "Has been tested" among its requirements.

- [found] sickn33/agentic-awesome-skills takes skills by pull request, with a preflight check and a maintainer review of safety and correctness.
  > The normal fork intake accepts regular non-executable `SKILL.md` files
  > Maintainers review complete skill trees, safety, correctness, provenance and limitations.
  sources/raw.githubusercontent.com/ickn33-agentic-awesome-skills-main-CONTRIBUTING-md-c9cb44b1.txt · sickn33/agentic-awesome-skills CONTRIBUTING file, undated, fetched 2026-12-27 · Free, by pull request; the same file says the intake accepts "regular non-executable `SKILL.md` files" and that maintainers review the tree.

## Met on the way
- ClawHub, Smithery, LobeHub, mcpmarket, skillhub.club, aiagentsdirectory.com (a $49 dofollow link), claudeskills.info, skillsdirectory.com, tonsofskills.com and agentskills.so: named in one undated third-party table as submit forms, crawls or paid placements; traffic figures in that table are unverified, so I did not use them. Worth checking one by one, starting with ClawHub and claudeskills.info, which the table calls free.
- Smithery and mcp.directory are MCP-server directories first (mcp.directory calls itself a directory of "MCP servers and agent skills"); they only matter if the plugin wraps an MCP server.
- The skills CLI docs use DISABLE_TELEMETRY and DO_NOT_TRACK; the Stacktree blog names SKILLS_NO_TELEMETRY. The two disagree; the vercel-labs docs are the primary source.
- Star floors in the lists (10 stars for travisvn, 100 stars or 14 days for awesome-claude-code) are a chicken-and-egg problem for a new repo; this touches the first-stars area.
- The AI-assistance ban (travisvn) and the human-only rule (awesome-claude-code) bear on how the plugin itself gets submitted, and on what-backfires.
- Anthropic's Software Directory Terms and Policy are linked from the submit page; I did not open them.
- awesome.ecosyste.ms indexes awesome lists and appeared in search results; I did not check how it adds repos.
- LobeHub (lobehub.com/skills) and smithery.ai/skills pages showed up in the search results for "find a Claude Code plugin/skill", as individual skill pages, not as directories.

## Searched
- "Claude Code plugin marketplace directory submit plugin" (web search): Anthropic docs, the official README, and a note that the community marketplace is "deprecated" (from a glossary page, not used as a source).
- "skills.sh agent skills directory how to get listed" (web search): no skills.sh FAQ in the results; led to the skills.sh pages, which I then saved directly.
- "awesome claude code plugins list github contributing" (web search): ComposioHQ, hesreallyhim, rdmgator12, jeremylongshore lists; their contributing text was unread, so I fetched the CONTRIBUTING files directly.
- "Claude Code plugin directory marketplace website indexes GitHub plugins automatically" (web search): the official route is a form; third-party aggregators are the only automatic indexers, with no detail on how they do it.
- "agent skills directory site submit your SKILL.md repository listing" (web search): a dev.to roundup of about 20 directories; the roundup's own figures are unverified, so I fetched a few of its named sites directly.
- "clawhub skill registry publish skill how to submit" (web search): ClawHub publishing docs, CLI publish is the route.
- "tessl registry publish agent skill submit github repository" (web search): Tessl docs, CLI and GitHub Action, no web form.
- "Claude Code skills directory website free submit your skill GitHub repo list 2026" (web search): claude-plugins.dev appeared as crawl-fed (its page returned 402, not opened).
- "skillsmp.com how to submit skill directory GitHub crawler" (web search): no official submission process found; secondary sources say it is crawl-fed.
- "travisvn awesome-claude-skills contributing" (web search): README and CONTRIBUTING fetched directly.
- "awesome agent skills github list contributing guidelines submit skill pull request" (web search): skillcreatorai, sickn33, heilcheng, philipbankier lists; I fetched sickn33 and heilcheng; skillcreatorai's CONTRIBUTING returned 404.
- AI-search proxy, three queries: "find a Claude Code plugin for code review", "how to find and install an agent skill for Claude Code", "best Claude Code skills to install for developers" (web search, not the AI assistant's own retrieval, one US-only engine). Registry pages that surfaced: claude.com/marketplace/plugins and claude.com/plugins (Anthropic directory), skills.sh individual skill pages (several "find-skills" and "code-review" pages), lobehub.com/skills, smithery.ai/skills, claudemarketplaces.com skill pages, awesome.ecosyste.ms. Everything else was blogs and GitHub repos.
- Local count (my own, from the saved community marketplace.json): the file lists 2,272 plugin entries; the README says the repo is deprecated, so the file may be stale.

## Blocked
- https://github.com/anthropics/claude-plugins-community: 403 (raw README saved instead, see Finds).
- https://github.com/anthropics/claude-plugins-official: 403 (raw README saved instead).
- https://github.com/hesreallyhim/awesome-claude-code: 403 (raw README and CONTRIBUTING saved instead).
- https://github.com/ComposioHQ/awesome-claude-plugins: 403 (raw README saved instead, from the master branch).
- https://github.com/jqueryscript/awesome-claude-code: 403 (not needed).
- https://skillsmp.com: 403 (one search on its submission process found no official process; secondary sources only).
- https://claude-plugins.dev: 402 (payment required; not opened, not retried).
- https://www.claudepluginhub.com/submit: 404.
- https://raw.githubusercontent.com/ComposioHQ/awesome-claude-plugins/main/README.md and .../main/CONTRIBUTING.md: 404 (master branch used for the README; no CONTRIBUTING.md found there).
- https://raw.githubusercontent.com/skillcreatorai/Awesome-Agent-Skills/main/CONTRIBUTING.md: 404 (not retried).
- https://vercel.com/blog/building-a-self-driving-skills-sh-leaderboard: 404.

Ended because: answered. Gaps: prices for ClawHub, Tessl and mcp.directory are not stated in the text I read; awesome.ecosyste.ms and the other awesome lists were not checked beyond the ones named above; the AI-search check is one search engine, not the assistant's own retrieval. All pages were saved 2026-12-27; most are undated.
