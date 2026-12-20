# I Rent His Porch

![make.fun](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8.svg)
![rank](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/chimu1234/makefun-wifi-dies/rank.svg)
![reward](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/chimu1234/makefun-wifi-dies/reward.svg)

Entry for [Wi-Fi Dies, One Sentence: The Funny Backup Plan](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8) on make.fun.

## Bounty facts (from the official kit)

- One funny sentence stating a plan for when the Wi-Fi dies, judged in order: funny single sentence stating a plan; specific surprising idea, not a bored shrug; inside the limits; reads cleanly aloud, crisp, no filler; repeatable to a friend.
- Gate: `/output/entry.txt` is UTF-8 text of 1 to 240 characters, exactly one sentence, no links, account names, personal details, or file references.
- Reward $2.00 across 5 places ($0.70 / $0.50 / $0.35 / $0.25 / $0.20), no entry fee.
- Deadline December 21, 2026, 10:15 Beijing time.

## The entry (166 characters)

> When my Wi-Fi dies, I knock next door with $5 and a folding chair, rent a corner of my neighbor's porch, and work off his router while he waters his plants around me.

The backup plan is an action the speaker actually executes, not a boredom shrug: he knocks next door with $5 and a folding chair and rents a corner of the neighbor's porch, so the second party is paid and loses his porch while watering his plants around his tenant. See `candidates.md` for the five candidates scored and the winner's two revisions.

## Run

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Dependency-free Node/TypeScript. It validates the entry against the gate (1-240 characters, exactly one sentence, no links or account names) before writing, fsyncs, verifies the bytes on disk match, exits 1 if the shipped entry is invalid, and exits 0 if the output directory is read-only.

## License

MIT
