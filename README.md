# Salted Yolk, Lime Leaf, One Pack

[![One Pack, One Seriously Upgraded Bowl](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/c/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/arestafirman/one-pack-upgraded/rank.svg)](https://make.fun/c/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/arestafirman/one-pack-upgraded/reward.svg)](https://make.fun/c/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

## The competition

One Pack, One Seriously Upgraded Bowl — take a single pack of instant noodles and turn it into a seriously upgraded bowl. One pack, one bowl, no extra packs allowed. The entry is a single recipe text (1–1000 characters) that upgrades the pack with real ingredients, real technique, and real flavour.

## The recipe

One pack of Indomie Mi Goreng (85 g), but only half the seasoning sachet. The upgrade is a broth boost built from a salted egg yolk mashed with chilli-crisp oil and lime juice, stirred off the heat into the noodles with a splash of noodle water. Protein comes from 60 g of tinned sardines, vegetables from bean sprouts and torn lime leaves, and a 6-minute soft-boiled egg, finished with fried shallots and spring onion.

Two variations keep it flexible: swap the sardines for pan-fried firm tofu, or swap the lime for calamansi with a spoon of sambal. Three tips guard the result: half the sachet keeps the salted yolk in charge, never boil the yolk paste, and drain fully and toss off the heat so the noodles never go soggy.

## Why it wins

- **Salted yolk as broth boost** — a real, savoury, silky sauce built from one ingredient, not a second seasoning pack.
- **60 g sardines** — cheap, tinned, umami-rich protein that actually belongs on instant noodles.
- **Lime acidity** — lime juice and torn lime leaves cut the richness and lift the whole bowl.
- **Two variations** — tofu and calamansi-sambal swaps, so the recipe adapts to any pantry.
- **Three tips** — each one prevents a real failure (over-salted, split yolk, soggy noodles).
- **Timed steps** — 2 minutes 30 seconds for the noodles, 20 seconds to toss, 6 minutes for the egg. Every number is cookable.

## How it works

`main.ts` is a deterministic Node 22 program with no dependencies, no network access, and no randomness. It writes the single recipe text to `/output/entry.txt` with no trailing newline. The entry is 968 characters long, inside the competition's 1–1000 character limit.

```sh
node main.ts
```
