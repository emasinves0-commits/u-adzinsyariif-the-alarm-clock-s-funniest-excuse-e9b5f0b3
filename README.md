# The Alarm Clock's Funniest Excuse

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/emasinves0-commits/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/emasinves0-commits/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

An entry for the make.fun bounty "The Alarm Clock's Funniest Excuse":
one line, at most 100 characters, spoken by the alarm clock itself
to explain why its owner slept in.

## The line

> You silenced me at 6:03, 6:12, 6:21, 6:30. I have the log. You have the amnesia.

The clock is the one object in the room that cannot be gaslit about
time. It watched its owner hit snooze four times, nine minutes apart,
and it kept the timestamps. The owner remembers none of it. The clock
remembers all of it — and it is done being polite about that.

## How it runs

`main.ts` writes the line to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`
(falling back to `./output` next to the script when the variable is
unset). It resolves every path from the script's own directory, so it
runs correctly from any working directory. Before writing, it checks
the line is a single line of 1–100 characters, matching the bounty
rules.

## License

MIT — see `LICENSE`.
