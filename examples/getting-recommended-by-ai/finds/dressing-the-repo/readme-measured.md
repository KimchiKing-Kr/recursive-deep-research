# Which parts of a README and a GitHub repository page have been measured to go with more stars or use, and which did not matter?
Partly answered. Several mining studies link README content to more stars (links, images, lists, license, install and usage sections, contribution guidance). All of them are correlational; the nearest to a before-and-after is a Granger timing test in Liu et al. (182 repositories), which is not a controlled test of a README change. The one randomized test I found concerns bought stars and does not touch the page. I found no measured result for GIFs or demos, topics, social preview, emoji, or taglines, and only one correlational study on translated READMEs.

## Finds
- [checked] Liu, Noei and Lyons (2022) report that, among non-forked Java repositories with more than one committer and at least one star (GitHub data to June 2019), those whose README contains a project name, usage information, installation instructions, license information, code snippets, or links to images tend to get more stars.
  > clustering methods on 14,901 Java repositories to identify
  > license information, code snippets, or links to images tend to get more stars.
  sources/enoei.github.io/papers-liu2022readme-c64d8665.txt · Liu, Noei, Lyons, 2022 (preprint for Elsevier; data as of June 2019) · the broadest README-to-stars result I found; the comparison is correlational (a Granger timing test on 182 repositories saw stars rise after section changes in 58% and before them in 29%), Java only, and single-committer, zero-star and forked repositories were dropped first.

- [checked] Liu et al. find that a license section goes with more stars, with a medium effect size.
  > the repositories that include a license section are more popular compared to the ones without a license section, which is also
  > reflected in terms of Cohen’s 𝑑 = 0.416 with a medium effect size.
  sources/enoei.github.io/papers-liu2022readme-c64d8665.txt · Liu, Noei, Lyons, 2022 · correlation; the license section appeared in only 13% of their English READMEs.

- [checked] Liu et al. find that a dedicated contributing section goes with more stars, with a medium effect size, and that such sections were rare.
  > has a medium effect (Cohen’s 𝑑 = 0.415) on the number of stars.
  > only 620 (5%)
  sources/enoei.github.io/papers-liu2022readme-c64d8665.txt · Liu, Noei, Lyons, 2022 · the authors suggest the section may encourage contributions and so popularity; that direction was not tested.

- [checked] Liu et al. find that installation and usage sections go with more stars, each with a small effect size.
  > the inclusion of an installation section has a small effect size
  > Cohen’s 𝑑 of 0.314, the R EADM E files including this section are associated with more popular repositories
  sources/enoei.github.io/papers-liu2022readme-c64d8665.txt · Liu, Noei, Lyons, 2022 · bears on having an installation section, not on a one-line install command; the second line is the usage section. Venigalla and Chimalakonda disagree about the "how" content (see below).

- [checked] Liu et al. find that a table of contents goes with more stars, with a small effect size, though only about 2% of their READMEs had one.
  > despite being optional, we observe a statistically significant difference in the number of
  > of contents with a 𝑝-𝑣𝑎𝑙𝑢𝑒 ≤ 0.05 and Cohen’s 𝑑 of 0.219.
  > (i.e., 2%).
  sources/enoei.github.io/papers-liu2022readme-c64d8665.txt · Liu, Noei, Lyons, 2022 · a table of contents is a page feature a maintainer can add cheaply; small effect, correlation only.

- [found] Wang, Wang and Chen (JSS 2023) report that, after controlling for repository factors such as topics and license, the number of lists, the number of links, and the frequency of README updates are the factors that most separate popular from non-popular repositories.
  > The frequency/number of readme updates and the number of lists and links positively correlate with the likelihood of a repository
  > being popular.
  sources/petertsehsun.github.io/papers-jss-2023-readme-1fe3c500.txt · Wang, Wang, Chen, 2023 (collection date not stated in the saved text) · agrees with Liu et al. and Fan et al. on lists and links; the update-frequency result is a separate signal. Their abstract says the study covers 5,000 repositories, but the analysis kept 1,566 (next quotes). Popular meant more than 100 stars; non-popular meant zero.
  > We analyze readme files of 5,000 GitHub repositories
  > 1,566 repositories.
  > the ones that have a star larger than 100 as

- [found] Wang et al. find that popular and non-popular READMEs share similar headings, such as usage and installation.
  > Popular and non-popular repositories share
  > similar headings (e.g., usage and installation).
  sources/petertsehsun.github.io/papers-jss-2023-readme-1fe3c500.txt · Wang, Wang, Chen, 2023 · the same paper found the other README factors (links, images, lists, updates) did differ, so the section names alone did not separate the groups.

- [found] Venigalla and Chimalakonda (2022) report that the READMEs of popular projects are well organised with lists and images, and comprise links to external sources.
  > We perform the study on 1950 readme files of public GitHub projects, spanning across ten programming languages
  > readme files in majority of the popular projects are well organised using lists and images, and comprise
  > links to external sources.
  sources/arxiv.org/pdf-2206-10772-d54cecd2.txt · Venigalla, Chimalakonda, 2022 (star counts "as of 10th December 2021") · a second source for lists, images and links. The non-popular group came from "100 repositories randomly, with star-count in the range of 0 to 100", so the middle of the star range is not in the sample (my inference from that design).
  > as of 10th December 2021

- [found] Venigalla and Chimalakonda find that the link feature had the largest effect size, and that animated images, video and tables had almost negligible association with popularity.
  > The Links feature was observed to have larger effect size, indicating strongest association with popularity across all programming languages.
  > the Animated Image, Video, and Table features had almost negligible association with the popularity of the repositories,
  sources/arxiv.org/pdf-2206-10772-d54cecd2.txt · Venigalla, Chimalakonda, 2022 · a direct measurement against the GIF and video idea. It conflicts with Fan et al. on animated images (next find).

- [found] Venigalla and Chimalakonda find that the "how" category (installation or usage text) was not associated with popularity in any language except C#.
  > had p-value greater than 0.05 for all programming languages except C#.
  > This could be the reason for weaker association of How with the popularity of the repositories.
  sources/arxiv.org/pdf-2206-10772-d54cecd2.txt · Venigalla, Chimalakonda, 2022 · disagrees with Liu et al. on installation and usage. The authors say the category's near-universal presence may explain the weak association; the two studies coded "how" differently, so their results cannot be merged.

- [found] Fan et al. (2020, academic AI repositories) find that the number of links to other GitHub repositories, the number of images, and the inclusion of a license are the most important features separating popular from unpopular repositories.
  > the number of links to other GitHub repositories in the README file, the
  > number of images in the README file and the inclusion of a license are the
  sources/arxiv.org/pdf-2010-02472-7c6598f8.txt · Fan, Xia, Lo, Hassan, Li, 2020 · importance from a random forest after removing correlated features; academic AI niche only, so the transfer to plugins is untested.

- [found] Fan et al. find that presenting result images (output of the code) and mechanism images (architecture diagrams) in the README is significantly associated with popularity; 132 of the 344 repositories with result images were popular.
  > 344 academic AI repositories present result images in the README file, in
  > which 132 repositories are popular.
  sources/arxiv.org/pdf-2010-02472-7c6598f8.txt · Fan et al., 2020 · the closest measured evidence for "show the output, not only the code". It is a Fisher test on association, not an effect on stars.

- [found] Fan et al. find that, for organisational repositories, popular ones present more animated images (GIFs) in the README than unpopular ones.
  > For the num-ani-img feature, statistical tests show that for
  > organizational repositories, popular repositories present more animated images
  sources/arxiv.org/pdf-2010-02472-7c6598f8.txt · Fan et al., 2020 · the GIF result that points the other way from Venigalla and Chimalakonda, who found animated images negligible in their sample. The two samples differ (academic AI versus general repositories), which may explain the gap.

- [found] Borges and Valente (2018, JSS) report from a survey of 791 developers that three out of four consider the number of stars before using or contributing to a project.
  > First, we perform a survey with 791 developers
  > three out of four developers declared they consider the number of
  sources/arxiv.org/html-1811-07643-69d55f63.txt · Borges, Valente, 2018 · a survey of stated behaviour, not a measured effect; it explains why stars matter to the people deciding whether to use a repository.

- [found] Borges and Valente (2018) report that active promotion, particularly on social media, is key to star growth, based on developer answers rather than a controlled comparison.
  > We reveal that active promotion, particularly on social media sites, has a key importance to increase the number of stars of open source projects.
  sources/arxiv.org/html-1811-07643-69d55f63.txt · Borges, Valente, 2018 · the promotion effect is what developers who promoted their projects reported, not something measured against a control.

- [found] Borges and Valente (2018) find that frequent releases (tags) are among the top-10 factors separating star-growth patterns, and warn that popularity may cause the pushes and releases rather than the reverse.
  > These results suggest that projects with frequent updates (Last Push), a rich development history (Commits), and frequent releases (Tags) tend to attract more attention, in terms of number of stars.
  > it might be the project popularity that triggers constant pushes, commits, and releases.
  sources/arxiv.org/html-1811-07643-69d55f63.txt · Borges, Valente, 2018 · releases are a page feature the owner controls; the direction of the effect is not established.

- [found] Borges and Valente (2018) measured the share of stars that arrive in the week after a release: median 3.1% after any release and 1.2% after a major release, with a small effect size.
  > the fraction of stars gained in the first week after the releases is 1.0% (first quartile), 3.1% (second quartile), and 10.5% (third quartile).
  > For the major releases, it is 0.5% (first quartile), 1.2% (second quartile), and 3.8% (third quartile).
  > but with a small effect size
  sources/arxiv.org/html-1811-07643-69d55f63.txt · Borges, Valente, 2018 · the sample is the repositories that follow semantic versioning ("we selected 1,539 repositories from our dataset (30.7%)"); a release gives a short spike, not a lasting change.

- [found] Milicin (2024, Radboud University bachelor's thesis, weekly star data) reports that a release shows up as a spike in stars, in the release week or several weeks after.
  > Releases impact the number of stars in a week by either being on a spike
  > in the week of the release, a spike follows several weeks after a release, constant growth and even a decrease as no project can maintain a perennial
  sources/cs.ru.nl/impact-of-GitHub-repository-features-on-popularity-303e804e.txt · Milicin, 2024 · a thesis, not peer-reviewed; consistent with the release-as-spike reading of the 2018 numbers.

- [found] Gaughan, Champion, Hwang and Shaw (arXiv 2502.18440, 2025) find no evidence that introducing a README or CONTRIBUTING file causes later contributor activity.
  > we find no evidence to support such causality, though we do find associations between CONTRIBUTING files focusing on code style and subsequent contribution activity.
  sources/arxiv.org/html-2502-18440v2-f179e68a.txt · Gaughan et al., 2025 (Debian-packaged upstream projects; the outcome is commits and new contributors, not stars) · not a stars study, but the closest measured test of whether these files cause growth.

- [found] Shen and Sood (arXiv 2603.07919, March 2026) ran a randomized field experiment in which they bought stars for new Python packages; the stars raised the median from 0 to 20–65, but had no discernible effect on downloads or on repository activity.
  > In all, our manipulation raises the median number of stars from 0 to 20–65 stars, depending on the treatment group.
  > We find no discernible impact on downloads, nor on forks, pull requests, issues, or other measures of developer engagement.
  sources/arxiv.org/html-2603-07919v1-5a4b03e4.txt · Shen, Sood, 2026 (the entire dataset of 622 packages is "622 Python packages" in their text) · the only randomized test I found touching stars; it says stars alone did not move use in this setting, and says nothing about READMEs. Stars were bought, which is not a method I recommend.

- [found] Shen and Sood argue, without testing it, that in agentic coding workflows the scrutiny that might weaken social-proof effects is largely absent.
  > In agentic coding workflows, where LLM-based tools select and install packages with limited human oversight, the scrutiny that might attenuate social proof effects is largely absent.
  sources/arxiv.org/html-2603-07919v1-5a4b03e4.txt · Shen, Sood, 2026 · a stated opinion, not a finding; relevant to the premise that an AI's pick is driven by stars or README content, which this study does not test.

- [found] He et al. (arXiv 2412.13459, "arXiv:2412.13459v2 [cs.CR] 6 Sep 2025") find that fake stars give a short-term lift and later reduce real attention.
  > buying fake stars may only help the repository gain new attention in the short term (i.e., less than two months), but the history of faking stars becomes a liability and may result in less overall attention in the long term
  sources/arxiv.org/html-2412-13459v2-b311c6d7.txt · He et al., 2025 · the star counts are "suspected" detections by StarScout; the finding is about fake stars, and it argues against buying them.

- [found] Trockman et al. (ICSE 2018, npm packages) found that popularity badges correlate with download gains, though the effect does not persist; stars were used only as a control.
  > We found that popularity badges correlate with gains in downloads, though the
  > controlling for other visible indicators of project quality (e.g., stars
  sources/cs.cmu.edu/ckaestne-pdf-srcicse18-cdbdffa4.txt · Trockman et al., 2018 (they "mined a longitudinal data set of 294,941 npm packages") · the only badge study I found, and it measures npm downloads, not GitHub stars; no GitHub badge-to-stars measure turned up.

- [found] Han et al. (arXiv 2103.01590, 2021; open-source projects released by Baidu, Alibaba and Tencent) found that projects with an English README had more stars, with a small effect size.
  > more stars (1,197 vs 471, mean) than those projects with less
  > and the effect size is small.
  sources/arxiv.org/pdf-2103-01590-4575973d.txt · Han, Deng, Lo, Zhi, Yin, Xia, 2021 · the only measured result on the README's language that I found; they used the English README as a proxy for internationalisation effort; correlational, three companies only.

- [checked] GitHub's repository search reads only the name, the description and the topics unless the searcher asks for the README.
  > When you omit this qualifier, only the repository name, description, and topics are searched.
  sources/docs.github.com/hub-searching-on-github-searching-for-repositories-2b999293.txt · GitHub Docs, saved 2026-12-27 · what stands only in the README is not found there.

- [checked] GitHub recommends a preview picture of 1280 by 640 pixels, PNG, JPG or GIF under 1 MB.
  > we recommend a size of at least 640 by 320 pixels (1280 by 640 pixels for best display).
  sources/docs.github.com/customizing-your-repositorys-social-media-preview-8b3fab8a.txt · GitHub Docs, saved 2026-12-27 · shown when the link is shared.

## Met on the way
- Programming language and application domain: Borges, Hora and Valente (2016) report that the factors impacting stars include "programming language and application domain". These may explain more of the star gap between repositories than any page feature, so any comparison of page features must control for them.
- Zero-star repositories: Liu et al. dropped them, and explained why: "we decided to remove repositories with no stars, resulting in 161,333 Java repositories". Any "more stars" result therefore describes repositories that already had at least one star.
- Launch spikes: a 2025 arXiv paper on Hacker News launches (2511.04453) reports "repositories gain an average of 121 stars" within 24 hours. A launch can dwarf any README effect, so timing confounds all the README results above.
- Translation upkeep: a 2026 ICSE-NIER paper (2508.02497) has a table for large repositories (20 cases) with "Median commits | 8.5 | 0 |" under the headers "English | Translation". English READMEs kept changing while translations mostly did not. This is a maintenance warning, not a star result.
- Topics: a 2024 SSE paper, "Exploring GitHub Topics" (Zhang et al., DOI 10.1109/sse62657.2024.00017), reportedly studies topics against star counts. Its full text could not be retrieved (see Blocked), so no figure is given here.
- Practitioner blogs on DEV Community give GIF and screenshot shares by star tier. They disclose no sample or method, so I did not save or use their numbers.

## Searched
- "study of GitHub README features correlated with repository stars" (web): Liu et al., Wang et al., Venigalla et al. and Fan et al. found.
- "repository badges effect on GitHub stars empirical study npm" (web): Trockman et al. found; no GitHub badge-to-stars measure.
- "GitHub repository topics tags effect on stars popularity study" (web): only the 2024 SSE topics paper, with no full text.
- "empirical study GitHub topics correlation with repository stars 2024 SSE" (web): same; the IEEE page returned no text.
- "4.5 million fake stars GitHub study promotion of malicious repositories" (web): He et al. found.
- "GitHub community health files CONTRIBUTING issue templates effect on repository popularity stars study" (web): Gaughan et al. found; nothing linking these files to stars.
- "README demo GIF screenshot video effect on GitHub stars measured" (web): no controlled study; only blogs and a correlational table.
- "non-English README translations multilingual open source repositories popularity stars study" (web): Han et al. and the translation paper found.
- "GitHub README badges shields.io number of badges repository stars correlation analysis paper" (web): nothing on badge count against stars.
- "GitHub repository social preview image description homepage effect on stars empirical analysis" (web): nothing measured on social preview or homepage.
- "GitHub releases frequency and stars growth empirical study open source" (web): Borges et al. 2018 and Milicin 2024 found.
- "controlled experiment or A/B test of GitHub repository README changes and star growth" (web): Shen and Sood found; no README A/B test.
- "README tagline first paragraph open source project adoption stars empirical study quality documentation popularity 2025" (web): nothing on taglines or first paragraphs.
- "Bai Meng 2025 Expert Systems with Applications README GitHub popularity" (web): nothing relevant; the name matched an unrelated paper.
- "large-scale mining study 2025 2026 factors driving GitHub stars repository documentation features regression" (web): nothing newer than 2024; older work only.
- "emoji in README or repository description effect on GitHub stars study" (web): emoji studied in issues and pull requests, not stars.
- "GitHub README images GIF screenshots docs quality study developers adoption open source tool empirical 2024 2025 arXiv" (web): no 2024 or 2025 README-visual study; only the 2020 academic-AI study again.

## Blocked
- https://ieeexplore.ieee.org/document/10664428/ (DOI 10.1109/SSE62657.2024.00017, "Exploring GitHub Topics"): the save got no text (the tool suggests a script or a refusal, and it did not say which), and the fetch tool returned an empty page. Not saved; the topic-to-stars figures were not seen.

Ended because: stopped with this still untried: the full text of the 2024 SSE topics paper, and any study of taglines, social previews or GIFs under other wording (the searches above used only the English terms listed).
