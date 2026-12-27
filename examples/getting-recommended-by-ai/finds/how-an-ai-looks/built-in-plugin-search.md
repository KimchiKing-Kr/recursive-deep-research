# How does a plugin become findable by Claude's and Codex's built-in plugin search, what must the owner do, what does the assistant see, and does popularity count? Plus: what brought readers to wdm0006/python-skills?
Partly answered. Claude's built-in search is `SearchPlugins`, which Anthropic describes only as a search of the user's claude.ai plugin catalog; no Anthropic page saved here says what fields it reads or how it ranks. The claude.ai directory takes a plugin only through the developer portal (paid plan, GitHub repo that must be public before listing, automated validation and security scan, a review with no fixed time, then Publish); a plugin in the author's own marketplace reaches Claude Code users who add that marketplace, outside that directory. Codex has a user-run plugin browser with search and no documented assistant-side search. Popularity is documented only as a sort on the public Claude plugins page and as "usage-based" ranking for connectors, not plugins. For python-skills, the author's own 13 Aug 2026 numbers give 77 stars and attribute most referrals to Google across the whole account; the launch post is not named as a source.

## Finds
- [checked] Anthropic's tools reference describes `SearchPlugins` as a search of the user's claude.ai plugin catalog, available where `ListPlugins` is (a cloud session or the desktop app, not third-party providers), and says nothing about its fields or ranking.
  > Searches your claude.ai plugin catalog.
  sources/code.claude.com/docs-en-tools-reference-md-de1c3dd3.txt · Anthropic, Claude Code tools reference, undated, saved 2026-12-27 · The only saved description of what the tool searches; the owner's route into that catalog is the finds below.

- [checked] The same reference describes `ListPlugins` as listing the plugins enabled for the user's claude.ai account.
  > plugins enabled for your claude.ai account
  sources/code.claude.com/docs-en-tools-reference-md-de1c3dd3.txt · Anthropic, undated, saved 2026-12-27 · The catalog is per account; the reference does not explain how a plugin gets onto an account beyond the add step below.

- [checked] Anthropic's Claude Code on the web doc says Claude can suggest plugins without the user asking.
  > Claude can make these suggestions without you asking.
  sources/code.claude.com/docs-en-claude-code-on-the-web-md-a66503cf.txt · Anthropic, Claude Code on the web docs, undated, saved 2026-12-27 · The only saved statement that the assistant offers plugins unprompted; it does not say which plugins it picks.

- [checked] The same doc says a user adds a suggested plugin by selecting Add, which turns it on for the claude.ai account.
  > Select **Add** on a plugin to turn it on for your claude.ai account, where it stays on after the session ends.
  sources/code.claude.com/docs-en-claude-code-on-the-web-md-a66503cf.txt · Anthropic, undated, saved 2026-12-27 · The user's own decision is the last step, so a suggestion is not an install.

- [checked] Users can stop suggestions by denying the two tools in permission rules.
  > deny the `SearchPlugins` and `SuggestPluginInstall` tools with
  sources/code.claude.com/docs-en-claude-code-on-the-web-md-a66503cf.txt · Anthropic, undated, saved 2026-12-27 · Shows that a user can opt out of both search and suggestion, which bounds how much the owner's plugin can rely on either.

- [checked] Anthropic's submit page says a plugin is listed by submitting a GitHub repository through the developer portal.
  > you submit it from a GitHub repository through the developer portal at
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic, Claude plugin submit page, undated, saved 2026-12-27 · The owner's required first step; the portal is at claude.ai/directory/manage.

- [checked] Anthropic's publish page says who can submit: anyone on a paid plan, with the plan list named.
  > Pro, Max, Ultra, Team, or Enterprise. Free accounts can't submit
  sources/claude.com/docs-directory-publish-md-5d1d4a15.txt · Anthropic, directory publish page, undated, saved 2026-12-27 · The plan requirement the owner has to meet; no partner programme is needed.

- [checked] The same page says that on Team and Enterprise an Owner can submit, and on Enterprise an Owner can also grant other members the permission.
  > On Team and Enterprise, an Owner can submit.
  sources/claude.com/docs-directory-publish-md-5d1d4a15.txt · Anthropic, undated, saved 2026-12-27 · Matters only if the plugin is submitted from an organisation account.

- [checked] The submit page says the repository can stay private during validation and submission but must be public before the listing goes live.
  > The repository can stay private while you validate and submit, and must be public before the listing goes live.
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic, undated, saved 2026-12-27 · Sets the order of steps for a repo that is still private, as this one is.

- [checked] The submit page says to run the local validator before the portal, and that the portal's Validate step runs more checks.
  > run `claude plugin validate ./<plugin-folder>` first to catch formatting and structure problems.
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic, undated, saved 2026-12-27 · The owner's step 1 before submission.
- [checked] The same page says the portal's Validate step runs more checks than the local command.
  > The portal's **Validate** step runs more checks than the command does.
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic, undated, saved 2026-12-27 · The owner has to run Validate in the portal, not only locally.

- [checked] The submit page says each scan revalidates the plugin and runs a security scan.
  > Each scan validates the plugin against the directory's rules again and runs a security scan.
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic, undated, saved 2026-12-27 · Explains that a version is checked on every scan, not once.

- [checked] The checklist says a README of at least 40 words is required, and that a missing or short README blocks submission.
  > Put a README of at least 40 words in the plugin folder, preferably named `README.md`. Words inside code blocks don't count.
  sources/claude.com/docs-plugins-pre-submission-checklist-md-000c567f.txt · Anthropic, plugin pre-submission checklist, undated, saved 2026-12-27 · The README rule the owner must fulfil; the checklist's result column says "Blocks".

- [checked] The checklist says the directory shows the README as the listing's description and needs a licence before listing.
  > The directory shows your README as the listing's description and requires a license before it lists the plugin.
  sources/claude.com/docs-plugins-pre-submission-checklist-md-000c567f.txt · Anthropic, undated, saved 2026-12-27 · Makes the README the text a person sees in the directory; the page does not say that any search reads it.

- [checked] The checklist says a licence is required either as a LICENSE file or as a `license` field in `plugin.json`.
  > Add a `LICENSE` file to the plugin folder, or set `license` in `plugin.json`
  sources/claude.com/docs-plugins-pre-submission-checklist-md-000c567f.txt · Anthropic, undated, saved 2026-12-27 · The licence rule; the result column says "Blocks".

- [checked] The submit page says the listing details come from `plugin.json` and the README.
  > shows how the plugin appears in the directory, read from `plugin.json` and the README
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic, undated, saved 2026-12-27 · The two fields the owner writes that the directory shows to people.

- [checked] The checklist holds for a reviewer any name made only of generic words.
  > Held for a reviewer for a name made only of generic words, such as `test-plugin`.
  sources/claude.com/docs-plugins-pre-submission-checklist-md-000c567f.txt · Anthropic, undated, saved 2026-12-27 · A generic name costs time at review even when it passes validation.

- [checked] Anthropic's Claude Code publish page says to treat the plugin name as permanent, because users install, enable and configure it by that name; after a rename existing users lose it unless a marketplace `renames` entry moves them.
  > Treat it as permanent, because users install, enable, and configure your plugin by name@marketplace.
  sources/code.claude.com/docs-en-plugins-publish-ea9443a7.txt · Anthropic, Claude Code publish docs, undated, saved 2026-12-27 · Choose the name once, before the listing is public.

- [checked] The Claude Code publish page says the directory refuses a non-Verified organisation's plugin that includes certain components, such as a hook or a local MCP server.
  > If your organization isn't Verified, the directory refuses a plugin that includes certain components, such as a hook or a local MCP server.
  sources/code.claude.com/docs-en-plugins-publish-ea9443a7.txt · Anthropic, undated, saved 2026-12-27 · A plugin that depends on hooks cannot be listed as-is without Verified status.

- [checked] The same page says a plugin can be published through the author's own marketplace with no submission form.
  > Once the file is in the repository, the plugin is published, with no submission form.
  sources/code.claude.com/docs-en-plugins-publish-ea9443a7.txt · Anthropic, undated, saved 2026-12-27 · The route that needs no review and no directory listing; claude.com's plugins overview (sources/claude.com/docs-plugins-overview-md-e6ea164f.txt) says a user can also add such a marketplace on claude.ai; no saved page says whether `SearchPlugins` then covers it.

- [checked] Anthropic's directory page says Verified status is requested with a paid plan and a proven domain, and a person decides.
  > A request needs a paid plan and a proven domain, and a person at Anthropic decides it.
  sources/claude.com/docs-directory-publish-md-5d1d4a15.txt · Anthropic, undated, saved 2026-12-27 · Organisation status that the pages tie to hooks and package installs; separate from any listing label.

- [found] The Anthropic status page says review time is not fixed.
  > Review time isn't fixed.
  sources/claude.com/docs-directory-submission-status-md-9311d358.txt · Anthropic, directory submission status page, undated, saved 2026-12-27 · No duration is given for the review; the owner can only watch the portal status.

- [checked] The submit page says a version that is held for a reviewer waits until a reviewer clears it.
  > an Anthropic reviewer reads the version, and it can go live only after the reviewer clears it.
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic, undated, saved 2026-12-27 · The step that can add waiting time, triggered by findings in the checklist.

- [checked] The submit page says a version that passes all checks still needs to be published.
  > A version that passes every check isn't live until it's published.
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic, undated, saved 2026-12-27 · The last step before the plugin can be found by anyone.

- [checked] The submit page caps submissions for an organisation at ten per 24 hours.
  > An organization can create up to 10 submissions in any 24-hour period
  sources/claude.com/docs-plugins-submit-md-b117b2bb.txt · Anthropic, undated, saved 2026-12-27 · Saved drafts and withdrawn submissions count; the page's route after a rejection is Resubmit on the same submission.

- [found] Anthropic's policy says developers must give at least three working examples of prompts or use cases.
  > Developers must provide at least three working examples of prompts or use cases that demonstrate core functionality.
  sources/support.claude.com/icles-13145358-anthropic-software-directory-policy-40b6158a.txt · Anthropic, Software Directory Policy, undated, saved 2026-12-27 · The policy's wording applies to "Software" in general; the saved page does not say whether it names plugins separately.

- [found] The same policy says tool descriptions must match what the software actually does.
  > Instructional Software tool or capability descriptions must precisely match actual functionality, ensuring the Instructional Software is called at correct and appropriate times.
  sources/support.claude.com/icles-13145358-anthropic-software-directory-policy-40b6158a.txt · Anthropic, Software Directory Policy, undated, saved 2026-12-27 · The rule that governs what the assistant reads: the descriptions the owner writes must be accurate.

- [checked] The checklist asks the owner to compare the plugin's output with and without the plugin before submitting.
  > Run the plugin's skills on real prompts and compare the output with what Claude produces without the plugin.
  sources/claude.com/docs-plugins-pre-submission-checklist-md-000c567f.txt · Anthropic, undated, saved 2026-12-27 · Anthropic's own advice before submitting; the page says validation and the scan do not check this.

- [found] Anthropic's plugin build page says the manifest's `description` is what people read before installing.
  > what people read about the plugin before they install it
  sources/claude.com/docs-plugins-build-md-2da6ec50.txt · Anthropic, plugin structure page, undated, saved 2026-12-27 · The page names the audience as people, not the model; the saved text does not say whether the model reads it.

- [found] The same build page says Claude decides when to load a skill from its `description`.
  > Claude decides when to load the skill from its `description`, so write the description as the situations a user would be in.
  sources/claude.com/docs-plugins-build-md-2da6ec50.txt · Anthropic, undated, saved 2026-12-27 · For skills, the description is the text the assistant decides on; this is the strongest saved statement of what the assistant reads.

- [checked] Anthropic's changelog says a live plugin's analytics include which searches lead to its listing.
  > Once a plugin is live, usage analytics show installs by product surface and version, how often the listing is viewed, and which searches lead to it.
  sources/claude.com/changelog-claude-directory-submission-portal-8bf426e2.txt · Anthropic, directory portal changelog, 25 Sep 2026, saved 2026-12-27 · The owner can see search-driven views after publication; it is the one saved source that connects search to a listing.

- [found] The public Claude plugins page offers five sort orders, including Most popular and Trending.
  > SortRecommendedMost popularTrendingNewestA–Z
  sources/claude.com/plugins-1316fb0e.txt · Anthropic, Claude plugins browse page, undated, saved 2026-12-27 · The only saved place where popularity is a documented sort; it is a human browse control, not a statement about the assistant's search.

- [found] Anthropic's connector directory page says ranking there is usage-based.
  > Ranking is usage-based, similar to other app stores
  sources/claude.com/docs-connectors-directory-md-22fb9445.txt · Anthropic, connectors directory page, undated, saved 2026-12-27 · Says so for connectors, not plugins; the closest documented analogue to popularity ranking.

- [found] Anthropic's connector-vs-custom page says every directory connector is eligible for in-chat suggestions with no separate opt-in.
  > Every directory entry is automatically eligible, and there is no separate opt-in.
  sources/claude.com/docs-connectors-building-directory-vs-custom-md-aa5086d6.txt · Anthropic, undated, saved 2026-12-27 · Written for connectors; the saved plugin pages say nothing like it, so it may not carry over.

- [found] Claude Code can suggest a plugin from an organisation's marketplace when a session matches signals that the marketplace author sets.
  > Claude Code can suggest installing a plugin from your organization's marketplace when a user's session matches signals you define for that plugin.
  sources/code.claude.com/docs-en-plugin-relevance-md-269f3713.txt · Anthropic, Claude Code plugin relevance docs, undated, saved 2026-12-27 · A second suggestion route, org-only and signal-based (working directory, commands, files read), separate from claude.ai search.

- [found] The relevance page says signal matching runs on the user's machine and sends nothing to Anthropic or the marketplace operator.
  > Signal matching happens locally on the user's machine and adds no network traffic.
  sources/code.claude.com/docs-en-plugin-relevance-md-269f3713.txt · Anthropic, undated, saved 2026-12-27 · Explains why suggestions leave no record the owner can read.

- [found] Anthropic's loading doc says a plugin turned on for a claude.ai account also loads in Claude Code.
  > A plugin you turn on for your claude.ai account also loads in Claude Code, alongside the plugins you install from marketplaces.
  sources/code.claude.com/docs-en-plugins-loading-md-e3ba4efc.txt · Anthropic, Claude Code plugin loading docs, undated, saved 2026-12-27 · Connects the claude.ai catalog to the Claude Code side.

- [found] Anthropic's Discover-tab doc says the tab lists the plugins from the user's added marketplaces.
  > which lists the plugins from your marketplaces
  sources/code.claude.com/docs-en-discover-plugins-md-5276dc26.txt · Anthropic, Claude Code discover docs, undated, saved 2026-12-27 · A plugin in a repo marketplace shows up only for users who have added that marketplace.

- [found] The Codex plugins page says the user searches for a plugin in the browser that `/plugins` opens in the CLI.
  > Search or browse for a plugin, then open its details.
  sources/developers.openai.com/codex-plugins-bbb548c3.txt · OpenAI, Codex plugins page, undated, saved 2026-12-27 · Search is a user action here; no assistant-side search is described.

- [found] The Codex plugins page says that, in an existing Codex Cloud chat, the user can ask Codex which plugin tools are available there.
  > Ask Codex in the current chat, “Which plugin tools are available here?”
  sources/developers.openai.com/codex-plugins-bbb548c3.txt · OpenAI, undated, saved 2026-12-27 · The only assistant-facing plugin step in the saved Codex pages; it lists installed tools, not new ones.

- [found] OpenAI's build page says a repo marketplace file at `.agents/plugins/marketplace.json` makes plugins discoverable.
  > The repo marketplace at `.agents/plugins/marketplace.json` makes plugins
  sources/developers.openai.com/plugins-build-plugins-md-a5ce2388.txt · OpenAI, Build plugins page, undated, saved 2026-12-27 · The sentence ends "discoverable." on the next line; the route is repo-local, not public.

- [found] OpenAI's build page says a plugin is listed in the universal directory shared by ChatGPT and Codex after publication.
  > After publication, the plugin is listed in the universal directory
  sources/developers.openai.com/plugins-build-plugins-md-a5ce2388.txt · OpenAI, Build plugins page, undated, saved 2026-12-27 · The public Codex route; it goes through the submission portal and review.

- [found] OpenAI's submission page says organisation owners can submit, and other members need the Apps Management Write permission.
  > Organization owners can submit; other members need **Apps Management Write**
  sources/developers.openai.com/plugins-deploy-submission-md-9e65f617.txt · OpenAI, plugin submission page, undated, saved 2026-12-27 · The owner-side access rule for the Codex/ChatGPT portal.

- [found] OpenAI's submission page says a publisher name needs individual or business verification in organisation settings.
  > to publish under your name or a company name.
  sources/developers.openai.com/plugins-deploy-submission-md-9e65f617.txt · OpenAI, undated, saved 2026-12-27 · Verification is the owner's step before the name appears on the listing.

- [found] OpenAI's submission page says the owner must complete the policy attestations and then submit the draft for review.
  > complete the required policy attestations
  sources/developers.openai.com/plugins-deploy-submission-md-9e65f617.txt · OpenAI, undated, saved 2026-12-27 · Part of the portal flow; the saved page gives no review duration.

- [found] OpenAI's submission page says review feedback comes by email.
  > Feedback from the review team is sent by email.
  sources/developers.openai.com/plugins-deploy-submission-md-9e65f617.txt · OpenAI, undated, saved 2026-12-27 · The only feedback channel named for the review.

- [found] OpenAI's submission page says the manifest's `keywords` are discovery terms, up to 25 for public submissions.
  > Array of discovery terms. Include at most 25 keywords when submitting a plugin or an update for public distribution.
  sources/developers.openai.com/plugins-deploy-submission-md-9e65f617.txt · OpenAI, undated, saved 2026-12-27 · The only field the saved OpenAI pages call a discovery term; the page does not say that any search reads it.

- [found] OpenAI's submission page says the `version` field is required for public submission.
  > Use a semantic version such as `1.0.0` for submissions and updates.
  sources/developers.openai.com/plugins-deploy-submission-md-9e65f617.txt · OpenAI, undated, saved 2026-12-27 · Required for public submission, so a plugin without a version cannot be listed.

- [found] OpenAI's submission page describes the long listing text as the place for tasks, intended users and limits.
  > Description of tasks, intended users, and limitations; required, at most 4000 characters.
  sources/developers.openai.com/plugins-deploy-submission-md-9e65f617.txt · OpenAI, undated, saved 2026-12-27 · The longer text a listing carries; the saved page does not say which field a search reads.

- [checked] OpenAI's guide for moving a Claude plugin to Codex says lifecycle hooks must be removed before public directory submission.
  > Remove lifecycle hooks before public directory submission.
  sources/developers.openai.com/plugins-guides-submit-claude-plugin-md-d9c01918.txt · OpenAI, Submit your Claude Code plugin to OpenAI guide, undated, saved 2026-12-27 · Stricter than Anthropic's, which refuses hooks from organisations that are not Verified; a plugin that depends on hooks is to be distributed for manual install in Codex desktop.

- [found] Will McGinnis launched python-skills on 17 February 2026 as a set of 12 Claude skills.
  > So I packaged the whole thing into python-skills, a set of 12 Claude skills that you can install and immediately have that expertise applied automatically when you’re working on Python libraries.
  sources/mcginniscommawill.com/posts-2026-02-17-python-skills-marketplace-5ce06a77.txt · Will McGinnis, blog, 17 Feb 2026 · The launch post; this is the post that the question asks about.

- [found] McGinnis's launch post says a marketplace is just a git repo with a known structure, and anyone can publish one.
  > It’s just a git repo with a known structure. Anyone can publish one.
  sources/mcginniscommawill.com/posts-2026-02-17-python-skills-marketplace-5ce06a77.txt · Will McGinnis, 17 Feb 2026 · His own account of how discovery works for this plugin: a repo, with no submission step.

- [found] McGinnis's launch post says python-skills is MIT licensed and invites forks.
  > The python-skills repo is MIT licensed if you want to fork it as a starting point for your own collection.
  sources/mcginniscommawill.com/posts-2026-02-17-python-skills-marketplace-5ce06a77.txt · Will McGinnis, 17 Feb 2026 · The licence of the case plugin, stated by its author.

- [found] The python-skills README states an MIT licence.
  > MIT License - see [LICENSE](LICENSE) for details.
  sources/raw.githubusercontent.com/wdm0006-python-skills-main-README-md-fb285e30.txt · wdm0006, README on the main branch, saved 2026-12-27 · The repo's own licence line; the README does not mention any plan requirement, so the plan claim some aggregators make is not in the repo's text.

- [found] McGinnis's 14 Dec 2026 follow-up says the repo grew to 42 skills, 28 bundles and 156 merged pull requests.
  > Ten months later the repo holds 42 skills, 28 installable bundles, and 156 merged pull requests
  sources/mcginniscommawill.com/posts-2026-12-14-python-skills-grew-up-7ac54291.txt · Will McGinnis, 14 Dec 2026 · The growth after launch, which he credits mainly to his own agent loop.

- [found] The follow-up says 125 of the 156 merged pull requests came from branches the author's agent loop opens.
  > 125 of the 156 merged PRs came from branches that loop opens.
  sources/mcginniscommawill.com/posts-2026-12-14-python-skills-grew-up-7ac54291.txt · Will McGinnis, 14 Dec 2026 · The growth was mostly the author's own automated work, not readers.

- [found] The follow-up says the first outside pull request came in October, from another person.
  > In October the repo got its first pull request from someone other than me, #106 from pavdmyt.
  sources/mcginniscommawill.com/posts-2026-12-14-python-skills-grew-up-7ac54291.txt · Will McGinnis, 14 Dec 2026 · The first reader contribution, about eight months after launch.

- [found] McGinnis's 13 Aug 2026 table gives python-skills 3,137 views (828 unique) and 942 clones (473 unique) over fourteen days.
  > python-skills | 3,137 (828) | 942 (473) |
  sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt · Will McGinnis, 13 Aug 2026 · The only per-repo traffic figure saved for python-skills; clones include bots, as he notes.

- [found] The same post lists python-skills at 77 stars lifetime and 77 in the last 12 months.
  > lifetime last 12 months category_encoders 2495 56 flink-python-examples 251 5 git-pandas 191 3 pygeohash 177 12 python-skills 77 77
  sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt · Will McGinnis, 13 Aug 2026 · Fits the brief's 0-to-77-in-a-year premise; the figure is from August, and no later count was saved.

- [found] Across the whole account, not split by repo, Google is the largest attributed source of views, at 78 percent of those attributed.
  > Google is 78 percent of them and 63 percent of all views for the fortnight.
  sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt · Will McGinnis, 13 Aug 2026 · The best evidence on referrals; it covers all 62 repos, of which python-skills holds 3,137 of 3,853 account views, so the split is mostly about this repo but is not stated per repo.

- [found] McGinnis writes that social media sent too little traffic to report.
  > Nothing arrived from social media in a quantity worth printing.
  sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt · Will McGinnis, 13 Aug 2026 · Rules out social posts as the main driver; the launch post is not named as a referrer.

- [found] McGinnis notes that 36 claude.ai views came from three unique visitors across his repositories.
  > Worth noting that 36 of those came from three unique visitors on claude.ai
  sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt · Will McGinnis, 13 Aug 2026 · Assistant referrals are tiny and account-wide, not attributed to python-skills or to any plugin search.

- [found] McGinnis concludes that the README is the landing page, because most discovery comes through Google.
  > since roughly two thirds of discovery arrives through Google, the README is the landing page
  sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt · Will McGinnis, 13 Aug 2026 · The author's own advice to an owner in this position, from his traffic.

- [found] McGinnis says clone counts include CI runs, mirrors, package builds and crawlers.
  > Clone counts include CI runs, mirrors, package builds, and crawlers, so plenty of that is machines rather than people.
  sources/mcginniscommawill.com/2026-08-13-stars-views-and-clones-across-63-repos-7cfd0e43.txt · Will McGinnis, 13 Aug 2026 · Warns that python-skills' 942 clones are not 942 people.

- [checked] A site that collects developers' reports puts the typical wait at Anthropic's plugin directory at 28 days, usually 14 to 43, from 13 reported plugins, and says that an approved version isn't live until someone publishes it.
  > Half get a decision within 28 days (usually 14–43 days).
  > Approved 11 · Rejected 1 · Waiting 1 · Withdrawn 0
  > A version that passes is "Approved", which isn’t live.
  sources/reviewtimes.fyi/claude-plugins-ccaff509.txt · reviewtimes.fyi, saved 2026-12-27 · self-reported and few, so weeks, not a number to plan by.

## Met on the way
- Connector suggestions (Suggested Connectors, the "Connector search" toggle): a documented in-chat suggestion route with usage-based ranking, but for connectors; whether plugins get the same treatment is not documented, so a reader may wrongly carry the connector rule over to plugins.
- Claude Code's "Recommend plugins" section (linked from the publish page, not fetched): a CLI-side discovery route for plugin authors who ship a CLI or SDK.
- Verified organisation status (publish page): the pages tie hooks and package installs to it, and it is requested through the portal; only the saved pages were read.
- Vercel's find-skills and skills.sh (already in finds/how-an-ai-looks/finding-tools.md): install-count and star rules that sit beside these two built-in searches; not compared here.
- Team and Enterprise plans (plugins overview, saved): an Owner chooses which Anthropic sources the organisation includes, so a public plugin may not reach members of an org whose Owner has dropped the directory.
- python-skills' sized star chart on Will McGinnis's home page (26 Dec 2026) does not list python-skills, so no later star count was found; the 77 figure is from August.
- Two other plugins called "python-skills" appeared as search-result titles only (claudepluginhub entries by paldom and fcakyon; not saved): a name-clash risk for a new plugin, relevant to the name rule above.

## Searched
- "Codex plugin search tool built-in discover plugins for the assistant" (web): only the user-run /plugins browser and directory search; no assistant-side plugin search found.
- "OpenAI Codex plugin directory search and recommendations in chat, plugin suggestion tool for Codex agent" (web): no built-in recommendation step found; the directory search is a browse feature.
- "Claude SearchPlugins SuggestPluginInstall tool cloud session plugin catalog how plugins are found" (web): no page names SearchPlugins beyond the tools reference; surfaced the plugin relevance page.
- "support.claude.com plugins claude.ai Claude suggests plugins in conversation Add button directory how Claude chooses plugin" (web): no help article on plugin suggestion in chat; the connected-apps article covers connectors only.
- grep of all saved sources for "SearchPlugins", "SuggestPluginInstall", "plugin suggestion": three pages mention them (tools reference, cloud-session doc, relevance doc); no page says what either tool reads or ranks by.
- "Claude plugin directory submission review how long Anthropic plugin listing" (web): review time not fixed per Anthropic's status page; third-party guides give no timeframe.
- "wdm0006 python-skills Claude Code plugin" (web): the repo and third-party listings; star or install figures there were not verified.
- "Will McGinnis python-skills launch post mcginniscommawill February 2026 Claude Code skills for Python" (web): no launch post found.
- "\"python-skills\" Will McGinnis February 2026 blog Claude Code plugin marketplace launch" (web, extended): found the 17 Feb 2026 launch post.
- Guessed URLs under mcginniscommawill.com (2026-02-17-python-skills/, journal/): 404; the real slug was the one the search returned.
- OpenAI submission page and build page (saved): no review duration and no ranking rule found; the popularity question is left open for Codex.
- Python-skills README (saved on main and master): licence line found; no plan requirement in the repo text, although third-party pages claim "Pro, Max, Team, or Enterprise".

## Blocked
- https://api.github.com/repos/wdm0006/python-skills: answered 403; the current star count could not be checked.
- https://code.claude.com/docs/en/plugins-publish.md: answered 404 (the saved page is at /docs/en/plugins/publish).
- https://mcginniscommawill.com/journal: answered 404.
- github.com repository pages for wdm0006/python-skills: not fetched; the brief says they answer 403 here.

Ended because: the last searches added nothing new (the Claude SearchPlugins ranking and fields, and the Codex assistant-side search, are not documented in any page reachable here).
