# What decided whether a newcomer library was found and kept in package registries and app stores (npm, PyPI, VS Code, WordPress, Chrome Web Store, Apple, Google Play)
No registry publishes its ranking weights, and no study measures what kept a newcomer in use. The platforms say they rank by text match (name, description, readme) plus user signals (ratings, reviews, installs or downloads, uninstalls); npm also keeps brand-new packages out of search for up to two weeks.

## Finds
- [found] GitHub's changelog says npm removed its popularity, quality and maintenance sort options in December 2024, calling them vague.
  > By removing vague options – i.e. popularity, quality, maintenance – each sorting option is now straightforward and transparent.
  sources/github.blog/nnouncing-npms-new-simplified-search-experience-ga-584bcf29.txt · GitHub changelog, 3 Dec 2024 · the old quality sort counted things like a readme and tests; that sort is gone, so a readme no longer earns a sort position of its own.

- [found] npm's docs say newly published packages may take up to two weeks to appear in search results.
  > Please note that newly published packages may take up to two weeks to appear in the search results.
  sources/docs.npmjs.com/searching-for-and-choosing-packages-to-download-0ce21c3b.txt · npm docs, current (no date in saved text) · a brand-new package can be invisible in npm search for its first two weeks, whatever its listing says.

- [found] npm's docs say the search is performed on the package's title, description, readme and keywords.
  > The search is performed using content from the package's title, description, readme, and keywords and is powered by opensearch.
  sources/docs.npmjs.com/searching-for-and-choosing-packages-to-download-0ce21c3b.txt · npm docs, current · the readme's words count for matching, the same as WordPress's whole-readme search below.

- [found] npm's docs say the only subjective ranking step is a minimal boost that deprioritizes spammy or entirely new packages.
  > No subjective ranking criteria are applied, except for a minimal boost to deprioritize spammy or entirely new packages, aiming to maintain a neutral stance towards all other packages.
  sources/docs.npmjs.com/searching-for-and-choosing-packages-to-download-0ce21c3b.txt · npm docs, current · the official reason a newcomer ranks low; the boost's size is not given.

- [found] npm product manager Leo Balter, as quoted by Socket, admitted that npm's results were "aggressively filtering out" recent packages and those with thin descriptions and readmes.
  > we’ve been noticing our results are aggressively filtering out those recent and/or without much content (on the description and readme).
  sources/socket.dev/blog-npm-updates-search-experience-c7c68027.txt · Balter, quoted by Socket after the Dec 2024 change (Socket's post date is not in the saved text) · the only on-record admission found that the filter hits newcomers with thin readmes; the original comment was not found, so this rests on Socket's quotation.

- [found] Socket describes the old npm quality score as covering a readme, stability, tests, up-to-date dependencies, a custom website and code complexity.
  > Quality was an indicator of a collection of considerations like the presence of a README file, stability, tests, up-to-date dependencies, a custom website, and code complexity.
  sources/socket.dev/blog-npm-updates-search-experience-c7c68027.txt · Socket, after Dec 2024 · a secondary description of the sort that was removed; the npms paper below lists the same kind of checks.

- [found] The 2020 npms paper lists a readme evaluation among the quality checks behind npm's old search ranking.
  > Evaluation of a readme file
  sources/ece.uwaterloo.ca/wshang-pubs-npms-7bc15ef8.txt · Abdellatif, Zeng, Elshafei et al., Information and Software Technology, 2020 · shows what the old sort measured; the same paper says npms scores were refreshed only about every two weeks.

- [found] Mujahid et al. (2022) surveyed 118 JavaScript developers, and the survey puts how well a package is documented first among what they weigh when choosing an npm package.
  > npm package to select is how well a package is documented.
  sources/arxiv.org/pdf-2204-04562-30274885.txt · Mujahid, Abdalkareem and Shihab, arXiv 2022 (survey, self-report) · the strongest survey signal for a newcomer: readme and docs come before stars; this is what people say they weigh, not measured adoption.

- [found] The same survey reports downloads as the second most important factor its participants cite when choosing a package.
  > Downloads: The second most important factor reported by our survey participants is the number of downloads
  sources/arxiv.org/pdf-2204-04562-30274885.txt · Mujahid et al., arXiv 2022 · a self-reported selection signal; the paper's regression links highly selected packages to downloads, stars and readme size, which is correlation.

- [found] The same survey lists watchers and badges among the factors its developers rate unimportant.
  > 3) unimportant factors (e.g., watchers and badges).
  sources/arxiv.org/pdf-2204-04562-30274885.txt · Mujahid et al., arXiv 2022 · conflicts with the badge-diffusion study below; the two measure different things (stated preference against what spreads).

- [found] Mujahid et al. report that their survey participants mainly use general web search engines such as Google to look for npm packages.
  > Our survey participants also reported that they mainly use web search engines (e.g., Google) when they
  sources/arxiv.org/pdf-2204-04562-30274885.txt · Mujahid et al., arXiv 2022 · the one measured discovery route here is general web search, not a registry sort or an AI assistant; the AI-recommendation premise is not tested by this study.

- [found] Chinthanet et al. (2021) report that users and contributors of npm packages share similar views on which features matter when selecting a good package.
  > users and contributors of npm packages share similar views
  sources/arxiv.org/pdf-2106-12239-da30ccc1.txt · Chinthanet et al., arXiv June 2021 · the same docs-first view as Mujahid, from a wider feature list; the full 30-feature ranking is in the paper body, not in the saved snippet.

- [found] Lamba et al. (ESEC/FSE 2020) found that social exposure, competition and observability significantly affect the adoption of tools.
  > Our results show that factors such as social exposure, competition, and observability affect the adoption of tools significantly,
  sources/cs.cmu.edu/ckaestne-pdf-fse20diffusion-01469705.txt · Lamba, Trockman, Armanios, Kästner, Miller, Vasilescu, ESEC/FSE 2020 · observability is a visible README signal; the study covers CI and coverage tools, not libraries, and its data is from around 2019.

- [found] Lamba et al. found that the social ties introduced by shared committers have the strongest effects on tool adoption, more than ties from direct technical dependencies.
  > matter, the social ties introduced by shared committers have the
  > strongest effects on tool adoption, more so than, e.g., ties introduced
  sources/cs.cmu.edu/ckaestne-pdf-fse20diffusion-01469705.txt · Lamba et al., ESEC/FSE 2020 · the strongest effect comes from who else shares contributors, which a newcomer does not control; the line before it says building awareness of tools is a known challenge.

- [found] Lamba et al. write that building awareness of potentially useful tools is a known challenge for software developers.
  > Building awareness of potentially useful tools is a known challenge for software developers
  sources/cs.cmu.edu/ckaestne-pdf-fse20diffusion-01469705.txt · Lamba et al., ESEC/FSE 2020 · the awareness gap is what a newcomer's listing has to fill.

- [found] Chrome Web Store's docs say its ranking uses user ratings and usage statistics such as downloads against uninstalls over time.
  > Ranking is performed by a heuristic that takes into account ratings from users as well as
  sources/developer.chrome.com/docs-webstore-discovery-md-5d002675.txt · Google Chrome developer docs, current (undated in saved text) · an uninstall rate is part of ranking, so keeping users matters to being found; no weights are given.

- [found] Google's Chrome Web Store help page says the number of ratings and the average rating are taken into account when items are prioritized.
  > User popularity: The number of ratings and the average rating are taken into account when prioritizing items.
  sources/support.google.com/chrome-webstore-answer-12225786-hl-en-2dbadfc6.txt · Google Chrome Web Store help, current · the same user signals, with no weights.

- [found] Google's Chrome Web Store help page says Google does not verify the authenticity of reviews and ratings.
  > Google doesn't verify the authenticity of reviews and ratings, but reviews that violate our terms of service will be removed.
  sources/support.google.com/chrome-webstore-answer-12225786-hl-en-2dbadfc6.txt · Google Chrome Web Store help, current · review counts count toward ranking without a check on who wrote them.

- [found] Chrome's docs say earning a badge does not boost organic search ranking.
  > Earning a badge does not boost organic search ranking,
  sources/developer.chrome.com/docs-webstore-discovery-md-5d002675.txt · Google Chrome developer docs, current · a badge builds trust on the listing, not rank.

- [found] Chrome's docs say a newly published extension may take a few hours to be indexed before it appears in search.
  > it may take a few hours for it to be indexed.
  sources/developer.chrome.com/docs-webstore-discovery-md-5d002675.txt · Google Chrome developer docs, current · the same first-days gap that npm documents, on a shorter scale.

- [found] Chrome's docs tell publishers to promote their listing independently so that it rises in the rankings.
  > Promote your listing independently so that it starts to rise in the rankings
  sources/developer.chrome.com/docs-webstore-discovery-md-5d002675.txt · Google Chrome developer docs, current · the store's own advice is that promotion comes first and ranking follows; no weights are given.

- [found] Chrome's listing guidance warns that repetitive or irrelevant use of keywords can result in an item being suspended.
  > Repetitive or irrelevant use of keywords can create an unpleasant user experience and result in an
  > item being suspended from the Chrome Web Store
  sources/developer.chrome.com/docs-webstore-best-listing-md-503b4098.txt · Google Chrome developer docs, current · keyword stuffing is a removal risk, not a ranking trick.

- [found] Apple says App Store search uses text relevance from the title, subtitle, keywords and primary category, plus user behavior such as downloads and ratings and reviews.
  > Search results are based on a number of factors, including text relevance (matches for your app’s title, subtitle, keywords, and primary category), as well as user behavior (downloads, ratings and reviews, and more).
  sources/developer.apple.com/app-store-search-a8c0f46f.txt · Apple Developer, current (undated in saved text) · the same two-part split as the other stores; no weights are given.

- [found] Apple says ratings and reviews can influence how an app ranks in App Store search.
  > Ratings and reviews appear on your product page and in search results, and can influence how your app ranks in App Store search.
  sources/developer.apple.com/app-store-search-a8c0f46f.txt · Apple Developer, current · the official word on reviews as a ranking input; the amount is not given.

- [found] Google says Play search ranks apps by a combination of ratings, reviews, downloads and other factors, without giving the weights.
  > Apps are ranked based on a combination of ratings, reviews, downloads, and other factors.
  sources/support.google.com/googleplay-android-developer-answer-4448378-56837d4e.txt · Google Play Console Help, current · the official list of ranking inputs; the weights are a stated proprietary detail.

- [found] Google's Play Console help lists responding to users and addressing issues as a way to improve an app's visibility.
  > Providing great customer service by responding to your users and addressing issues
  sources/support.google.com/googleplay-android-developer-answer-4448378-56837d4e.txt · Google Play Console Help, current · a "kept" signal the developer controls, listed next to regular updates and asking for feedback.

- [found] The VS Code docs say the Extensions view can sort extensions by Marketplace installation count, and do not say how the default order works.
  > installs - Sort by Marketplace installation count, in descending order.
  sources/code.visualstudio.com/docs-editor-extension-marketplace-1040ff49.txt · Microsoft VS Code docs, current · people who sort by installs find the most-installed first; the docs describe sorting, not ranking.

- [found] VS Code's docs say a publisher can mark an extension deprecated when it is no longer maintained, and the mark shows in the Extensions view.
  > Extension publishers can mark an extension as deprecated in the Visual Studio Marketplace when it is no longer maintained, has a replacement extension, or is superseded by built-in VS Code features.
  sources/code.visualstudio.com/docs-editor-extension-marketplace-1040ff49.txt · Microsoft VS Code docs, current · a maintenance signal users can see; a plugin owner who stops maintaining it can set it.

- [found] VS Code's docs say VS Code prompts a user to install a workspace's recommended extensions when the workspace is first opened.
  > VS Code prompts a user to install the recommended extensions when a workspace is opened for the first time.
  sources/code.visualstudio.com/docs-editor-extension-marketplace-1040ff49.txt · Microsoft VS Code docs, current · a channel that lives in the repository and does not depend on registry ranking, if the plugin is a VS Code extension.

- [found] The WordPress Plugin Handbook says a short description longer than 150 characters gets cut off.
  > If it’s longer than 150 characters, it gets cut off, so keep it short.
  sources/developer.wordpress.org/plugins-wordpress-org-how-your-readme-txt-works-0d593fc9.txt · WordPress Plugin Handbook, current · the short description is the one line most visitors see under the plugin name; the same page says the directory reads the readme that Stable Tag points to, not trunk.

- [found] The WordPress Plugin Handbook says plugins should not use tags that are unique to that plugin, because those tags will not be shown.
  > Plugins should not use tags which are unique to that plugin, as these will not be shown.
  sources/developer.wordpress.org/plugins-wordpress-org-how-your-readme-txt-works-0d593fc9.txt · WordPress Plugin Handbook, current · tags are a shared vocabulary; a newcomer's own name is not one of them.

- [found] A commenter on a WordPress Trac ticket that was closed as invalid says the entire readme is included in searches, not just title, slug, excerpt or tags.
  > The entire readme is included in searches, not just "Title, Slug, Excerpt or tags".
  sources/meta.trac.wordpress.org/ticket-4930-3cbb1fc9.txt · WordPress Meta Trac, ticket #4930 (page says "7 years ago"; the exact year is not in the saved text) · the readme counts for search here too; the complainant argued that installs, ratings and support answers should count for more.

- [found] In the same Trac ticket, a complainant reports that their plugin ranked #6 for SSL, below a plugin ranked #4.
  > The plugin is ranked #4 for SSL versus my plugin which is ranked #6
  sources/meta.trac.wordpress.org/ticket-4930-3cbb1fc9.txt · WordPress Meta Trac, ticket #4930 · the complainant's own comparison, which the ticket closed as invalid; the complainant also cites install counts and ratings in the ticket, which the reply does not address.

- [found] A WordPress.org forum thread complained that plugin directory search had changed, and asked for the most popular plugins to show first.
  > When I perform a search, I want the most popular plugins to show up first.
  sources/wordpress.org/support-topic-2878778-b4bde345.txt · a forum post, dated only as "10 years, 7 months ago" in the saved copy · shows that users expected popularity to be the sort; one user's view.

- [found] A DEV author tracking a new npm package found that most of its week-one downloads were automated.
  > Sounds decent until you realize most of it was automated.
  sources/dev.to/d-every-download-for-two-weeks-heres-the-data-3jck-1755090a.txt · a single author on DEV, about March (weekdays given, year not written) · registry counts overstate newcomers; the organic weekday average later settled at 16 downloads a day. The post ends by pitching the author's own tool.

- [found] The same DEV author found that all five new GitHub stars came during one Echo JS traffic burst.
  > all 5 new stars (1 → 6) came during the Echo JS traffic burst on March 10-12.
  sources/dev.to/d-every-download-for-two-weeks-heres-the-data-3jck-1755090a.txt · the same author, same month · the strongest first-hand newcomer evidence found, with one channel converting to stars; n=1.

- [found] A second DEV author, with a 14-day GitHub referrer table, writes that a zero-star package is invisible.
  > A zero-star package is invisible.
  sources/dev.to/w-i-got-6-github-stars-without-a-launch-event-4df0-9cf9c71a.txt · a single author, undated in saved text · the same lesson as above from the GitHub traffic API; the post is self-promotional and n=1.

- [found] A DEV author who tested download inflation writes that there is a loose relationship between users and download counts.
  > there is a loose (at best) relationship between users and download counts
  sources/dev.to/pm-downloads-and-why-you-shouldn-t-trust-them-4bme-2e7e9457.txt · a single author on DEV, undated in saved text · a warning that download counts are gameable; the author says the practice is dishonest and advises against it, so this find is about the number, not a method.

- [found] A 2018 study of top apps across 60 countries (Kübler et al., Journal of Marketing), as summarized by the AMA, finds that price, ratings valence and ratings volume are key drivers of demand.
  > Price, ratings valence, and ratings volume are key drivers of demand, including for apps.
  sources/ama.org/consumers-most-sensitive-to-price-and-user-ratings-caf84b19.txt · AMA summary of Kübler, Pauwels, Yildirim and Fandrich, JM 2018 (data: top 20 apps, 276 days, 60 countries) · the closest peer-reviewed evidence on how ratings count drives demand; the summary is not the paper, and the full text was not saved.

- [found] The same AMA summary says ratings volume helps drive purchase decisions because online peers are seen as more trustworthy than paid spokespeople.
  > Ratings volume helps drive customers’ purchase decisions because online peers are seen as more trustworthy influencers than paid spokespeople.
  sources/ama.org/consumers-most-sensitive-to-price-and-user-ratings-caf84b19.txt · AMA summary of Kübler et al., JM 2018 · the authors' explanation, not a tested mechanism; sensitivity differs strongly by country.

## Met on the way
- AI-agent skill and plugin directories (for example skills.sh, claudepluginhub, and a DEV article titled "Where to Publish Your AI Agent Skills") are already in the shared sources folder from other runs. They are the channel the owner actually asks about, and they belong to other areas of this map.
- npm's docs say new packages may take up to two weeks to appear in search, and the npms paper says its scores were refreshed only about every two weeks: a newcomer's first weeks may be invisible in npm search whatever the listing says.
- Gustavo Rodrigues, quoted by Socket, wanted a combined popularity-and-recency sort after npm dropped the composite. The new npm sorts are relevance, downloads, dependents and last published, with no combination. This is a user's complaint that the change made finding newcomers harder.
- Sällberg, Wang and Numminen (Journal of Marketing Analytics, 2022 or 2023) report, per a search summary, that rating volume, average rating and dispersion have different combined effects on downloads for 341 gaming and productivity apps. The full text was blocked (see Blocked), so nothing from it is quoted.
- Chrome's help page says Google doesn't verify reviews, so review counts are unverified; no study of how common inflated reviews are was found.
- The 2022 Mujahid survey lists badges as unimportant, while the 2020 Lamba study treats badges as a readily observable proxy and finds observability affects adoption. This is an open question for the owner's README badges.
- PyPI: no current documentation of how PyPI ranks search results was found. An old pip page says the PyPI search API has been disabled because of load.
- The AI-assistant premise (that an AI's recommendation drives stars) is not tested by any source here. The closest measured route is Mujahid et al.'s general web search finding.

## Searched
- "what makes a new npm package get discovered and adopted study" (web): Mujahid et al. 2022 and Chinthanet et al. 2021 surfaced; both saved.
- "npm search ranking quality popularity maintenance score how npm sorts search results" (web): npms.io scoring explained; the sort was replaced in Dec 2024; weights disagree across sources, so none are reported.
- "npm registry search sort by downloads relevance changelog removed popularity quality maintenance" (web): GitHub changelog and npm docs saved; confirms the replacement sorts and the two-week delay.
- "Diffusion of quality assurance tools npm badges social ties adoption FSE 2020 Trockman" (web): Lamba et al. 2020 saved from the CMU copy.
- "PyPI search results ranking how packages are ordered search relevance warehouse" (web) and "PyPI warehouse search ranking 2025 search improvements sort packages name match" (web): only 2010–2015 mailing lists and a 2025 year-in-review whose visible text has no search section; nothing current.
- "Visual Studio Marketplace extension search ranking factors installs ratings publisher verified" (web): no official ranking formula; the VS Code doc was saved for sort options, deprecation and recommendations.
- "Chrome Web Store ranking factors search visibility user count ratings policy" (web): Chrome discovery docs, best-listing docs and the curation page saved.
- "WordPress plugin directory how plugins are ranked in search active installs ratings guidelines" and "WordPress plugin directory guidelines plugin readme tags short description search" (web): no official ranking formula; the readme handbook and detailed guidelines saved; Trac #4930 and a forum thread saved.
- "maintainer post new npm package zero downloads what got my package discovered first users lessons" (web): DEV posts, three saved; all anecdotes.
- "app store ratings volume effect on conversion study new app first impression rating count" (web): no study of a new app's first impression; vendor star-averages only; the Springer paper was the nearest.
- "Journal of Marketing app store ratings valence ratings volume price demand top apps 60 countries uncertainty avoidance" (web): Kübler et al. 2018 identified; the AMA summary saved; the Imperial author copy returned 404.
- "Springer 2022 average rating rating volume rating dispersion review text downloads gaming productivity apps Apple App Store" (web): Sällberg et al. identified; full text blocked.
- "Apple App Store search ranking factors developer documentation title subtitle keyword field ratings" (web): Apple's own search page saved; third-party ASO sources disagree on the weight of ratings.
- "Google Play Store listing search ranking factors developer help ratings installs uninstalls quality" (web): Google Play Console help saved; uninstalls as a factor appear only in third-party sources, so they are not in finds.
- "What makes a good Node.js package? 30 features developer survey 104,364 npm packages arXiv" (web): Chinthanet et al. identified and saved.
- "empirical study how developers discover open source libraries README first impression adoption abandonment npm PyPI 2024 2025 paper" (web): nothing on abandonment; a 2018 README-content study (arXiv 1802.08391) surfaced but was not saved.
- "Leo Balter npm search 'aggressively filtering out' ..." (web): the original comment was not found; only Socket's quotation is available.

## Blocked
- https://link.springer.com/article/10.1057/s41270-022-00171-w: answered 503 twice. Sällberg, Wang and Numminen, Journal of Marketing Analytics; the search summary is in "Met on the way" and nothing is quoted from it.
- https://spiral.imperial.ac.uk/bitstream/10044/1/61883/6/ContentServer.pdf: answered 404; the author copy of Kübler et al. 2018, not saved; the AMA summary above is the only saved text.
- https://www.npmjs.com/package/firstpublish: answered 403 when I tried to save it; not used in any find.

Ended because: stopped with this still untried: PyPI's current search ranking (the pypa/warehouse search code and its merged changes), and the full text of Kübler et al. 2018 and Sällberg et al., which were blocked or not saved. Within the public documents of the other registries, the question is answered as far as they go.
