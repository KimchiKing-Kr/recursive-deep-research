# Contributing

Most useful: **a run that went wrong.** Open an issue with what you asked, what came back and, if you can share them, `map.md` and `answer.md`. Many of the rules in `SKILL.md` came from runs like that.

For a change to the texts or the script:

- `node --test tests/research.test.mjs` tests the script and checks that the files the texts name exist. A new behaviour of the script comes with a test.
- `claude plugin eval . --ablation none --runs 3` runs the requests in `evals/` and shows whether the skill starts when it should and stays away when it shouldn't. Run it when you touch the `description`. It costs about a dollar at list price.
- `claude plugin validate .` checks the manifest. The warning about a missing `version` is meant: without one, an installed copy follows the commits.
- `directory/` is made from the plugin at the root by `node tools/edition.mjs`; run it after a change to the texts, and raise the `version` in `directory/.claude-plugin/plugin.json`. Written by hand there: `program.md`, `README.md` and `plugin.json`. When the script changes what it does, `program.md` says so too.
- Keep the texts short. A line goes in when a run showed it was missing, and says why.
