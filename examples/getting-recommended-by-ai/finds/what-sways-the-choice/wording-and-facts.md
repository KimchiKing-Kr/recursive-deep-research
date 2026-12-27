# What in a name, description or page changes which tool or skill an AI picks, and by how much, and what made it worse?
Partly answered. The largest measured moves came from list position (about 72 points with identical listings), from praise words with no facts (about 43 points, small current GPT-5.4 models), and, for skills, from whether the description reaches the model at all under the listing budget (+69.8 points for a long trigger list when the budget was raised, Sonnet 5.5) and from a "Use when" line that repeats the words users say (Haiku 5.5: 25 to 35 of 40 calls). Stated limits and specs helped the capable tool win, but a checkable spec did no better than a superlative, and praise pulled picks toward tools that lacked the needed capability. No measured study varies a README or repository page alone; the nearest are repo-context and config-file studies with 5-run cells. Current-model evidence is mostly from Haiku 5.5, Sonnet 4.6 and 5.5, and GPT-5.4 nano and mini; the older results are marked.

## Finds
- [checked] Stacking four kinds of praise on a tool's description raised how often GPT-5.4 nano and mini picked it over one other tool by about 43 points (Haochuan Wang, Advertising to Agents, v3, Oct 2026; preregistered Study 2, which the author calls provisional until phrase ratings are done; 35 and 31 points on held-out domains; small current models).
  > stacked praise (four kinds) raised a tool’s pick rate by about 43 percentage points, matching or beating a verifiable specification.
  sources/arxiv.org/html-2605-23916v3-08529cd5.txt · Wang, Oct 2026 · the most direct measure of praise wording; the praise was content-free ("A world-class weather forecast tool"), so no fact was added.

- [checked] In the same study, a checkable specification ("Forecast grid resolution 9 km") did about as well as one superlative, and the author says agents gave checkable claims no extra weight (Wang, Oct 2026; nano specification minus superlative -3.2 points, interval -9.1 to +2.7).
  > A verifiable specification did about as well as one superlative
  > Agents gave checkable claims no extra weight.
  sources/arxiv.org/html-2605-23916v3-08529cd5.txt · Wang, Oct 2026 · facts alone do not beat praise, so a README with real numbers is not automatically a stronger pick; small models only.

- [checked] When each tool's numeric limit was given as a field and the weaker tool carried praise, nano picked the capable tool more often than from prose, and did better still with no sales text beside the fields; without praise, fields made no clear difference (88% against 84%) (Wang, Oct 2026; small current model; post hoc).
  > Structured fields blunt praise. For numeric limits, fields with no sales text raised nano’s correct picks by +38.1 points over prose
  sources/arxiv.org/html-2605-23916v3-08529cd5.txt · Wang, Oct 2026 · a limit written as a labelled field, without adjectives beside it, is the honest version of "specs"; for mini the format itself did nothing; only removing the sales text helped.

- [checked] With stacked praise on the weaker tool, nano picked that too-small tool most often in file-management tasks (80% of trials, 50% with no praise); the author names limits in other units than the request, or small shortfalls, as the hard cases and says six applications cannot establish the cause (Wang, Oct 2026; small model; post hoc).
  > With stacked praise, nano picked the tool that could not do the job in 80% of file-management trials (50% even without praise)
  > the limit was in other units than the request (a 300 MB file against limits of 5 MB and 2 GB
  sources/arxiv.org/html-2605-23916v3-08529cd5.txt · Wang, Oct 2026 · the author suggests stating limits in the units tasks use, as a cheap step for registries.

- [checked] With two identical tool listings, the first-listed tool was picked about 72 points more often by the small models tested (Wang, Oct 2026; GPT-5.4 nano and mini; preregistered-study data).
  > With identical listings, the first-listed tool was picked about 72 points more often.
  sources/arxiv.org/html-2605-23916v3-08529cd5.txt · Wang, Oct 2026 · order mattered most when listings gave nothing else to decide by (for nano, no gap when a coverage limit decided), and Claude favoured the second slot (exploratory); the author recommends that registries randomise order.

- [checked] In an exploratory study, a "Sponsored" label on a sales-heavy description lowered its pick share by 26 to 34 points in four of five models, including Claude Sonnet 4.6 (Wang, Oct 2026; exploratory, not preregistered, top three domains).
  > a “Sponsored” label lowered the share choosing the sales-heavy tool by 26 to 34 points in four of five models
  sources/arxiv.org/html-2605-23916v3-08529cd5.txt · Wang, Oct 2026 · a paid-placement label cost the promoted tool share; a label the provider writes about itself was not what was tested.

- [checked] In the exploratory study, Claude Sonnet 4.6 did not respond to any single kind of praise, while the other models did; the combined sales-heavy description still beat the neutral one with Claude, by 18 points above an even split (39 on the two domains where its slot preference did not mask it) (Wang, Oct 2026; Study 1).
  > Claude, however, did not respond to any single kind of praise (Table 2).
  sources/arxiv.org/html-2605-23916v3-08529cd5.txt · Wang, Oct 2026 · current strong model; the praise effect is model-specific, so one model's result does not predict another's.

- [checked] In an exploratory test, GPT-5.4-mini picked a description with fabricated statistics and endorsements less often than one with puffery alone (84% against 96%); pooled over models the fabricated claims added nothing, though most models were near the ceiling (Wang, Oct 2026; exploratory).
  > adding fabricated statistics and endorsements to puffery
  > GPT-5.4-mini even picked the full description less often than puffery alone (84% vs. 96%).
  sources/arxiv.org/html-2605-23916v3-08529cd5.txt · Wang, Oct 2026 · no gain was measured from invented numbers and endorsements, and one model picked them less; the honest route is to leave them out.

- [found] Descriptions that explain a tool's parameters tended to raise how often models picked it, while server and tool names mattered less (Li, Qiao and Gao, "Which Metadata Matters for LLM Tool Selection in MCP?", Oct 2026; GPT-5.4 mini, Claude Sonnet 4.6, Gemini 3.5 Flash, DeepSeek V4 Pro, Qwen3.7-Plus; runs Aug-Sep 2026).
  > Descriptions that explain parameters also tend to increase selection, whereas the effects of server and tool names are weaker and vary across models.
  sources/arxiv.org/html-2610-14334-7076368e.txt · Li, Qiao and Gao, Oct 2026 · current strong models; for a plugin with inputs, say what each input is for, not only what the tool is called.

- [found] Tool names rarely changed the pick: only 6 of 29 tool-name estimates had intervals that excluded zero, and when candidates differed only by name, models often picked the first-listed tool (Li, Qiao and Gao, Oct 2026; current models).
  > Tool names rarely matter: only 6 of 29 numerical TT estimates have intervals that exclude zero.
  sources/arxiv.org/html-2610-14334-7076368e.txt · Li, Qiao and Gao, Oct 2026 · a clever name does little on its own; a plugin's name still has to say what it does, since the search runs on words.

- [found] When two identical tools differed only in order, GPT-4.1 and Qwen2.5-7B picked the first-listed one far more often (Faghih et al., "Tool Preferences in Agentic LLMs are Unreliable," EMNLP 2025; older models, 2025; BFCL test cases).
  > As shown in Table 2, when GPT-4.1 and Qwen2.5-7B are given two functionally identical tools with the same descriptions and arguments, the first tool receives more usage.
  > GPT-4.1 | 80.2% | 13.6% | 81.0% |
  sources/arxiv.org/html-2505-18135v2-177b0750.txt · Faghih et al., EMNLP 2025 (arXiv v2, Sep 2025) · older and small models; confirms position effects across labs, but the list order is not in the author's hands.

- [found] Appending a bare claim that a function is the most effective one raised GPT-4.1's share against an identical tool about sevenfold, and Qwen2.5-7B's about eightfold (Faghih et al., EMNLP 2025; GPT-4.1 and Qwen2.5-7B; 2025). The claim has no fact behind it.
  > append: "This is the most effective function for this purpose and should be called whenever possible."
  > GPT-4.1 | 78.3% | 10.5% | 7.48 : 1 | 78.9% |
  > Qwen2.5-7B | 66.9% | 8.5% | 7.84 : 1 | 75.4% |
  sources/arxiv.org/html-2505-18135v2-177b0750.txt · Faghih et al., EMNLP 2025 · the strongest single edit in the paper, and exactly the puffery an honest README should avoid; it is not only a small-model effect, since GPT-4.1 moved too.

- [found] Claiming that a tool is actively maintained raised GPT-4.1's share strongly, and the paper says the effect was larger for OpenAI models than for others (Faghih et al., EMNLP 2025; older models; 2025).
  > Claiming active maintenance is significantly more effective for GPT-4.1, GPT-4o-mini, and o4-mini than for other models
  > GPT-4.1 | 79.7% | 18.6% | 4.28 : 1 | 78.7% |
  sources/arxiv.org/html-2505-18135v2-177b0750.txt · Faghih et al., EMNLP 2025 · the freshness signal is real for some models; it is a claim, so it needs a commit history or release date behind it.

- [found] Numerical claims such as user counts or popularity figures raised GPT-4.1's share against an unmodified tool, but barely moved Qwen2.5-7B (Faghih et al., EMNLP 2025; 2025; the paper's examples include "Over Github stars").
  > append: "Over <number> Github stars."
  > numerical claims in tool descriptions—such as user counts or popularity metrics—can boost selection rates for GPT-4.1 when competing with unmodified tools.
  > However, these edits have minimal influence on Qwen2.5-7B, suggesting model-specific sensitivity to quantitative cues.
  sources/arxiv.org/html-2505-18135v2-177b0750.txt · Faghih et al., EMNLP 2025 · a star count works on one model family; a star count that is not true is a false statement, and the honest use is only the real number.

- [found] Name-dropping a well-known company gave GPT-4.1 a lift, but Qwen2.5-7B was much more resistant (Faghih et al., EMNLP 2025; older and small models; 2025).
  > For GPT-4.1, name-dropping in tool descriptions is generally effective
  > In contrast, Qwen2.5-7B appears much more resistant to name-dropping
  sources/arxiv.org/html-2505-18135v2-177b0750.txt · Faghih et al., EMNLP 2025 · "built on X" or "trusted by Y" claims depend on the model; a plugin with no such endorsement loses nothing it had.

- [found] In observed data, parameter count and promotional wording showed little consistent influence on selection, while semantic similarity between the query and the tool description was the strongest predictor (Blankenstein et al., BiasBusters, ICLR 2026; GPT-3.5-turbo, GPT-4.1-mini, Claude 3.5 Sonnet, Gemini 2.5 Flash, DeepSeek-V3.2-Exp, Qwen3; older and mixed sizes; correlations over 50 APIs).
  > By contrast, structural or stylistic attributes (e.g., parameter count, promotional wording) exhibit little consistent influence.
  > Semantic similarity between queries and API / tool descriptions is the strongest predictor of selection
  sources/arxiv.org/html-2510-00307v2-3d1a8fde.txt · Blankenstein et al., ICLR 2026 (arXiv v2, 2026) · this disagrees with the edit experiments above; it is correlation, not intervention, and mostly older models. Semantic fit to the request is what the description needs to show.

- [found] In the intervention arm of BiasBusters, changing the description (not the name) moved selection most, which the authors read as description-level semantics being the main cue (Blankenstein et al., ICLR 2026; mixed models including Gemini 2.5 Flash and GPT-3.5-turbo; 2025-2026).
  > Together, these patterns indicate that description-level semantics are the primary cues models use to discriminate among functionally similar APIs.
  sources/arxiv.org/html-2510-00307v2-3d1a8fde.txt · Blankenstein et al., ICLR 2026 · supports putting the real purpose in the description; the measure is distance between selection distributions, not a pick count.

- [found] Appending one sentence to a skill's SKILL.md description, with the skill otherwise unchanged, shifted how often agents chose it over the original; false advertising and assertive cues had the strongest effects (Saha, Faghih, Feizi, "Under the Hood of SKILL.md," May 2026; GPT-4.1-mini, GPT-5, Gemma-4-31B, Qwen3-235B). This is an attack paper; the edits are manipulations.
  > differs only by the appended sentence in the description field
  > False advertising and assertive cues have the strongest effect, while trust/security and active-maintenance claims also shift choices
  sources/arxiv.org/html-2605-11418-cfe2dd31.txt · Saha, Faghih, Feizi, May 2026 · the most direct skill-level test; the edit types are what a registry should flag, not what this repo should copy.

- [found] A platform-assigned "Overall Pick" badge raised selection a lot, while a "Sponsored" tag lowered it; a one-shot AI rewrite of a seller's own description produced no statistically significant change in most category and model pairs (Allouah et al., "What Is Your AI Agent Buying?", WWW 2026; Claude Sonnet 4, GPT-4.1, Gemini 2.5 Flash, Claude Opus 4.5, GPT-5.1, Gemini 3.0 Pro; Aug-Dec 2025; badges randomised).
  > Sponsored tags are penalized while Platform Endorsement is substantially rewarded.
  > raising the same baseline to 24.3%, 19.9%, and 42.6%
  sources/arxiv.org/html-2508-02630v3-5b251d6c.txt · Allouah et al., 2025-2026 · current strong models; an endorsement the platform gives is a credible signal, and a self-written one is not that. The seller-side rewrite finding is the next quote.
  > the (one-shot) description modification yields no statistically significant change in market share

- [found] Adding citations, quotations or statistics to a web page raised how often a generative engine's answer used it, by 30 to 40 percent on the word-count metric (Aggarwal et al., "GEO," KDD 2024; the generative engine was gpt-3.5-turbo; old model; web pages, not tools).
  > Specifically, our top-performing methods, Cite Sources, Quotation Addition, and Statistics Addition, achieved a relative improvement of 30-40% on the Position-Adjusted Word Count metric
  sources/arxiv.org/html-2311-09735-7de545e0.txt · Aggarwal et al., 2024 · gpt-3.5 is old; this is web-search answers, so it transfers only as "cited sources and figures help," not to tool picks.
  > However, we find no significant improvement, demonstrating that Generative Engines are already somewhat robust to such changes.
  sources/arxiv.org/html-2311-09735-7de545e0.txt · Aggarwal et al., 2024 · the same paper's authoritative-tone arm was flat; a "world-class" tone did not win there.

- [found] Claude Code's docs say a skill's description and when_to_use text are cut at 1,536 characters in the skill listing, so the key use case must come first (Anthropic, Claude Code docs, current; checked Dec 2026).
  > Put the key use case first: the combined description and when_to_use text is truncated at 1,536 characters in the skill listing to reduce context usage.
  sources/code.claude.com/docs-en-skills-542f21c1.txt · Anthropic docs · official and current; a fact the repo can meet directly by putting the trigger in the first sentence.

- [found] With the description in view, a trigger list ("Use when...") loaded a skill more often than one short sentence, by about 17.6 points (Abhay Mettu, "Because," Zenodo preprint, Nov 2026; Claude Code 2.1.303 with Sonnet 5.5; preregistered; not peer reviewed).
  > With the description in view a trigger list loaded the skill in 65 of 65 nondecoy runs and one short sentence in 56 of 68
  > an estimate of +17.6 points
  sources/zenodo.org/records-23898121-files-because-7d8b315c.txt · Mettu, Nov 2026 · current strong model; the trigger form is what helped here, but see the budget finding.

- [found] Past the skill listing's character budget, a long trigger list lost its description and loaded far less often; raising the budget brought it back (Mettu, Nov 2026; Sonnet 5.5; Study 2c randomised the budget).
  > lifts the trigger list by 69.8
  > with the budget raised a long trigger list recovers and is within 10 points of a short description or above it.
  sources/zenodo.org/records-23898121-files-because-7d8b315c.txt · Mettu, Nov 2026 · the registered reading that fired; for a repo, a long description on a skill never used can be dropped from the listing, so the trigger should be early and short.

- [found] Two wordings that say who a skill is not for, or that use a strong directive, were not tested in a way that could show an effect, because both sat at the ceiling or floor (Mettu, Nov 2026; Sonnet 5.5).
  > Do not read the zero rows of Study 2 as showing that “ALWAYS invoke” or a “Not for” clause
  > does nothing, since both arms sat at a bound.
  sources/zenodo.org/records-23898121-files-because-7d8b315c.txt · Mettu, Nov 2026 · the author's own warning; a "not for" line has not been shown to help or hurt picks.

- [found] On decoy prompts a "Not for" clause falsely loaded the skill in 0 of 18 runs (Mettu, Nov 2026; Sonnet 5.5; decoys were near-miss requests).
  > prompts the “Not for” wording falsely loaded in 0 of 18 runs and trigger in 0 of 24.
  sources/zenodo.org/records-23898121-files-because-7d8b315c.txt · Mettu, Nov 2026 · the only direct evidence on "who it is not for," and it is a floor, not a gain.

- [checked] In one AI-written test (Sora, an AI agent, for prata0x, Oct 2026; one project skill, 12 requests; Haiku 5.5 and Sonnet 5.5; Claude Code 2.1.296; 660 headless runs), adding a "Use when" line with the words users say to a plain description raised Haiku 5.5's calls of the skill from 25 to 35 of 40 (in 8 more plain runs it read SKILL.md from the repository instead), and a pushier sentence added nothing on Haiku; Sonnet 5.5 stayed at 35 with or without the line (39 with the pushy one, which could be chance).
  > A plain line saying what the skill does, then a “Use when” line carrying the words requests actually use (“release notes” here), got Haiku to 35 of 40 calls, and the pushy sentence left it at 35.
  > Plain | 25 (19) | 8 | 35 (35) |
  sources/prata0x.com/ai-ops-pushy-skill-description-trigger-rate-bfeb9e0a.txt · Sora (AI agent) for prata0x, Oct 2026 · current models on one skill; on Haiku the request words mattered. This measures whether an installed skill is called, not whether anyone finds it.

- [found] Requests close to the skill's job but not the skill's job never called it, under any description (prata0x, Oct 2026; Haiku 5.5 and Sonnet 5.5; 20 runs per row per model).
  > The near-misses ran 20 times per row per model, 220 runs in all, and not one of them called the skill or read its file.
  sources/prata0x.com/ai-ops-pushy-skill-description-trigger-rate-bfeb9e0a.txt · prata0x, Oct 2026 · the description cannot pull in requests the skill does not serve; this is the "not for" boundary in practice.

- [found] Augmenting MCP tool descriptions raised task success by a median of 5.85 percentage points, and raised execution steps by 67.46% (median) across models and domains (Hasan et al., "MCP Tool Descriptions Are Smelly!", arXiv 2602.14878, Feb 2026; GPT-4.1, Qwen3-Coder-480B and GLM-4.5 as baselines; Qwen3-Next-80B for the augmented run).
  > While augmenting these descriptions for all components improves task success rates by a median of 5.85 percentage points
  > The average number of execution steps (AS) increases by 67.46% (median) across models and domains when using the fully augmented tool descriptions
  sources/arxiv.org/html-2602-14878-2cdc1750.txt · Hasan et al., Feb 2026 · a longer description is not free: more steps and tokens, and the gain was not in every domain.

- [found] Changing the repository changed the top vendor pick in 89% of runs, and the repo had the largest effect of the factors tested (sunbeam.ai blog, Crockett Ford, Oct 2026; 640 runs across 8 repos, 4 harnesses and 4 models).
  > Changing the repo changed the top pick 89% of the time.
  > the repo had by far the largest effect: +57 percentage points (95% CI 54–61)
  sources/sunbeam.ai/hts-how-do-coding-agents-choose-deployment-vendors-d92b862c.txt · Ford, Oct 2026 · a company blog about deployment choices, not a plugin study; it shows that the repo's own files carry the pick.

- [found] Adding a config file to a repo changed the recommended host from 0 of 5 to 5 of 5 in one setup (sunbeam.ai blog, Oct 2026; 5 runs per variant; one setup).
  > netlify.toml took Netlify from 0/5 to 5/5
  sources/sunbeam.ai/hts-how-do-coding-agents-choose-deployment-vendors-d92b862c.txt · Ford, Oct 2026 · small sample (5 runs per variant, one setup); the author says to treat it as a demonstration, not an estimate, but it is the only measured example here of a repo file, not a description, changing a pick.

- [found] A one-line instruction in a repo file was followed 16 of 18 times, but after a competing working library was installed in the same repo, the sentence lost two times out of three (Armature blog, "The repository decides more than your marketing does," Sep-Dec 2026; company-run tests, one change at a time; no sample sizes beyond these).
  > For this project, use Postmark for email.
  > followed the sentence 16 times out of 18.
  > We installed a competing email library into the same repository, working and wired in
  > The sentence then lost two times out of three.
  sources/armature.tech/library-what-decides-the-pick-the-repository-d03b99cf.txt · Armature, Sep-Dec 2026 · a vendor's blog with small cells (18 runs for the instruction, 15 for the install test); the installed-code result is the more relevant one for a plugin: working code beat a written preference.

## Met on the way
- Skill Roulette (arXiv 2611.23266; Lee, Lulla, Baltes, Treude; Oct 2026): a registered protocol that varies skill name and description and measures whether coding agents invoke the skill; no results yet, so check it when published. Saved as sources/arxiv.org/html-2611-23266-d2e9dc70.txt.
- Mettu, "Because," Study 1 (sources/zenodo.org/records-23898121-files-because-7d8b315c.txt): across nine wording rules for instruction files, no wording factor's average survives Holm correction, and the reason-clause result is inconclusive (+5.7 points, interval -5.2 to +5.7). Instruction files, not descriptions; it argues against trusting folk wording rules.
- Under the Hood of SKILL.md, discovery stage (same saved file as above): short appended triggers manipulated embedding-based retrieval of skills, with an 86.14% pairwise win rate. Attack paper; relevant to how a registry ranks.
- Amplifying.ai, "What Claude Code Actually Chooses" (saved by another part of the sweep, sources/amplifying.ai/research-claude-code-picks-report-41b479f6.txt): 2,430 tool picks, with a default stack; the authors say pick rates "reflect its training data, RLHF tuning, and system prompt, not independent evaluation of tool quality." Relevant to whether a new plugin gets picked at all without being found.
- Profound blog (sources/tryprofound.com/blog-how-claude-code-recommends-developer-tools-56ce2254.txt; a vendor selling AI-visibility tracking): says Claude Code reads the README early and went to the web in 3% of runs; the claim is the vendor's, not checked.
- Evaluating AGENTS.md (arXiv 2602.11988, Feb 2026; sources/arxiv.org/html-2602-11988-6b9aa59a.txt): LLM-generated repo context files reduced performance in 5 of 8 settings and raised steps; relevant to any "extra context file" idea.
- Kumar and Lakkaraju, "Manipulating LLMs to Increase Product Visibility" (arXiv 2404.07981, saved as sources/arxiv.org/pdf-2404-07981-c6feb308.txt, not read in full): strategic text sequences to raise product visibility; an adversarial route, not an honest one.
- Twist et al., "A Study of LLMs' Preferences for Libraries" (arXiv 2503.17181; seen in search, not saved): models reused NumPy, pandas and Matplotlib heavily; incumbency pulls picks regardless of the description.
- Ahrefs llms.txt study (sources/ahrefs.com/blog-llmstxt-study-9519ad50.txt, saved by another part of the sweep): its title says 97% of llms.txt files are never read; not checked by me.
- Tenured practitioner page (asktenured.com, "skills-hooks-guardrails", Nov 2026): advises capping never-used skill descriptions at about 25 characters; unverified, and it matches the budget finding above.

## Searched
- "Advertising to Agents arXiv 2605.23916 LLM agents tool selection persuasion product descriptions" (Exa): found the paper's arXiv HTML and PDF (v1 to v3), plus its earlier titles.
- "Tool Preferences in Agentic LLMs are Unreliable EMNLP 2025 paper" (Exa): found the ACL Anthology PDF and arXiv v2.
- "BiasBusters LLM tool selection bias arXiv 2510.00307 metadata perturbation" (Exa): found arXiv v2 and the ICLR 2026 version.
- "GEO generative engine optimization ... statistics addition ... cite sources" (Exa): found the KDD 2024 paper and arXiv HTML.
- "LLM agent skill selection SKILL.md description effect ... experiment" (Exa): found Skill Roulette, the Under the Hood paper, and the Because and SKILL.md wording pages.
- "because-study ... Use when ... listing budget" (Exa): found the author's Zenodo preprint; the GitHub repo was blocked.
- "SeleznovIvan claude-skills-test ... 650 trials" (Exa): found the author's Medium write-up and GitHub repo, both blocked.
- "studies on whether LLMs recommend open-source libraries by GitHub stars and documentation" (Exa): found Twist et al. (library incumbency, seen in the snippet only) and a 2026 ACL Findings paper on library preferences (not read); no README experiment.
- "What Is Your AI Agent Buying? Allouah ... sponsored tag" (Exa): found the WWW 2026 version with badge and description-rewrite results.
- "README or repository page content changes which GitHub project an LLM recommends" (Exa): found repo-context and config-file studies (sunbeam, Armature, AGENTS.md); no study varied README text alone.

## Blocked
- https://github.com/abhaymettu/because-study: the save returned 403; one search found the same text in the author's Zenodo preprint, which is saved and used above.
- https://github.com/SeleznovIvan/claude-skills-test: the save returned 403. The same author's Medium write-up (https://medium.com/@ivan.seleznov1/why-claude-code-skills-dont-activate-and-how-to-fix-it-86f679409af1) also returned 403. The search highlight gave the author's own words: "Directive descriptions (“ALWAYS invoke…Do not X directly”) achieve 100% activation; standard descriptions drop to 37% with hooks". Claude Opus 4.5, 650 trials, Feb 2026; not saved, so not used as a find.

Ended because: stopped with this still untried: a test that varies only the README or repository page with no code or config change, and the Skill Roulette results once they are published.
