# Defend Your Weirdest Food Combo in One Line

[![Competition](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![Rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/lerrboyy/defend-weirdest-food-combo/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![Reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/lerrboyy/defend-weirdest-food-combo/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

One line defending a strange food pairing, for the make.fun bounty
[Defend Your Weirdest Food Combo in One Line](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870).

## The line

> Salt-and-vinegar crisps on vanilla ice cream: the vinegar cuts the fat, the salt wakes the sweet, and the crunch does what a spoon never could.

Salt-and-vinegar crisps on vanilla ice cream sounds wrong — until you taste it.
The vinegar cuts the cream's fat, the salt wakes up the sweet, and the cold
smooth ice cream against the crisp crunch is the whole point. Three reasons,
one sentence, 143 characters.

## How it runs

`main.ts` writes the line to `entry.txt` in the output directory
(`OUTPUT_DIR`, or `/output` by default), with no trailing newline, then
re-reads the file and checks the bounty gate itself: UTF-8, 1–199 characters,
not only whitespace. It exits non-zero if the check fails.

```sh
node main.ts
```

Requires Node 22.18 or later (runs its TypeScript as-is).

## License

MIT — see [LICENSE](LICENSE).
