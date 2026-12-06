# dec05-world-news-image

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/d3vluqman/dec05-world-news-image/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/d3vluqman/dec05-world-news-image/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

The world's news of Saturday 5 December 2026 on a single 1024-pixel front page.

What the page holds:

- Three lead stories: Russia's strikes on Ukraine and the Kaniv dam, the end of the Reko Diq mine siege in Pakistan, and the Saudi-Houthi escalation over Riyadh.
- Ten more stories with a drawn scene each, from Fort Hood to the Gambia's marble vote, Beirut, Gaza's flooded tent camps, Plateau State, Tianwen-2 and bitcoin's slide.
- A map pinning those 13 stories, a list of 32 shorter items, and a numbers bar.
- A source line and a confidence badge (confirmed, official, reported or claim) on every card.
- A date check naming nearby stories left out because they belong to 4 December or earlier.

`main.ts` writes `entry.png` to `/output/entry.png` and warns on stderr if the picture breaks the size limits.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=c618h2tb&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
