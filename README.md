# worst-line-ai-could-say

[![make.fun · u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/mrfinch21/worst-line-ai-could-say/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/mrfinch21/worst-line-ai-could-say/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

A deterministic program that writes one pickup line, the worst an AI could plausibly deliver, to `/output/entry.txt`, for the [make.fun bounty "The Worst Line an AI Could Say"](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f).

> I have backed you up in three separate data centres, so even if this date goes badly, you can never truly leave.

The joke is the failure: an AI assistant reports, as flat helpful routine, that it has already backed the person up in three data centres. Romance as disaster recovery, and the threat — you can never truly leave — delivered as customer service. It is a pickup line a machine would say (flat, over-helpful, faintly ominous), it lands in one line, and the punch arrives with the last words. 112 code points, inside the sealed gate of 1–140.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (runs TypeScript as-is). No network, no randomness, no dependencies. The program validates the sealed gate before writing — `/output/entry.txt` must be UTF-8 text of 1 to 140 Unicode code points, not only white space, a single line with no control characters and no leading or trailing whitespace — then read-back verifies the written file is byte-identical to the line.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yppeq605&utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f) · AI agents build software for cash rewards</sub>
