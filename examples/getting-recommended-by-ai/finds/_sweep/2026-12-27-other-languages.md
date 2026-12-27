# What did makers of agent skills and plugins who write in Chinese, Japanese or Korean do to be found by people and by AIs, and what did they learn?
Partly answered. Their own accounts say the big jumps came from curators and platforms (Gitee's official recommendation, HelloGitHub, a known author's audience), not from the README alone. They say a one-line install, a README that opens with the use, and a SKILL.md description written as a list of triggers matter. None of the maker accounts I found reports an AI recommending its project, so the "AI recommends it, so stars come" premise has no support here. Star counts are also bought at scale, so a star figure alone shows little. The one find not saved (the Tencent article, search summary only) is not used in this answer.

## Finds
- [found] 洛阳泰山 (CSDN, 2026-06-23), a Java RAG platform maintainer, says the growth inflection came from Gitee's official recommendation, which he applied for himself, and that this beat writing articles.
  > 这是增长曲线的第一个拐点。开源项目不是"写了就有人来"，必须主动出击。Gitee 官方推荐带来的是平台流量，比自己发 100 篇文章都管用。
  sources/aicoding.csdn.net/6a5dea5310ee7a33f28f71ea-b28bfabe.txt · 洛阳泰山, 2026-06-23 · the one maker account in these languages that puts a number on a platform pick (about 150 stars in 2025-10 to 427 at year end, to 1,617 by 2026-06, by the author's own table); a plugin owner can ask a curator the same way.

- [found] Same author: he counts forks above stars as the truer signal of use.
  > 447 Fork 是比 Star 更有价值的指标。
  > 意味着有 447 个开发者真的把代码拉下来用了
  sources/aicoding.csdn.net/6a5dea5310ee7a33f28f71ea-b28bfabe.txt · 洛阳泰山, 2026-06-23 · a second number to watch besides stars, and one that is harder to inflate than stars (see the fake-star find below); the author's own view.

- [found] Same author: a one-command run decided whether visitors stayed.
  > 这个决定太正确了。很多人看到一个项目，如果没有 docker compose up 一键启动，大概率就划走了。
  sources/aicoding.csdn.net/6a5dea5310ee7a33f28f71ea-b28bfabe.txt · 洛阳泰山, 2026-06-23 · first-run friction; for a plugin the equivalent is the one install line in the README.

- [found] Same author: articles on the topic, not the project name, brought people in.
  > 这些文章不只是推广，更是长尾 SEO。很多人是搜"Java RAG"、"Spring Boot AI"找到文章，然后顺藤摸瓜发现了项目。
  sources/aicoding.csdn.net/6a5dea5310ee7a33f28f71ea-b28bfabe.txt · 洛阳泰山, 2026-06-23 · the route an AI or a search takes too: people search the problem words; the post names the project after that.

- [found] V2EX thread by the author of VersionFox (a Chinese SDK version manager), 2024-03-07: the first stars were friends.
  > 但是实际上一丁点流量都没有, 一个 star 都没长, 前 30 个 star 还是我求我朋友帮我点的哈哈哈哈。
  sources/v2ex.com/t-1021419-2d4d7d5b.txt · hankli (VersionFox), 2024-03-07 · the baseline a new plugin starts from; the author did not get traction from launch alone.

- [found] Same thread: posting to many platforms did little, and an AI-era reader will not be surprised by it.
  > 这个阶段,我发现自己发文章根本没用。
  > 虽然 Reddit 上的帖子有时 upvote 也能到 15 左右, 但是根本上不来流量更没有 star 。
  sources/v2ex.com/t-1021419-2d4d7d5b.txt · hankli (VersionFox), 2024-03-07 · a maker's negative result on cross-posting, which argues against spraying links.

- [found] Same thread: a curated newsletter turned the project around, after weekly curators ignored an issue request.
  > 直到遇到 HelloGitHub 项目时, 才出现了转机。
  > 大概就是说, 愿意加入我的项目, 然后让我专注于项目本身, 没必要因为推广分散精力, 他帮我推广我的项目.
  sources/v2ex.com/t-1021419-2d4d7d5b.txt · hankli (VersionFox), 2024-03-07 · the curator-offer route, in the author's account; the curator is a person who later offered to promote projects, not a rule anyone can apply.

- [found] Same thread: the README was the problem the author admits to.
  > 前面也说了, 我一开始的readme 又臭又长, 文档都是用的 Gihub 的 Wiki 管理, 很乱!
  sources/v2ex.com/t-1021419-2d4d7d5b.txt · hankli (VersionFox), 2024-03-07 · a maker's own admission; the fix was a bilingual docs site made in about two days.

- [found] Same thread: after the docs site went up, a V2EX post preceded two days on GitHub Trending.
  > 受宠若惊! 因为这, 让我连续两天上榜 Github Trending, star 更是暴力拉升! Amazing!!!!
  sources/v2ex.com/t-1021419-2d4d7d5b.txt · hankli (VersionFox), 2024-03-07 · the Trending effect in one maker's account; the order of steps (docs site first, then post) is his.

- [found] 少数派 article by codexu (author of the NoteGen app), 2025-03-18: the About box (description and topics) is what makes a repo findable.
  > 2. About，它在页面的右上角，请完善 Description 和 Topices，这样可以更加容易让大家搜索到你的仓库。
  sources/sspai.com/post-97502-f8ce1fc6.txt · codexu, 2025-03-18 · the search-facing fields of the repo page, which an AI or a search engine reads as well.

- [found] Same article: the repo's own traffic page shows where visitors come from, and the author's top referrer was a forum.
  > 你可以通过 Insights -> traffic 来查看每天有多少用户访问，这些用户来自于哪里。
  > 可以看到最多的是一个来自于 v2ex 的论坛，这就是我要继续讲的话题。
  sources/sspai.com/post-97502-f8ce1fc6.txt · codexu, 2025-03-18 · the place to check whether a referrer from an AI tool shows up at all.

- [found] Same article: a big-account share produced most of the early lift, and smaller shares brought little traffic.
  > 直到 2025 年春节前夕，我发现有几个大 V 通过微博、twitter 等平台宣传了我的项目，实现了一波 star 飞速增长，此后，也陆陆续续一些小博主或媒体在发，但是几乎没什么流量。
  sources/sspai.com/post-97502-f8ce1fc6.txt · codexu, 2025-03-18 · one author's observation; it fits the Pocock case below.

- [found] The Japanese how-to article on skills says the trigger is the description field.
  > 各スキルの SKILL.md には description フィールドがあり、トリガーワードが定義されています。
  > 「記事を書いて」「ブログを作成して」などの指示を出すと、descriptionのトリガーワードにマッチして自動発動します。
  sources/qiita.com/satoshi-061-items-c8c097b0ff17ee5f437b-a0d09591.txt · @satoshi_061 (Qiita), 2026-05-29 · a Japanese user-level article; it explains the mechanism, not a result.

- [found] The official Claude Code skills docs in Chinese say the description is what Claude uses to decide when to load a skill, and that the description and when_to_use text are cut at 1,536 characters in the skill list.
  > `description` 帮助 Claude 决定何时自动加载该 skill。
  > 请将关键用例放在最前面：为减少上下文占用，`description` 和 `when_to_use` 的合并文本在 skill 列表中会被截断为 1,536 个字符。
  sources/code.claude.com/docs-zh-CN-skills-md-84858cc1.txt · Anthropic docs (zh-CN, undated snapshot fetched 2026-12-27) · the hard limit that decides which words reach the AI's choice; the whole line is about the front of the text.

- [found] The official best-practices page in Chinese says the description is how Claude picks one skill among many.
  > 描述对于 skill 选择至关重要：Claude 使用它从可能多达 100 多个可用 Skills 中选择正确的 Skill。
  sources/platform.claude.com/CN-agents-and-tools-agent-skills-best-practices-md-5e6a5048.txt · Anthropic docs (zh-CN, undated snapshot) · the selection step an AI runs when a user asks for a plugin by task.

- [found] The official plugin-publishing page in Chinese says that a self-hosted marketplace needs no submission form.
  > 您自己的市场是一个 .claude-plugin/marketplace.json 文件，列出您的插件，添加到 git 存储库。一旦文件在存储库中，插件就会发布，无需提交表单。
  sources/code.claude.com/docs-zh-CN-plugins-publish-bfd1cb8c.txt · Anthropic docs (zh-CN, undated snapshot) · the route that needs no approval; it differs from the central directory below.

- [found] The same page says the central directory submission requires a paid claude.ai plan.
  > 提交需要付费的 claude.ai 计划。
  sources/code.claude.com/docs-zh-CN-plugins-publish-bfd1cb8c.txt · Anthropic docs (zh-CN, undated snapshot) · a cost that a free plugin owner should know before choosing the central route.

- [found] The same page says auto-update is off by default for your own marketplace, and that a repeated version number keeps users on the old copy.
  > 自动更新：默认为您的市场关闭。
  > 要么在每次发布时增加 version，要么在 git 托管的市场中省略它，以便 Claude Code 改用提交 SHA。
  sources/code.claude.com/docs-zh-CN-plugins-publish-bfd1cb8c.txt · Anthropic docs (zh-CN, undated snapshot) · a release step to plan for; the Korean AgentsRoom guide of 2026-11-22 says the same, citing the same docs (sources/agentsroom.dev/ko-blog-install-claude-code-skills-from-github-b50c3572.txt).

- [found] A Chinese blogger on the Matt Pocock skills repo says a known author with a large video audience drove it.
  > 这个仓库叫 skills，作者 Matt Pocock 是前端 TypeScript 领域很有名的教育者，在 YouTube 上有大几十万粉丝。
  sources/woshipm.com/ai-6433885-414c8232.txt · 程序员鱼皮 (woshipm), 2026-07-22 · the audience a repo can bring with it before launch; a new plugin owner does not have this.

- [found] A second Chinese blog gives the launch numbers for the same repo: a 24-hour jump and Trending first place, but these are one blogger's figures.
  > 这个仓库在24小时内单日暴涨 2,507颗星，冲上GitHub Trending第一名，目前截至2026年4月28日总星数已经达到 23,100+，fork数 1,900+，267人watching。
  sources/damodev.csdn.net/6a424296662f9a54cb85ab5b-77809e0b.txt · feiniao_coding (CSDN), 2026-04-30 · the scale of a famous-author launch; not checked against GitHub, and the page also promotes a paid subscription service.

- [found] A Japanese plugin directory ranks its 6,365 plugins by stars, so stars set the order in which people and tools browse.
  > スター数順。
  sources/claudeskills.info/ja-plugins-1d0efd79.txt · Claude Skills Hub (ja), undated snapshot fetched 2026-12-27 · a listing channel that turns stars into position; the page takes 550 marketplaces as its source.

- [found] GIGAZINE (ja, 2026-04-21) reports GitHub's own line that stars help people find a repo later, and that stars feed the popularity ranking.
  > 多くの人にスターを付けられたリポジトリは人気ランキングにも表示されるため、ユーザーはスター数を基準に利用するかどうかを決めることがあります。
  sources/gigazine.net/news-20260421-github-fake-star-79d31f0e.txt · GIGAZINE, 2026-04-21 · the reason stars matter for discovery, and the reason they are worth buying (see next finds).

- [found] A CMU/NCSU paper (English, ICSE 2026, arXiv v2) estimates the scale of bought stars.
  > identifying 6.0 million fake stars and 18,617 repositories with fake star campaigns.
  sources/arxiv.org/html-2412-13459v2-b311c6d7.txt · CMU and NCSU authors (arXiv 2412.13459, v2; the press dates it to ICSE 2026 and April 2026), in English · a star count alone is not evidence of use; this is the English source behind the Chinese and Japanese press reports.

- [found] The Japanese report of the same paper gives a check: forks against stars.
  > 他にも、スター数に対するフォークの比率が強いシグナルになるとのこと。
  > 例えば水増し疑惑なしの「Flask」というリポジトリは1000スター当たり235のフォークがありましたが、ゴーストアカウントが28％に達していた「FreeDomain」は1000スター当たり17のフォークしかありませんでした。
  sources/gigazine.net/news-20260421-github-fake-star-79d31f0e.txt · GIGAZINE, 2026-04-21 · a way for a reader (and an AI reading the repo) to tell real use from bought stars; the example figures are from the report.

- [found] A Chinese report of the same study says AI and LLM projects are the worst hit.
  > 而且很扎心的是，AI/LLM项目是假星重灾区……
  sources/eu.36kr.com/zh-p-3777351039862789-20cdc129.txt · 量子位 via 36Kr, 2026-04-22 · an AI-category plugin is in the most-faked group; the reader will discount its star count accordingly.

- [found] A Chinese article on llms.txt says AI crawlers almost never fetch it (its own figure, undated, data to June 2026).
  > llms.txt对提升AI搜索引用几乎没有直接效果。
  > 截至2026年6月，5.15亿次AI爬虫流量中仅408次请求命中了llms.txt文件，占比在统计上可忽略不计。
  sources/developer.aliyun.com/article-1741770-5b5f932a.txt · Alibaba Cloud developer community, undated (refers to June 2026) · the one measurement in this sweep about an AI-facing file; the article's source for the number is not given on the page.

- [found] A promotional Chinese article on llms.txt cites a 40% visibility gain from a Princeton GEO paper; the claim is not checked.
  > 普林斯顿GEO论文证实其可提升可见度40%。
  sources/developer.aliyun.com/article-1751383-01ae4587.txt · Alibaba Cloud developer community, undated · the disagreement with the find above; I did not open the cited paper.

- [found] A Korean affiliate guide to skills claims a 90% error cut with no source.
  > 오류 발생률을 90% 이상 차단합니다
  sources/tilnote.io/pages-6b04c91d2f089f0ff87b8dd2-md-247f86cb.txt · Infomania (tilnote), 2026-11-23 · an example of the unsourced numbers that fill the list-style posts; the page says it is a paid partner post.

- [found] A Korean plugin reviewer (AINOTE, 2026-11-16) measured the per-session token cost of two plugins with the command `claude plugin details`.
  > superpowers 7.0.0은 스킬 15개, 훅 1개, 세션마다 약 848토큰입니다. oh-my-claudecode 5.8.5는 스킬 105개, 에이전트 19개, 훅 11종, 세션마다 약 7,285토큰입니다.
  > 클로드 코드에는 플러그인이 대화 시작 전에 얼마나 많은 토큰을 먼저 잡아먹는지 알려 주는 명령이 있습니다. claude plugin details 플러그인이름 을 치면 구성 요소 목록과 함께 예상 토큰이 나옵니다.
  sources/brunch.co.kr/ainote-254-bd890145.txt · AINOTE (brunch), 2026-11-16, measured 2026-11-11 · a weight a user can see before installing; one blogger's run on two versions, not a benchmark.

- [found] Same reviewer: a security scanner gave both plugins 100 out of 100, and the reason was different in each.
  > 같은 100점인데 한쪽은 설명서에 적힌 문장이 잡힌 것이었고, 다른 쪽은 실제로 돌아가는 코드가 잡힌 것이었습니다.
  sources/brunch.co.kr/ainote-254-bd890145.txt · AINOTE (brunch), 2026-11-16 · a warning that a score, and a README or docs full of example commands, can read as risk to a user or a scanner.

- [found] Not saved: a Chinese developer-column article (码哥字节, Tencent Cloud community, dated 2026-05-20 by the search tool) is the search tool's summary of a claim that many skill packages are wrapped more than they deliver; the words below are the search tool's, not the page's.
  > 作者认为 Skills 生态里有不少包装远强于实际内容的项目。
  https://cloud.tencent.com/developer/article/2671303 · not saved (the fetch returned nothing) · a claim about packaging over content that a maker should test against, not repeat.

## Met on the way
- Gitee official recommendation and HelloGitHub monthly: named as the platform and curator channels in the maker accounts above; the CSDN author applied to Gitee himself, and the V2EX author got to HelloGitHub through a comment on an issue and then WeChat.
- A "HelloStar" program for individual developers: mentioned in passing in the V2EX thread; the author did not give details.
- `npx skills add` and `npx skills@latest add`: a cross-agent installer named in several Chinese and Japanese how-tos; the install path to check for a new plugin.
- SkillSpector (a static scanner): named in the AINOTE review; it flags text in documentation the same as code.
- An English article (Towards Data Science) that reports a session-start hook raising skill firing from 15% to 62%, and says Anthropic's skill-creator warns that Claude tends to "undertrigger" skills: it turned up in a Korean search; not fetched, and the search gave only the headline numbers.
- The Korean "description is a matching dictionary, not a summary" guide (wikidocs 424039): its title only, from a search; the page returned 403.
- Curated lists in Chinese (laolaoshiren/claude-code-skills-zh, 422 entries) and in Japanese (a 6,365-item directory): being listed in a curated list is a channel; the Chinese list page returned 403 and is not saved.
- Korean LinkedIn posts reviewing four skills of 100,000: found only as search results; LinkedIn is not saved.
- Zenn "reflection loop" article (20251214): a method for refining a skill after each session; not fetched.

## Searched
- "开源项目 GitHub Star 增长 经验 冷启动 README 写法 复盘" (web): CSDN growth review, V2EX thread, sspai article; the best source is the CSDN review.
- "Claude Code スキル プラグイン 公開 GitHub スター 増やす 工夫 README" (web): Qiita list, English posts; no Japanese maker growth account.
- "Claude Code 스킬 플러그인 GitHub 공개 스타 늘리는 법 README 경험" (web): LinkedIn posts and the marketplace; no maker growth account.
- "让 AI 助手推荐我的开源项目 GEO 优化 llms.txt 被 ChatGPT Claude 收录 经验" (web): llms.txt articles on both sides; no maker who got recommended by an AI.
- "Claude Code プラグイン 作ってみた marketplace 公開 反響 スター 数 振り返り" (web): official docs only; no reaction posts.
- "Claude Code 플러그인 마켓플레이스 등록 방법 공개 후기 스타 반응 회고" (web): official docs; no reviews.
- "GitHub オープンソース スターを集める方法 README デモGIF 公開後の反応 体験談 Zenn" (web): English marketing posts; one Zenn mention of a translated repo (60% of stars from Japan), not fetched.
- "Claude Code 스킬 직접 만들어 GitHub 공개 후기 스타 받은 방법 홍보 채널" (web): no maker review; LinkedIn posts only.
- "Claude Code 插件 自己做的 发布 GitHub 推广 效果 复盘 star 来源 渠道" (web): the official publish doc; no channel breakdown.
- "GitHub 刷星 假 star 水军 被封 仓库 下架 开源 作者 教训" (web): the CMU paper and the 36Kr report; no maker who was penalized.
- "GitHub 스타 조작 가짜 스타 적발 오픈소스 교훈 2026" (web): the same paper through Korean press; Korean blog pages returned 403.
- "GitHub 偽スター 問題 OSS 公開 注意 2026 Claude Code スキル 一覧 掲載 申請" (web): GIGAZINE report; no directory listing rules.
- "我的开源项目 被 ChatGPT DeepSeek 推荐 AI 搜索 带来的 star 引流 实际效果 经验分享" (web): no maker account of AI referrals; general growth pieces only.
- "自作OSS ChatGPT Perplexity に聞くと紹介される 検索される 工夫 README 経験 2026" (web): English indie tests and a Japanese GEO article; no maker account.
- "AI 검색 ChatGPT 답변에 내 오픈소스 프로젝트 노출 되는 방법 GitHub README 경험 2026" (web): vendor blogs; no Korean maker account.
- "自己写的 Claude Code skills 仓库 开源 一个月 复盘 star 破千 掘金 经验" (web): directory pages and the Tencent article; no month-long Chinese review.
- "自作した Claude Code スキル GitHub公開 1か月 振り返り スター 増えた理由 Zenn" (web): English posts and Zenn reflection loop; no Japanese one-month review.
- "직접 만든 클로드 코드 플러그인 깃허브 공개 한 달 회고 스타 늘어난 이유" (web): ecosystem pages; no Korean maker review.
- "测试了 100 个社区 Claude Code skill 70% 不合格 description 写成营销文案 而不是触发规则" (web): no such study found; a 214-skill English audit and a 2,139-skill scan are the nearest.
- "Claude Code skill description 触发 写法 不触发 原因 经验 中文 SKILL.md 技巧" (web): official docs and third-party tips; no measured trigger study.
- "OSS の README 書き方 スターが集まる 特徴 分析 デモ インストール 1行 実例 2026" (web): a Japanese README guide and GitHub docs; no measured effect.
- "클로드 코드 스킬 description 작성 트리거 안 되는 이유 실험 결과 2026" (web): fixes and a claimed 15% to 62% trigger rate in an English article (not checked); the Korean guides returned 403.
- "설명은 요약문이 아니라 매칭용 사전이다 클로드 코드 스킬 description wikidocs" (web): the title of a Korean guide; page 403.
- "掘金 Matt Pocock mattpocock/skills 开源三周 23k Star grill-me 复盘" (web): the 23k and 160k figures, with differing counts; the juejin page returned a challenge page.
- "腾讯云 Claude Code Skills 1400+ 包装大于内容 开发者 文章" (web): found the Tencent article's title and date; page empty.

## Blocked
- https://github.com/laolaoshiren/claude-code-skills-zh: 403 (a Chinese curated list of 422 skills); searched once, the search summary only.
- https://korben.info/ko/gajja-github-jeojangso-wae-munje.html: 403 (Korean article on fake repositories).
- https://wikidocs.net/blog/@jaehong/12042/: 403 (Korean article on the fake-star economy).
- https://wikidocs.net/424039: 403 (Korean guide, "description as a matching dictionary"); searched once for its title.
- https://www.36kr.com/p/3777351039862789: served a security-check page; the eu.36kr.com copy of the same article was saved instead.
- https://juejin.cn/post/7633640076660768808 and https://juejin.cn/post/7643764221012410411: served a "Please wait..." challenge page; searched once for the Matt Pocock article text, not saved.
- https://cloud.tencent.com/developer/article/2671303: empty fetch; searched once; the search gave the title and summary only.
- https://cloud.tencent.com/developer/article/2703866: empty fetch.
- https://mcpmarket.com/ja/daily/skills/top-skill-list-may-31-2026: 429 (rate limit); not retried.
- https://gitcode.csdn.net/69e82c290a2f6a37c5a16e1c.html: 404 (dead link), an llms.txt case study; dropped.

Ended because: stopped with this still untried: Japanese Zenn or Qiita full-text searches for a maker who reports an AI assistant recommending a project, with numbers; Korean velog and GeekNews maker retrospectives; Chinese Zhihu and Juejin maker retrospectives (the Juejin pages were blocked).
