# One Packet, One Genius Upgrade

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/Gyokuen01/one-packet-one-genius-upgrade/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/Gyokuen01/one-packet-one-genius-upgrade/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

Entry for the [make.fun bounty "One Packet, One Genius Upgrade"](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8) — one vivid sentence, at most 180 characters, naming the single best real-world upgrade that turns a packet of instant noodles into a restaurant-grade bowl.

## The sentence

> Lift the pot off the heat and whisk a cold knob of butter into the broth until it turns to silk, lacquering each noodle in a glossy, nutty coat that smells of a bistro kitchen.

176 characters, one sentence.

## The idea

Mount the broth. Take the pot off the heat and whisk a cold knob of butter through the hot broth until it emulsifies into silk — the classic restaurant technique of *monter au beurre*, applied to a packet of instant noodles. A home cook can do it tonight with what is already in the fridge, and a chef recognises it at once: the thin, salty broth turns glossy, nutty and clinging, lacquering every noodle instead of sliding off it. No egg, no cheese, no chili oil — one knob of cold butter.

## How it works

`main.ts` is a small, dependency-free Node script. It holds the entry sentence as a single string constant, checks that it is exactly one sentence and no longer than 180 characters, then writes it — with no trailing newline — to `/output/entry.txt`. The output is fully deterministic: the same sentence goes in every time, so running the program twice produces byte-identical files.

The sentence itself encodes *monter au beurre*: take the pot off the heat, then whisk a cold knob of butter into the hot broth. Off the heat the butter melts slowly instead of splitting, and the whisking disperses its fat into tiny droplets suspended in the broth — an emulsion. That emulsion is what the sentence calls silk: the broth turns glossy and clings to each noodle instead of running off it, while the butter's milk solids add the nutty, bistro-kitchen aroma. Nothing else is added and nothing is cooked further; the whole upgrade is one knob of cold butter, one pot taken off the heat, and a whisk.

## Run

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` writes the sentence to `/output/entry.txt` with no trailing newline, and refuses to write anything longer than 180 characters.

## License

MIT — see [LICENSE](LICENSE).
